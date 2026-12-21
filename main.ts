// Sort TSV rows by the second field, numeric-aware: each digit run is
// rewritten as 0 + two-digit length of its zero-stripped form + the stripped
// digits, so plain string order then matches the specified order (a digit
// run still starts with a digit, keeping its place against punctuation).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';

const file = readdirSync('/input')[0];
const rows = readFileSync('/input/' + file, 'utf8').split('\n').slice(0, -1);
const key = (row: string) =>
  (row.split('\t')[1] ?? '').replace(/\d+/g, (run) => {
    const stripped = run.replace(/^0+/, '');
    return '0' + String(stripped.length).padStart(2, '0') + stripped;
  });

rows.sort((a, b) => {
  const ka = key(a);
  const kb = key(b);
  return ka < kb ? -1 : ka > kb ? 1 : 0;
});

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.replace(/\.in$/, '.out'), rows.join('\n') + '\n');
