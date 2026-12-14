import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/_index.tsx'),
  route('index.html', 'routes/_index.tsx', { id: 'routes/index-html' }),
  route('products', 'routes/products.tsx'),
  route('products.html', 'routes/products.tsx', { id: 'routes/products-html' }),
  route('products/:handle', 'routes/products.$handle.tsx'),
  route('collections', 'routes/collections._index.tsx'),
  route('collections/:handle', 'routes/collections.$handle.tsx'),
  route('product', 'routes/product.tsx'),
  route('product.html', 'routes/product.tsx', { id: 'routes/product-html' }),
  route('*', 'routes/catchall.tsx'),
] satisfies RouteConfig;
