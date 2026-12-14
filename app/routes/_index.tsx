import type { Route } from './+types/_index';

export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'Label PJ Mittal' },
    {
      name: 'description',
      content: 'Label PJ Mittal storefront — Hydrogen 2026-10 React Router shell.',
    },
  ];
}

export default function IndexRoute() {
  return (
    <main style={{ padding: '48px 24px', maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: '2rem', marginBottom: 12 }}>
        Label PJ Mittal
      </h1>
      <p style={{ color: 'var(--mid)', lineHeight: 1.6 }}>
        Hydrogen 2026-10 + React Router v7 + Oxygen Worker setup shell is ready. Existing UI
        migration from <code>src/</code> is scheduled for the next step.
      </p>
    </main>
  );
}
