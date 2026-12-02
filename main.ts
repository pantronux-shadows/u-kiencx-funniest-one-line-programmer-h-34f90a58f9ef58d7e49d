const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'entry.txt'),
  "Capricorn, a small kindness will change who calls you after midnight. You'll fix a typo in Terraform and inherit the pager.",
  'utf8',
);
