import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

const scope = (...files) => execFileSync(process.execPath, ['.github/scripts/component-scope.mjs'], {
  input: files.join('\0'),
  encoding: 'utf8'
}).trim();

test('код, тесты, истории и токены Button выбирают только Button', () => {
  for (const file of [
    'src/lib/components/button/button.component.ts',
    'src/lib/components/button/button.component.spec.ts',
    'src/stories/components/button/examples/button-events.component.ts',
    'src/lib/providers/prime-preset/tokens/components/button.ts',
    'e2e/specs/button.e2e.mjs'
  ]) {
    assert.equal(scope(file), [
      '/*', '!/src/stories/components/*/', '!/e2e/specs/*.e2e.mjs',
      '/src/stories/components/button/', '/e2e/specs/button.e2e.mjs'
    ].join('\n'));
  }
});

test('список для кэша не зависит от порядка файлов и повторов', () => {
  const button = 'e2e/specs/button.e2e.mjs';
  const image = 'src/stories/components/image/image.stories.ts';
  assert.equal(scope(image, button, image), scope(button, image));
  assert.match(scope(button, image), /\/button\/[\s\S]*\/image\//);
  assert.match(scope('src/lib/providers/prime-preset/tokens/components/selectbutton.ts'), /\/select-button\//);
});

test('документация пропускается, общие и неизвестные изменения запускают весь набор', () => {
  assert.equal(scope('README.md', 'src/stories/Testing.mdx'), '');
  assert.equal(scope('e2e/specs/button.e2e.mjs', 'src/styles.scss'), '/*');
  assert.equal(scope('e2e/lib/storybook.mjs'), '/*');
  assert.equal(scope('src/lib/components/unknown/index.ts'), '/*');
});
