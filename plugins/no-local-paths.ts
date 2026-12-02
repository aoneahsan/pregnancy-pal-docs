import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

/** Reject a public bundle if Docusaurus serialized this checkout's path. */
export default function noLocalPaths(context: LoadContext): Plugin {
  return {
    name: 'no-local-paths',
    postBuild({ outDir }) {
      const jsDir = path.join(outDir, 'assets', 'js');
      const forms = [
        context.siteDir.split(path.sep).join('/'),
        context.siteDir.split(path.sep).join('\\\\'),
      ];
      for (const file of readdirSync(jsDir).filter((name) => name.endsWith('.js'))) {
        const source = readFileSync(path.join(jsDir, file), 'utf8');
        const found = forms.find((form) => source.includes(form));
        if (found) throw new Error(`${file} carries the local path ${found}`);
      }
    },
  };
}
