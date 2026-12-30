#!/usr/bin/env node
// Writes scripts/exercises-drawn.json: the drawn exercises of exercises-data.js without the glyph SVGs.
// Input for the exercises-table.html build (see the comment at the top of that page).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const code = fs.readFileSync(path.join(ROOT, 'exercises-data.js'), 'utf8') + ';globalThis.__ex = WORKOUT_EXERCISES;';
vm.runInThisContext(code);
const rows = globalThis.__ex.map(({ glyph, ...rest }) => rest);
fs.writeFileSync(path.join(__dirname, 'exercises-drawn.json'), JSON.stringify({ exercises: rows }, null, 1) + '\n');
console.log(`${rows.length} drawn exercises -> scripts/exercises-drawn.json`);
