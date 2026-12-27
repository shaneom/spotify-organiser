const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
assert.equal(scripts.length, 1, 'expected one inline application script');
assert.doesNotThrow(() => new vm.Script(scripts[0][1]), 'inline JavaScript must parse');
for (const required of ['refreshAccessToken', 'spotifyFetch', 'Retry-After', 'const removed = new Set()']) {
  assert.ok(scripts[0][1].includes(required), 'missing expected behavior: ' + required);
}
process.stdout.write('Inline application script syntax and key behavior checks passed.\n');
