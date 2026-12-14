import { createContext } from 'react-router';
import {
  createShopifyRequestContext,
  createStorefrontClient,
  defineShopifyI18n,
  defineShopifyRouteTemplates,
  type CacheInstance,
  type CachingStrategy,
  type PublicStorefrontClient,
  type RequestScopedPrivateStorefrontClient,
  type ShopifyRequestContext,
} from '@shopify/hydrogen';

type CacheOptions = { cache?: CachingStrategy };

export type RequestStorefrontClient =
  | RequestScopedPrivateStorefrontClient<CacheOptions>
  | PublicStorefrontClient<CacheOptions>;

export const envContext = createContext<Env>();
export const cacheContext = createContext<CacheInstance>();
export const waitUntilContext = createContext<ExecutionContext['waitUntil']>();
export const storefrontClientContext = createContext<RequestStorefrontClient>();
export const storefrontRequestContext = createContext<ShopifyRequestContext>();

export const i18n = defineShopifyI18n({
  defaultLocale: { language: 'EN', country: 'US' },
});

// Preserves the existing Label PJ Mittal route conventions; expand when migrating routes.
export const routeTemplates = defineShopifyRouteTemplates({
  collectionList: '/products',
});

function getBuyerIp(headers: Headers): string {
  for (const header of ['oxygen-buyer-ip', 'cf-connecting-ip', 'x-forwarded-for']) {
    const ip = headers.get(header)?.split(',')[0]?.trim();
    if (ip) return ip;
  }
  if (import.meta.env.MODE !== 'production') return '127.0.0.1';
  throw new Error('No buyer IP header on the request');
}

/**
 * Builds a request-scoped Hydrogen Storefront client using server-only Worker env bindings.
 */
export function createRequestStorefrontClient(
  request: Request,
  env: Env | undefined,
  cache: CacheInstance,
  waitUntil: ExecutionContext['waitUntil'],
): RequestStorefrontClient {
  if (!env || env.MOCK_SHOP === '1' || !env.PUBLIC_STORE_DOMAIN) {
    return createStorefrontClient({
      type: 'public',
      requestContext: createShopifyRequestContext({ request, i18n }),
      config: { storeDomain: 'mock.shop', cache, waitUntil },
    });
  }

  if (env.PRIVATE_STOREFRONT_API_TOKEN) {
    return createStorefrontClient({
      type: 'private',
      requestContext: createShopifyRequestContext({
        request,
        i18n,
        buyerIp: getBuyerIp(request.headers),
      }),
      config: {
        storeDomain: env.PUBLIC_STORE_DOMAIN,
        privateStorefrontToken: env.PRIVATE_STOREFRONT_API_TOKEN,
        storefrontId: env.PUBLIC_STOREFRONT_ID,
        cache,
        waitUntil,
      },
    });
  }

  return createStorefrontClient({
    type: 'public',
    requestContext: createShopifyRequestContext({ request, i18n }),
    config: {
      storeDomain: env.PUBLIC_STORE_DOMAIN,
      publicStorefrontToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      storefrontId: env.PUBLIC_STOREFRONT_ID,
      cache,
      waitUntil,
    },
  });
}
