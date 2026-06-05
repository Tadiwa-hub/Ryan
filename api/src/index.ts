import { Hono, Context, Next } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
  ADMIN_PASSWORD: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', cors())

// Public: Get availability
app.get('/api/availability', async (c) => {
  const room = c.req.query('room')
  const month = c.req.query('month') // Expected format: YYYY-MM
  
  if (!room || !month) {
    return c.json({ error: 'Missing room or month' }, 400)
  }

  const { results } = await c.env.DB.prepare(
    'SELECT * FROM availability WHERE room_id = ? AND date LIKE ?'
  ).bind(room, `${month}%`).all()

  return c.json(results)
})

// Public: Create booking (Auto-slash logic)
app.post('/api/bookings', async (c) => {
  const body = await c.req.json()
  const { 
    room_id, room_name, client_name, client_phone, 
    check_in, check_out, num_guests, special_requests 
  } = body

  const bookingId = crypto.randomUUID()

  try {
    // 1. Save booking
    await c.env.DB.prepare(
      `INSERT INTO bookings (id, room_id, room_name, client_name, client_phone, check_in, check_out, num_guests, special_requests)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      bookingId, room_id, room_name, client_name, client_phone, 
      check_in, check_out, num_guests, special_requests
    ).run()

    // 2. Auto-slash dates (only block occupied nights, check-out date is free for next guest)
    const startDate = new Date(check_in)
    const endDate = new Date(check_out)
    const dates: string[] = []

    for (let d = new Date(startDate); d < endDate; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0])
    }

    const stmts = dates.map(date => 
      c.env.DB.prepare(
        `INSERT INTO availability (id, room_id, date, status) 
         VALUES (?, ?, ?, 'fully_booked')
         ON CONFLICT(room_id, date) DO UPDATE SET status = 'fully_booked', updated_at = CURRENT_TIMESTAMP`
      ).bind(crypto.randomUUID(), room_id, date)
    )

    await c.env.DB.batch(stmts)

    return c.json({ success: true, booking_id: bookingId })
  } catch (e) {
    const error = e as Error
    return c.json({ error: error.message }, 500)
  }
})

// Admin: Login
app.post('/api/admin/login', async (c) => {
  const { password } = await c.req.json()
  const adminPassword = c.env.ADMIN_PASSWORD || 'Ryan2026';
  if (password === adminPassword) {
    const token = crypto.randomUUID()
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    
    await c.env.DB.prepare(
      'INSERT INTO admin_sessions (id, token, expires_at) VALUES (?, ?, ?)'
    ).bind(crypto.randomUUID(), token, expiresAt).run()

    return c.json({ token })
  }
  return c.json({ error: 'Unauthorized' }, 401)
})

// Middleware for Admin routes
const adminAuth = async (c: Context<{ Bindings: Bindings }>, next: Next) => {
  const token = c.req.header('Authorization')?.replace('Bearer ', '')
  if (!token) return c.json({ error: 'Unauthorized' }, 401)

  const session = await c.env.DB.prepare(
    'SELECT * FROM admin_sessions WHERE token = ? AND expires_at > ?'
  ).bind(token, new Date().toISOString()).first()

  if (!session) return c.json({ error: 'Unauthorized' }, 401)
  await next()
}

// Admin: Get all bookings
app.get('/api/bookings', adminAuth, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all()
  return c.json(results)
})

// Admin: Update availability (Bulk)
app.post('/api/availability/bulk', adminAuth, async (c) => {
  const { room_id, from_date, to_date, status, note } = await c.req.json()
  
  const startDate = new Date(from_date)
  const endDate = new Date(to_date)
  const stmts = []

  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0]
    stmts.push(
      c.env.DB.prepare(
        `INSERT INTO availability (id, room_id, date, status, note) 
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(room_id, date) DO UPDATE SET status = ?, note = ?, updated_at = CURRENT_TIMESTAMP`
      ).bind(crypto.randomUUID(), room_id, dateStr, status, note, status, note)
    )
  }

  await c.env.DB.batch(stmts)
  return c.json({ success: true })
})

export default app
