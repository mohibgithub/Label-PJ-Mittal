import ProductPage from '../../src/pages/ProductPage/ProductPage';
import { storefrontProvider } from '../../src/services/storefront/storefront.provider';
import type { Route } from './+types/product';

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const product = storefrontProvider.getProductByParam(url.search);
  return { title: product.title };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: data?.title ? `${data.title} · Label PJ Mittal` : 'Runway Piece · Label PJ Mittal' },
    {
      name: 'description',
      content:
        'Explore the Label PJ Mittal couture garment details, fabric composition, sizing, and availability.',
    },
  ];
}

export default function ProductRoute() {
  return <ProductPage />;
}
