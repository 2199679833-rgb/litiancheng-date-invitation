const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {
  formatDate,
  formatDateTime,
  buildShareText,
  clamp,
} = require('../app-core.js');

test('formatDate renders Chinese month and day', () => {
  assert.equal(formatDate('2026-07-12'), '7月12日');
});

test('formatDateTime keeps the selected time', () => {
  assert.equal(formatDateTime('2026-07-12', '17:00'), '7月12日 17:00');
});

test('buildShareText includes every selected detail', () => {
  assert.equal(
    buildShareText({ date: '2026-07-12', time: '17:00', food: '火锅' }),
    '约会安排确认啦！\n日期：7月12日\n时间：17:00\n餐食：火锅\n到时候见 ❤',
  );
});

test('clamp keeps dodge positions inside bounds', () => {
  assert.equal(clamp(90, -24, 24), 24);
  assert.equal(clamp(-90, -24, 24), -24);
  assert.equal(clamp(8, -24, 24), 8);
});

test('browser app includes share, copy feedback, and reset contracts', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  assert.match(source, /navigator\.share/);
  assert.match(source, /copyText/);
  assert.match(source, /restartButton/);
});
