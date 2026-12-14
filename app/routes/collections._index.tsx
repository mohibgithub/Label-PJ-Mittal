import CollectionPage from '../../src/pages/CollectionPage/CollectionPage';
import type { Route } from './+types/collections._index';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'Our Collection | Label PJ Mittal' },
    {
      name: 'description',
      content: 'Explore the Label PJ Mittal runway wardrobe.',
    },
  ];
}

export default function CollectionsIndexRoute() {
  return <CollectionPage />;
}
