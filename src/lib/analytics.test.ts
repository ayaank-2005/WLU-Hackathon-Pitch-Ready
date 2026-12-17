import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeResults } from './analytics.ts';

const script = 'Good morning everyone, today I want to show you our new idea';

const accuracy = (transcript: string, from = script) =>
  computeResults({
    duration: 10, script: from, transcript, words: transcript.split(' '), fillerWords: {}, totalFillers: 0,
    wpmSamples: [], eyeContactPercent: 80, hasEyeTracking: true,
  }).scriptAccuracy;

test('a missed word only costs that word', () => {
  assert.equal(accuracy(script), 100);
  assert.equal(accuracy(script.replace('morning ', '')), 92);
  assert.equal(accuracy(script.replace(' idea', '')), 92);
});

test('a misheard word only costs that word', () => {
  assert.equal(accuracy(script.replace('morning', 'warning')), 92);
});

test('extra words do not lower the score', () => {
  assert.equal(accuracy(script.replace('today', 'um today like')), 100);
});

test('words must be in order, and silence scores zero', () => {
  assert.equal(accuracy('two one', 'one two'), 50);
  assert.equal(accuracy(''), 0);
});
