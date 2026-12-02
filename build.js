// Builds the static site into dist/: one invitation page per guest in guests.json.
// No dependencies; run with `node build.js`.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');

const escape = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const fill = (template, values) => template.replace(/\{\{(\w+)\}\}/g, (m, key) => {
  if (!(key in values)) throw new Error(`Missing value for {{${key}}}`);
  return values[key];
});

const guests = JSON.parse(fs.readFileSync(path.join(root, 'guests.json'), 'utf8'));
const invite = fs.readFileSync(path.join(src, 'invite.html'), 'utf8');
const index = fs.readFileSync(path.join(src, 'index.html'), 'utf8');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of ['style.css', 'invite.js', 'favicon.svg']) {
  fs.copyFileSync(path.join(src, file), path.join(dist, file));
}

for (const guest of guests) {
  if (!/^[a-z0-9-]+$/.test(guest.slug)) throw new Error(`Bad slug: ${guest.slug}`);
  const values = Object.fromEntries(Object.entries(guest).map(([k, v]) => [k, escape(v)]));
  const dir = path.join(dist, guest.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), fill(invite, values));
  console.log(`built ${guest.slug}/`);
}

const links = guests
  .map((g) => `      <li><a href="${g.slug}/">${escape(g.name)}</a></li>`)
  .join('\n');
fs.writeFileSync(path.join(dist, 'index.html'), fill(index, { links }));
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
console.log('built index.html');
