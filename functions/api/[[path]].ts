import app from '../../api/src/index';

export const onRequest = (context: { request: Request; env: any }) => {
  return app.fetch(context.request, context.env, context);
};
