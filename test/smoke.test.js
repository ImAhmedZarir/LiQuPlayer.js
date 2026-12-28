'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');

const LiQuPlayer = require('../LiQuPlayer.js');

test('bundle exports the player constructor', () => {
  assert.equal(typeof LiQuPlayer, 'function');
  assert.equal(typeof LiQuPlayer.LiquidEngine, 'function');
  assert.equal(typeof LiQuPlayer.SourceManager, 'function');
  assert.equal(typeof LiQuPlayer.UIManager, 'function');
});

test('formatTime formats seconds as mm:ss or hh:mm:ss', () => {
  assert.equal(LiQuPlayer.formatTime(0), '0:00');
  assert.equal(LiQuPlayer.formatTime(65), '1:05');
  assert.equal(LiQuPlayer.formatTime(3661), '1:01:01');
  assert.equal(LiQuPlayer.formatTime(-5), '0:00');
  assert.equal(LiQuPlayer.formatTime(NaN), '0:00');
});

test('formatRemainingTime prefixes a minus sign', () => {
  assert.equal(LiQuPlayer.formatRemainingTime(30, 90), '-1:00');
  assert.equal(LiQuPlayer.formatRemainingTime(90, 90), '-0:00');
});

test('clamp bounds a value', () => {
  assert.equal(LiQuPlayer.clamp(5, 0, 10), 5);
  assert.equal(LiQuPlayer.clamp(-1, 0, 10), 0);
  assert.equal(LiQuPlayer.clamp(11, 0, 10), 10);
});

test('icons are inline SVG strings', () => {
  assert.match(LiQuPlayer.icons.play, /^<svg /);
  assert.match(LiQuPlayer.icons.pause, /^<svg /);
});
