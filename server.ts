import { createRequestHandler, RouterContextProvider } from 'react-router';
import * as serverBuild from 'virtual:react-router/server-build';
import { cacheContext, envContext, waitUntilContext } from './app/lib/storefront';

/**
 * Oxygen Web Worker entrypoint for the Hydrogen + React Router storefront.
 */
export default {
  async fetch(
    request: Request,
    env: Env,
    executionContext: ExecutionContext,
  ): Promise<Response> {
    try {
      const waitUntil = executionContext.waitUntil.bind(executionContext);
      const cache = await caches.open('hydrogen-v1');
      const routerContext = new RouterContextProvider();

      routerContext.set(envContext, env);
      routerContext.set(cacheContext, cache);
      routerContext.set(waitUntilContext, waitUntil);
      routerContext.env = env;
      routerContext.cache = cache;
      routerContext.waitUntil = waitUntil;

      const handleRequest = createRequestHandler(serverBuild, import.meta.env.MODE);
      return await handleRequest(request, routerContext);
    } catch (error) {
      console.error(error);
      return new Response('An unexpected error occurred', { status: 500 });
    }
  },
};
