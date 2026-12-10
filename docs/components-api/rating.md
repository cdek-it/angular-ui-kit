[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=24037-76)

# ExtraRating

> ✅ **Реализован**: [`ExtraRatingComponent`](../../src/lib/components/rating/rating.component.ts) (`@cdek-it/angular-ui-kit`). Отличия текущего Angular API от целевого описаны в разделе «Совместимость с реализациями».

| Свойство         | Описание                                                  | Типизация                           | По умолчанию     |
| ---------------- | --------------------------------------------------------- | ----------------------------------- | ---------------- |
| `stars`          | количество звёзд                                          | `number`                            | `5`              |
| `size`           | размер звёзд                                              | `'small' \| 'medium' \| 'large'`    | `'small'`        |
| `paddings`       | увеличивает область нажатия вокруг звёзд                  | `boolean`                           | `false`          |
| `showLabels`     | показывает подписи у начала и конца шкалы                 | `boolean`                           | `true`           |
| `labelMin`       | подпись у начала шкалы                                    | `string`                            | `'Неудобно'`     |
| `labelMax`       | подпись у конца шкалы                                     | `string`                            | `'Очень удобно'` |
| `readonly`       | режим только для чтения — без возможности изменить оценку | `boolean`                           | `false`          |
| `required`       | поле обязательно для заполнения                           | `boolean`                           | `false`          |
| `autofocus`      | автофокус при монтировании компонента                     | `boolean`                           | `false`          |
| `ariaLabel`      | метка для программ экранного доступа                      | `string`                            | —                |
| `ariaLabelledBy` | `id` внешнего элемента-метки для доступности              | `string`                            | —                |
| `tabindex`       | порядок перехода по Tab                                   | `number`                            | —                |

Подписи и размеры показаны в интерактивных вариантах [small](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=25323-24062), [medium](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=27053-133454) и [large](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=27053-133754).

Значения по умолчанию для `size`, `paddings`, `showLabels`, `labelMin` и `labelMax` взяты из [Vue-реализации](https://github.com/cdek-it/vue-ui-kit/pull/210/commits/1d6185c79884a810f2652267928c4ed8aebc6175).

## Совместимость с реализациями

В макете Rating кнопки сброса нет. Vue убирает `clearable` в [PR #210](https://github.com/cdek-it/vue-ui-kit/pull/210). В опубликованном Angular API `clearable` остаётся доступным для существующих потребителей. Удаление в Angular требует отдельного решения по совместимости. Новые свойства описывают целевой интерфейс, их поддержку в Angular нужно подтвердить отдельно.

# Стекозависимые пропсы

| Описание            | Angular                                         | Vue          | React   | Типизация | По умолчанию |
| ------------------- | ----------------------------------------------- | ------------ | ------- | --------- | ------------ |
| выставленная оценка | `ngModel` \| `formControl` \| `formControlName` | `modelValue` | `value` | `number`  | `null`       |

# События

| Событие | Описание                           | Типизация                               |
| ------- | ---------------------------------- | --------------------------------------- |
| `rate`  | срабатывает при выставлении оценки | `(event: ExtraRatingRateEvent) => void` |

# ExtraRatingRateEvent

| Свойство        | Описание            | Типизация |
| --------------- | ------------------- | --------- |
| `value`         | выставленная оценка | `number`  |
| `originalEvent` | исходное событие    | `Event`   |
