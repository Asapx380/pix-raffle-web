import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, extname, sep } from 'node:path';
import { spawnSync } from 'node:child_process';

// Check only local references and JavaScript syntax; never execute the page.
const root = process.cwd();
const entries = process.argv.slice(2);
if (!entries.length) throw new Error('Informe o HTML de entrada.');
let failures = 0;
const scripts = new Set();
for (const entry of entries) {
  const filename = resolve(root, entry);
  const html = readFileSync(filename, 'utf8');
  const ids = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map(match => match[1]));
  for (const tag of html.matchAll(/<(?:a|link|script|img|video|source)\b[^>]*>/gi)) {
    for (const match of tag[0].matchAll(/\b(?:src|href|poster)\s*=\s*["']([^"']*)["']/gi)) {
      const ref = match[1].replace(/&amp;/g, '&');
      if (!ref || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(ref)) continue;
      const url = new URL(ref, 'https://local.invalid/');
      if (ref.startsWith('#')) {
        if (url.hash && !ids.has(decodeURIComponent(url.hash.slice(1)))) {
          console.error(`${entry}: seção ausente ${ref}`); failures++;
        }
        continue;
      }
      const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
      const target = pathname.startsWith('/') ? resolve(root, '.' + pathname) : resolve(dirname(filename), pathname);
      if (!(target === root || target.startsWith(root + sep)) || !existsSync(target)) {
        console.error(`${entry}: arquivo ausente ${pathname}`); failures++; continue;
      }
      if (/^<script\b/i.test(tag[0]) && extname(target) === '.js') scripts.add(target);
    }
  }
}
for (const script of scripts) {
  const result = spawnSync(process.execPath, ['--check', script], { encoding: 'utf8' });
  if (result.status !== 0) { console.error(result.stderr || result.error?.message); failures++; }
}
if (failures) process.exitCode = 1;
else console.log(`OK: ${entries.length} HTML, referências locais e ${scripts.size} script(s) verificados.`);
