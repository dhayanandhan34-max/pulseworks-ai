// Small helpers shared by all routes.
export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
// Lets us use async/await in routes: any error goes to the error handler in index.js
export const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
