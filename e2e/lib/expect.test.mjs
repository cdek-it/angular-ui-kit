import assert from 'node:assert/strict';
import test from 'node:test';
import { AssertionError, expect } from './expect.mjs';

test('toEqual различает отсутствующий ключ и значение undefined', () => {
  assert.throws(() => expect({ a: undefined }).toEqual({ b: 42 }), AssertionError);
  expect([{ a: undefined, b: 42 }]).toEqual([{ b: 42, a: undefined }]);
});
