[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=384-1881&m=dev)

# ExtraRating

> ✅ **Реализован**: [`ExtraRatingComponent`](../../src/lib/components/rating/rating.component.ts) (`@cdek-it/angular-ui-kit`).

Компонент оценки звёздами. Значение задаётся через `ControlValueAccessor`: `[(ngModel)]`, `formControl` или `formControlName`.

| Свойство         | Описание                                                               | Типизация                      | По умолчанию   |
| ---------------- | ---------------------------------------------------------------------- | ------------------------------ | -------------- |
| `stars`          | количество звёзд                                                       | `number`                       | `5`            |
| `size`           | размер звёзд                                                           | `'small' \| 'base' \| 'large'` | `'small'`      |
| `area`           | область клика: `compact` — по звезде, `extended` — увеличенная на 10px | `'compact' \| 'extended'`      | `'compact'`    |
| `showLabels`     | показывает подписи у начала и конца шкалы                              | `boolean`                      | `false`        |
| `labelMin`       | подпись у начала шкалы                                                 | `string`                       | из локализации |
| `labelMax`       | подпись у конца шкалы                                                  | `string`                       | из локализации |
| `autofocus`      | автофокус при монтировании компонента                                  | `boolean`                      | `false`        |
| `ariaLabel`      | доступное имя рейтинга                                                 | `string`                       | из локализации |
| `ariaLabelledBy` | `id` внешнего элемента-метки для доступности                           | `string`                       | —              |

Значение — `number | null` (`ExtraRatingValue`); `null` означает «оценка не выбрана». Отключённое состояние задаётся формой (`FormControl.disable()`, `disabled: true` в `NgModel`): оно запрещает изменение значения и убирает звёзды из Tab-порядка. Отдельных `readonly`, `paddings`, `required` и `tabindex` в API нет. Кольцо фокуса показывается только при входе с клавиатуры (`Tab`), после клика или тапа — не показывается.

Подписи и размеры показаны в вариантах [small](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25323-24062), [medium](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=27053-133454) и [large](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=27053-133754).

# События

| Событие   | Описание                                        | Типизация                            |
| --------- | ----------------------------------------------- | ------------------------------------ |
| `onRate`  | срабатывает при выставлении оценки              | `EventEmitter<ExtraRatingRateEvent>` |
| `onClear` | срабатывает при сбросе оценки повторным выбором | `EventEmitter<void>`                 |
| `onFocus` | фокус на рейтинге                               | `EventEmitter<FocusEvent>`           |
| `onBlur`  | потеря фокуса                                   | `EventEmitter<FocusEvent>`           |

# ExtraRatingRateEvent

| Свойство        | Описание            | Типизация |
| --------------- | ------------------- | --------- |
| `value`         | выставленная оценка | `number`  |
| `originalEvent` | исходное событие    | `Event`   |
