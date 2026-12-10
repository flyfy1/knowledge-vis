'use strict';
/* The build rejects CJK in English strings, so content.en.md writes every Han character as an HTML entity (&#x6C5F;),
   which renders as the character in paragraphs (data-i18n-html). To edit the English comfortably:
     node tools/en-entities.cjs --decode > /tmp/<scratch>/en.md     (entities -> characters, to stdout)
     ...edit the scratch copy...
     node tools/en-entities.cjs --encode /tmp/<scratch>/en.md        (characters -> entities, writes content.en.md)
   Never put Han in English headings, toc lines or lab labels: they are shown as text, where an entity stays literal. */
const fs = require('fs'), path = require('path');
const EN = path.join(__dirname, '..', 'content.en.md');
const CJK = /[⺀-鿿　-〿＀-￯]/g; // the range scripts/lib/template.cjs tests
const [mode, file] = process.argv.slice(2);
if (mode === '--decode') process.stdout.write(fs.readFileSync(EN, 'utf8').replace(/&#x([0-9A-F]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))));
else if (mode === '--encode' && file) fs.writeFileSync(EN, fs.readFileSync(file, 'utf8').replace(CJK, c => '&#x' + c.codePointAt(0).toString(16).toUpperCase() + ';'));
else { console.error('usage: node tools/en-entities.cjs --decode | --encode <draft.md>'); process.exit(2); }
