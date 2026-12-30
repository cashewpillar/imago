#!/usr/bin/env node
// Rebuilds exercises-table.html (all 889 exercises as one explorable table, data embedded).
//
//   node scripts/build-exercises-table.js
//
// Steps: export the drawn exercises (no glyphs) -> build the page with the global data-json-explorer
// skill (python3 ~/.claude/skills/data-json-explorer/build.py, config: scripts/exercises-table.config.json)
// -> add the back link and this comment -> node scripts/register-html.js (PWA tags).
// Re-run it after scripts/build-exercise-data.js or an edit of exercises-data.js.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'exercises-table.html');
const BUILD = path.join(os.homedir(), '.claude/skills/data-json-explorer/build.py');
const TMP = path.join(os.tmpdir(), `exercises-table-${process.pid}.html`);
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, stdio: ['ignore', 'inherit', 'inherit'] });

run('node', ['scripts/export-drawn-exercises.js']);
run('python3', [BUILD, 'scripts/exercises-table.config.json', '-o', TMP]);

let html = fs.readFileSync(TMP, 'utf8');
fs.unlinkSync(TMP);
const must = (a, b) => { if (!html.includes(a)) throw new Error('template changed, cannot find: ' + a); html = html.replace(a, () => b); };

must('<!DOCTYPE html>', `<!DOCTYPE html>
<!-- Generated. Rebuild with: node scripts/build-exercises-table.js
     (data: data/exercises-*.json + exercises-data.js, config: scripts/exercises-table.config.json, tool: ~/.claude/skills/data-json-explorer) -->`);
must('</style>', 'a.btn.back{display:inline-flex;align-items:center;text-decoration:none;color:inherit;white-space:nowrap}\n@media (min-width:641px) and (max-width:1000px){thead th{letter-spacing:0;font-size:11px}.hl{padding-left:6px}.then{min-width:20px;margin-right:2px;padding:0 3px}td{padding-left:6px!important;padding-right:6px!important}td.name{min-width:110px}}\n@media (max-width:640px){.top-in{flex-wrap:wrap}h1{flex:1 1 40%}}\n</style>');
must('<h1><span id="ttl">', '<a class="btn back" href="exercises.html">\u2190 Exercises</a>\n  <h1><span id="ttl">');
fs.writeFileSync(OUT, html);
console.log(`wrote ${path.relative(ROOT, OUT)} (${Math.round(html.length / 1024)} KB)`);

run('node', ['scripts/register-html.js']);
