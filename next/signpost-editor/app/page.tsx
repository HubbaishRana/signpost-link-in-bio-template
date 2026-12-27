/*! Editor · Next.js page · Motionmart · Signpost pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SignpostEditor.tsx and signpost-editor.ts in components/signpost/.
// SignpostEditor starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SignpostEditor from '@/components/signpost/SignpostEditor';

export default function Page() {
  return (
    <main>
      <SignpostEditor />
    </main>
  );
}
