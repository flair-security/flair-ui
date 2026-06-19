import { readFileSync } from 'fs';

const en = JSON.parse(readFileSync('src/i18n/en.json', 'utf8'));
const fr = JSON.parse(readFileSync('src/i18n/fr.json', 'utf8'));
const KEY_RE = /^[A-Z_]+\.[A-Z_]+\.[A-Z_]+$/;

let errors = 0;

for (const key of Object.keys(en)) {
  if (!KEY_RE.test(key)) {
    console.error(`Invalid key format: "${key}"`);
    errors++;
  }
  if (!(key in fr)) {
    console.error(`Missing in fr.json: "${key}"`);
    errors++;
  }
}
for (const key of Object.keys(fr)) {
  if (!(key in en)) {
    console.error(`Missing in en.json: "${key}"`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`\n${errors} i18n error(s) found.`);
  process.exit(1);
}
console.log(`✓ i18n check passed — ${Object.keys(en).length} keys in sync.`);
