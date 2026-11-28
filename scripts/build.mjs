import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
const outputDirectory = resolve(projectRoot, 'dist');

if (existsSync(outputDirectory)) {
  rmSync(outputDirectory, { recursive: true, force: true });
}
mkdirSync(outputDirectory, { recursive: true });

for (const entry of ['index.html', 'styles.css', 'assets']) {
  cpSync(resolve(projectRoot, entry), resolve(outputDirectory, entry), {
    recursive: true,
  });
}

console.log('BUILD_SUCCESS');
