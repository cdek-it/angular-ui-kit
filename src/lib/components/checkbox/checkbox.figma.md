---
component: ExtraCheckbox
selector: extra-checkbox
import:
  symbol: ExtraCheckboxComponent
  from: '@cdek-it/angular-ui-kit'
figma:
  fileKey: 'Q1BWgZ7zoV5UzlBOnjW0cM'
  nodeId: '16:13529'
  name: '<Checkbox>'
status: stable
updated: '2026-12-14'
---

## Модель и состояния

`ExtraCheckboxComponent` оборачивает бинарный PrimeNG Checkbox. Значение — `boolean`, передаётся через `[(ngModel)]`, `formControl` или `formControlName`. Изменение пользователем вызывает `onChange` с `{ checked, originalEvent }`.

| Figma                      | Angular                                     |
| -------------------------- | ------------------------------------------- |
| `checked`                  | Значение формы                              |
| `indeterminate`            | `[indeterminate]`                           |
| `state=disabled`           | Отключённый FormControl                     |
| `state=danger`             | Невалидный контрол после touched или dirty  |
| `state=hover/focus`        | Наведение / клавиатурный фокус              |
| `show-label`, `label-text` | `label`; пустая строка скрывает подпись     |
| `show-caption`             | `caption`; пустая строка скрывает пояснение |

Компонент соответствует Figma-компоненту `<Checkbox>` (nodeId `16:13529`) с VARIANT-свойствами `state` (default, hover, focus, danger, disabled), `checked` и `indeterminate`. Иконки галочки и минуса в боксе соответствуют DS и не настраиваются — отдельного инпута для иконки нет.

Все десять входов перечислены в [API](../../../../docs/components-api/checkbox.md). `disabled` и `invalid` определяются формой; `binary`, `value`, `size`, `variant` и `checkboxIcon` не входят в API обёртки.

## Пример

```html
<extra-checkbox
  [formControl]="acceptControl"
  label="Согласен с условиями"
  caption="Подтвердите согласие"
  [required]="true"
  (onChange)="onAcceptChange($event)"
></extra-checkbox>
```

`required` использует `Validators.requiredTrue`. Отключение задаётся при создании контрола или через `control.disable()`. `readonly` оставляет элемент доступным для фокуса, запрещая изменение значения. Blur отмечает контрол touched. `autofocus` применяется после рендера к доступному полю.

## Props mapping

| Свойство | Тип | По умолчанию | Описание |
|----------|-----|--------------|---------|
| `label` | `string` | `''` | Текст названия; без `label` и `caption` рендерится голый бокс без обёртки |
| `labelPosition` | `'right' \| 'left'` | `'right'` | Положение лейбла относительно бокса |
| `caption` | `string` | `''` | Текст пояснения под лейблом |
| `indeterminate` | `boolean` | `false` | Третье состояние «частично выбрано» — Figma `indeterminate=true` |
| `readonly` | `boolean` | `false` | Режим только для чтения: значение не меняется по клику |
| `required` | `boolean` | `false` | Поле обязательно: контрол невалиден, пока чекбокс не отмечен |
| `ariaLabel` | `string \| undefined` | `undefined` | Метка для программ экранного доступа |
| `ariaLabelledBy` | `string \| undefined` | `undefined` | Идентификатор элемента с меткой для доступности |
| `tabindex` | `number \| undefined` | `undefined` | Порядок перехода по Tab |
| `autofocus` | `boolean` | `false` | Автофокус при монтировании компонента |

| Событие | Тип | Описание |
|---------|-----|---------|
| `onChange` | `ExtraCheckboxChangeEvent` (`{ checked: boolean; originalEvent: Event }`) | Срабатывает при изменении состояния пользователем |

Состояние «отмечен» (Figma `checked`) задаётся моделью: `[(ngModel)]`, `formControl` или `formControlName`; значение — `true`/`false`.

