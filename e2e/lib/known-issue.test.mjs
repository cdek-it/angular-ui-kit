import assert from 'node:assert/strict';
import test from 'node:test';
import { AssertionError, isKnownIssue } from './expect.mjs';

test('knownIssue учитывает только ошибки утверждений и проверяет метку, если она указана', () => {
  const issue = { assertion: 'label', reason: 'known' };
  const error = new AssertionError('failed', 'label');
  assert.equal(isKnownIssue(error, issue), true);
  assert.equal(isKnownIssue(error, issue.reason), true);
  assert.equal(isKnownIssue(error, undefined), false);
  assert.equal(isKnownIssue(new AssertionError('failed', 'other'), issue), false);
  assert.equal(isKnownIssue(new Error('timeout'), issue), false);
  assert.equal(isKnownIssue(new Error('timeout'), issue.reason), false);
});
