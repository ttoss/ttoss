import { bodyParser } from '@koa/bodyparser';
import cors from '@koa/cors';
import multer from '@koa/multer';
import Router from '@koa/router';
import serve from 'koa-static';

import { App } from './App';

export { App, bodyParser, cors, multer, Router, serve };
export * from './addHealthCheck';
export {
  dispatchInProcess,
  type InProcessRequest,
  type InProcessResponse,
} from './dispatchInProcess';
export {
  applyHttpErrorHeaders,
  type NormalizedHttpError,
  toHttpError,
} from './httpError';
export { i18nMiddleware, type I18nState } from './i18n';
export {
  createRateLimiter,
  rateLimit,
  type RateLimiter,
  type RateLimitResult,
} from './rateLimit';
export type { File as MulterFile } from '@koa/multer';
export type { Context, Middleware, Next } from 'koa';

/**
 * Export types to avoid The inferred type of cannot be named without a reference to
 */
export * from '@koa/router';

/**
 * Re-export RouterContext with its full generic signature from @koa/router,
 * allowing usage like RouterContext<StateT, ContextT> for type-safe route handlers.
 */
export type { RouterContext } from '@koa/router';
