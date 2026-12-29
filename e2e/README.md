# E2E компонентов

Браузерные тесты Storybook-компонентов на Playwright: поведение, клавиатура, состояния,
доступность. Дополняют встроенный Storybook test-runner, не заменяют его.

```bash
npm ci
npx playwright install chromium

npm run storybook -- --port 6007           # отдельный терминал
npm run test:component -- select            # Storybook при необходимости поднимется сам
npm run test:e2e                            # все e2e-спеки
npm run test:e2e:builtin                    # встроенный runner по всем компонентам
```

Точечно:

```bash
node e2e/check.mjs select
node e2e/run.mjs select
node e2e/storybook-runner.mjs inputtext -- --maxWorkers=2
```

- Спеки: `e2e/specs/<component>.e2e.mjs`.
- Отчёты и снимки — вне репозитория: `~/.cache/angular-ui-kit/e2e/` (`reports/`, `artifacts/`, `baselines/`).
- Переопределить место: `E2E_STORAGE_ROOT=/path node e2e/check.mjs <component>`.
- Локально первый прогон создаёт эталоны. Для обновления используйте `UPDATE_STYLE_BASELINES=1` или `UPDATE_A11Y_BASELINE=1`.
- CI снимает эталоны с базового коммита PR или предыдущего коммита main при push. После успешного прогона базовой сборки CI сохраняет эталоны и индекс Storybook в кэш до проверки PR.
- При точном совпадении коммита базы, образа и архитектуры раннера, lock-файла, конфигурации test-runner и workflow CI использует кэш и пропускает запуск второго Storybook.
- Если задан `STORYBOOK_REFERENCE_INDEX` с путём к index.json базовой сборки, эталоны доступны только для чтения. У новых stories проверяются рендер, play и axe без допустимых нарушений critical/serious. Сравнение снимков начнётся после попадания story в базовую ветку.
- Список e2e-проверок определяется файлами `e2e/specs/*.e2e.mjs` текущей ветки.
- CI: `.github/workflows/component-tests.yml`.
