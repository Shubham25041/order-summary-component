import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const deployedUrl = process.argv[2]?.trim();
if (!deployedUrl) {
  console.error('Usage: npm run set-submit -- https://your-deployed-project-url');
  process.exit(1);
}

let parsedUrl;
try {
  parsedUrl = new URL(deployedUrl);
} catch {
  console.error('Please provide a valid deployed project URL.');
  process.exit(1);
}

if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
  console.error('The deployed project URL must use HTTP or HTTPS.');
  process.exit(1);
}

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
writeFileSync(resolve(projectRoot, 'submit.txt'), `${parsedUrl.toString()}\n`, 'utf8');
console.log('submit.txt created with the deployed project URL.');
