import CollectionPage from '../../src/pages/CollectionPage/CollectionPage';
import type { Route } from './+types/collections.$handle';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'Our Collection | Label PJ Mittal' },
    {
      name: 'description',
      content: 'Explore the Label PJ Mittal runway wardrobe.',
    },
  ];
}

export default function CollectionHandleRoute({ params }: Route.ComponentProps) {
  return <CollectionPage initialFilter={params.handle} />;
}
