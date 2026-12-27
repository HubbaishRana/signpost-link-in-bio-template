/*! Settings and publish · Next.js page · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SignpostSettings.tsx and signpost-settings.ts in components/signpost/.
// SignpostSettings starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SignpostSettings from '@/components/signpost/SignpostSettings';

export default function Page() {
  return (
    <main>
      <SignpostSettings />
    </main>
  );
}
