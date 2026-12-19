import fs from 'node:fs';
import path from 'node:path';
import LegacyScripts from '@/components/LegacyScripts';

/**
 * The original page's markup, kept as HTML in content/body.html.
 *
 * It is read at build time and inlined, so the exported page contains the
 * same markup the original did — same ids, classes and structure, which is
 * what the stylesheets in app/styles and the scripts in public/js expect.
 */
export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), 'content', 'body.html'),
    'utf8'
  );

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <LegacyScripts />
    </>
  );
}