Состояния `disabled` (Figma `state=disabled`) и ошибки (Figma `state=danger`) отдельных инпутов не имеют и задаются через Angular-формы: `FormControl.disable()` (или `[disabled]` с `ngModel`) и валидаторы на контроле (`Validators`). Подпись `label` связывается с полем самим компонентом — внешний `<label>` и отдельный `inputId` не нужны.

## Variants

### Default (не отмечен)

Figma: state=default, checked=false, indeterminate=false

```html
<extra-checkbox label="Согласен с условиями" [(ngModel)]="isChecked"></extra-checkbox>
```

### Checked (отмечен)

Figma: state=default, checked=true, indeterminate=false

```html
<extra-checkbox label="Согласен с условиями" [(ngModel)]="isChecked"></extra-checkbox>
```

```ts
isChecked = true;
```

### Indeterminate (частично выбрано)

Figma: state=default, checked=false, indeterminate=true

```html
<extra-checkbox label="Выбрать все" [indeterminate]="someSelected" [(ngModel)]="allSelected"></extra-checkbox>
```

### Disabled (отключён)

Figma: state=disabled

```html
<extra-checkbox label="Недоступно" [formControl]="disabledControl"></extra-checkbox>
```

```ts
disabledControl = new FormControl({ value: false, disabled: true });
```

### Danger / invalid (ошибка)

Figma: state=danger

```html
<extra-checkbox label="Согласен с условиями" [formControl]="acceptControl"></extra-checkbox>
```

```ts
acceptControl = new FormControl(false, Validators.requiredTrue);
```

### С пояснением и лейблом слева

Figma: `<Checkbox>` в шаблоне подписи поля с caption

```html
<extra-checkbox label="Уведомления" caption="Присылать SMS о статусе" labelPosition="left" [(ngModel)]="notify"></extra-checkbox>
```

## Slots

Не используются.

## Геометрия и иконки

Проверены 15 вариантов в каждой теме: default, hover, focus, disabled, danger для пустого, отмеченного и неопределённого состояния. Квадрат 24×24, радиус 8, расстояние до подписи 12, верхний отступ текста 2, label 14/20. Caption использует общий `ExtraCaptionComponent` с типографикой 14/14. При фокусе и ошибке рамка заменяется внешним кольцом 2.

Галочка и минус — контуры Tabler Icons, которые рисуются через clip-path поверх SVG PrimeNG без загрузки шрифта и внешних ресурсов. Пользовательские шаблоны иконок не заменяются.

Общая ширина при `label="label"`, `caption="Caption"` около 100,7 px против 102 в Figma: разница возникает в метриках текста и шрифтовой иконки общего Caption. Ширина остаётся по содержимому, чтобы поддерживать произвольные подписи.

## Доступность

Label связан с внутренним input уникальным id. Caption подключён через `aria-describedby`. Без label используется доступное имя «Выбор», которое можно заменить через `ariaLabel` или `ariaLabelledBy`. Отключённое поле исключается из Tab-порядка; `tabindex` применяется к доступному полю.

## Do / Don't

**Do:**
- Задавайте состояние через модель (`[(ngModel)]` / `formControl`)
- Для невалидного состояния используйте валидаторы формы (Figma `state=danger`)
- Используйте `[indeterminate]="true"` только для «частично выбранного» родительского флажка

**Don't:**
- Не передавайте `binary`, `value`, `size`, `variant`, `checkboxIcon`, `inputId` — у обёртки их нет
- Не подменяйте иконку галочки/минуса стилями приложения — она уже соответствует DS
- Не оборачивайте компонент во внешний `<label>` — подпись задаётся через `label`

## Related

- [Токены](../../figma-code-connect/tokens.md) — цветовые токены состояний и `invalid`
- [Conventions](../../figma-code-connect/conventions.md) — соглашения маппинга Figma → Angular
- [ExtraRadiobutton](../radiobutton/radiobutton.figma.md) — та же раскладка label/caption и работа с формами
