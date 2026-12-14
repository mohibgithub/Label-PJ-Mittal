import * as React from 'react';
import { handleShopifyRedirects, handleShopifyRoutes } from '@shopify/hydrogen';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  type LinksFunction,
} from 'react-router';
import CartDrawer from '../src/components/CartDrawer/CartDrawer';
import Footer from '../src/components/Footer/Footer';
import Header from '../src/components/Header/Header';
import SearchModal from '../src/components/SearchModal/SearchModal';
import { StorefrontProvider } from '../src/context/StorefrontContext';
import {
  cacheContext,
  createRequestStorefrontClient,
  envContext,
  routeTemplates,
  storefrontClientContext,
  storefrontRequestContext,
  waitUntilContext,
} from './lib/storefront';
import type { Route } from './+types/root';
import globalStylesHref from '../src/styles/global.css?url';

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: globalStylesHref },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://api.fontshare.com', crossorigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600&f[]=ranade@400,500,600&display=swap',
  },
];

export const middleware: Route.MiddlewareFunction[] = [
  async ({ context, request }, next) => {
    const env = context.get(envContext);
    const cache = context.get(cacheContext);
    const waitUntil = context.get(waitUntilContext);

    const storefrontClient = createRequestStorefrontClient(request, env, cache, waitUntil);
    const requestContext = storefrontClient.requestContext;

    const shopifyRoute = handleShopifyRoutes({
      request,
      requestContext,
      storefrontClient,
      routeTemplates,
      handlers: [],
    });
    if (shopifyRoute) return await shopifyRoute;

    context.set(storefrontClientContext, storefrontClient);
    context.set(storefrontRequestContext, requestContext);

    const response = await next();
    if (response.status === 404) {
      const redirect = await handleShopifyRedirects({
        request,
        storefrontClient,
        routeTemplates,
      });
      if (redirect) return redirect;
    }

    requestContext.applyResponseHeaders(response.headers, response.status);
    return response;
  },
];

function ScrollManager() {
  const { pathname, search, hash } = useLocation();

  React.useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, search, hash]);

  return null;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <StorefrontProvider>
      <ScrollManager />
      <Header />
      <Outlet />
      <Footer />
      <CartDrawer />
      <SearchModal />
    </StorefrontProvider>
  );
}
