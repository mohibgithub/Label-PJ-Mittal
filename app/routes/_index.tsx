import HomePage from '../../src/pages/HomePage/HomePage';
import type { Route } from './+types/_index';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'Label PJ Mittal' },
    {
      name: 'description',
      content:
        'A runway lookbook where six looks stand in a line into the distance and every drag brings the next one to the front.',
    },
    { property: 'og:title', content: 'Label PJ Mittal' },
    {
      property: 'og:description',
      content:
        'A runway lookbook where six looks stand in a line into the distance and every drag brings the next one to the front.',
    },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}

export default function IndexRoute() {
  return <HomePage />;
}
