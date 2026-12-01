import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const roots = ['scripts', 'src', 'tests'];
const files = [];
for (const root of roots) {
  try {
    for (const entry of await readdir(root)) if (entry.endsWith('.mjs')) files.push(join(root, entry));
  } catch {}
}
for (const file of files) {
  const text = await readFile(file, 'utf8');
  if (text.includes('\t')) throw new Error(`${file}: tabs are not allowed`);
  if (!text.endsWith('\n')) throw new Error(`${file}: missing final newline`);
}
console.log(`lint passed: ${files.length} JavaScript files`);
