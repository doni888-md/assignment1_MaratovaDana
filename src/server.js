const http = require('http');
const { matchRoute } = require('./router');
const { HttpError, sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - start}ms`);
  });

  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = matchRoute(url.pathname);
    if (!route) return sendError(res, 404, 'Not found');

    const handler = route.methods[req.method];
    if (!handler) {
      return sendError(res, 405, 'Method not allowed', undefined, {
        Allow: Object.keys(route.methods).join(', '),
      });
    }
    await handler(req, res, { params: route.params, query: url.searchParams });
  } catch (err) {
    if (err instanceof HttpError) {
      return sendError(res, err.status, err.message, err.details);
    }
    console.error(err);
    sendError(res, 500, 'Internal server error');
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});