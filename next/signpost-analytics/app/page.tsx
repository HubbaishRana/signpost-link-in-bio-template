/*! Analytics · Next.js page · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SignpostAnalytics.tsx and signpost-analytics.ts in components/signpost/.
// SignpostAnalytics starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SignpostAnalytics from '@/components/signpost/SignpostAnalytics';

export default function Page() {
  return (
    <main>
      <SignpostAnalytics />
    </main>
  );
}
