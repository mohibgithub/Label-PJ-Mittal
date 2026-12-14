import ProductPage from '../../src/pages/ProductPage/ProductPage';
import { storefrontProvider } from '../../src/services/storefront/storefront.provider';
import type { Route } from './+types/products.$handle';

export function loader({ params }: Route.LoaderArgs) {
  const product = storefrontProvider.getProductByParam(`?slug=${encodeURIComponent(params.handle)}`);
  return { title: product.title, handle: params.handle };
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

export default function ProductHandleRoute({ params }: Route.ComponentProps) {
  return <ProductPage handle={params.handle} />;
}
