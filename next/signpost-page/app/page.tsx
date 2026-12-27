/*! Link-in-bio page · Next.js page · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SignpostPage.tsx and signpost-page.ts in components/signpost/.
// SignpostPage starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SignpostPage from '@/components/signpost/SignpostPage';

export default function Page() {
  return (
    <main>
      <SignpostPage />
    </main>
  );
}
