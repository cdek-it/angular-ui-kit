import assert from 'node:assert/strict';
import test from 'node:test';
import { selectStories } from './storybook.mjs';

test('короткое имя и полный title выбирают только нужный компонент', () => {
  const field = { title: 'Components/Group/Field', type: 'story' };
  const entries = { field, multi: { title: 'Components/Group/MultiField' }, docs: { ...field, type: 'docs' } };
  for (const name of ['field', 'Group/Field', field.title]) {
    assert.deepEqual(selectStories({ entries }, name), [field]);
  }
  assert.deepEqual(selectStories({ entries }, 'multi-field'), [entries.multi]);
  entries.other = { title: 'Components/Other/Field' };
  assert.throws(() => selectStories({ entries }, 'field'), /Уточните/);
  assert.deepEqual(selectStories({ entries }, field.title), [field]);
});
