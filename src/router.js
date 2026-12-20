const handlers = require('./handlers');

function matchRoute(pathname) {
  if (pathname === '/') {
    return { methods: { GET: handlers.info }, params: {} };
  }
  if (pathname === '/api/songs') {
    return { methods: { GET: handlers.list, POST: handlers.create }, params: {} };
  }
  const match = pathname.match(/^\/api\/songs\/([^/]+)$/);
  if (match) {
    return {
      methods: {
        GET: handlers.getOne,
        PUT: handlers.replace,
        PATCH: handlers.update,
        DELETE: handlers.remove,
      },
      params: { id: match[1] },
    };
  }
  return null;
}

module.exports = { matchRoute };