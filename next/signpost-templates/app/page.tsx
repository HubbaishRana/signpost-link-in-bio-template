/*! Templates · Next.js page · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SignpostTemplates.tsx and signpost-templates.ts in components/signpost/.
// SignpostTemplates starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SignpostTemplates from '@/components/signpost/SignpostTemplates';

export default function Page() {
  return (
    <main>
      <SignpostTemplates />
    </main>
  );
}
