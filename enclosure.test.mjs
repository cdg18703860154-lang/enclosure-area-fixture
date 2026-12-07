import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateEnclosure } from './enclosure.mjs';

test('a path to one open edge leaves the meadow unscored', () => {
  assert.deepEqual(evaluateEnclosure([
    '#####',
    '#H..#',
    '#...#',
    '#...#',
    '##.##',
  ]), { enclosed: false, area: 10, apricots: 0, thorns: 0, score: null });
});

test('a diagonal edge opening is safe and reachable terrain adjusts the score', () => {
  assert.deepEqual(evaluateEnclosure([
    '.####',
    '#HAT#',
    '~...#',
    '#####',
  ]), { enclosed: true, area: 6, apricots: 1, thorns: 1, score: 8 });
});

test('a disconnected pocket does not add tiles or apricots', () => {
  assert.deepEqual(evaluateEnclosure([
    '#######',
    '#H.#AA#',
    '#######',
  ]), { enclosed: true, area: 2, apricots: 0, thorns: 0, score: 2 });
});

test('an enclosed meadow dominated by thorns can score below zero', () => {
  assert.deepEqual(evaluateEnclosure([
    '####',
    '#HT#',
    '##T#',
    '#~T#',
    '####',
  ]), { enclosed: true, area: 4, apricots: 0, thorns: 3, score: -2 });
});

test('a board must be rectangular and contain exactly one horse', () => {
  assert.throws(() => evaluateEnclosure(['###', '#H']), /rectangular/);
  assert.throws(() => evaluateEnclosure(['HH']), /one horse/);
  assert.throws(() => evaluateEnclosure(['..']), /one horse/);
});
