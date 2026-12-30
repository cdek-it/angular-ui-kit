import { readdirSync, readFileSync } from 'node:fs';

// git diff -z передаёт пути без экранирования, в том числе при переименованиях.
const files = readFileSync(0, 'utf8').split('\0').filter(Boolean);
const stories = new Set(readdirSync('src/stories/components'));
const selected = new Set();
const tokenOwners = new Map([['selectbutton', 'select-button'], ['data-table', 'p-data-table']]);

for (const file of files) {
  if (file.endsWith('.md') || file.startsWith('docs/') || /^src\/stories\/[^/]+\.mdx$/.test(file)) continue;

  const token = file.match(/^src\/lib\/providers\/prime-preset\/tokens\/components\/([\w-]+)\.ts$/)?.[1];
  const name = file.match(/^src\/(?:lib|stories)\/components\/([\w-]+)\//)?.[1]
    ?? file.match(/^e2e\/specs\/([\w-]+)\.e2e\.mjs$/)?.[1]
    ?? tokenOwners.get(token) ?? token;
  if (!stories.has(name)) {
    console.error(`Полный прогон из-за изменения ${JSON.stringify(file)}`);
    console.log('/*');
    process.exit(0);
  }
  selected.add(name);
}

// Ограничиваем только точки входа. Исходники и зависимости компонентов остаются доступны.
if (selected.size) {
  console.log('/*\n!/src/stories/components/*/\n!/e2e/specs/*.e2e.mjs');
  for (const name of [...selected].sort()) {
    console.log(`/src/stories/components/${name}/\n/e2e/specs/${name}.e2e.mjs`);
  }
}
