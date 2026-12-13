---
component: ExtraCheckbox
selector: extra-checkbox
import:
  symbol: ExtraCheckboxComponent
  from: '@cdek-it/angular-ui-kit'
figma:
  fileKey: 'Khh7arsuXss3ncqy1Dz3OZ'
  nodeId: '16:13529'
  componentKey: 'ce267dfcda08b2861c4aa2aea4af70194735c9f0'
  name: '<Checkbox>'
status: stable
updated: '2026-12-14'
---

## Overview

`ExtraCheckbox` — флажок для одиночного выбора «да/нет». Компонент сам рендерит подпись (`label`) и пояснение (`caption`) рядом с боксом — внешняя обёртка `<label>` не нужна. Оборачивает PrimeNG `p-checkbox` в бинарном режиме и реализует `ControlValueAccessor`, поэтому работает с `[(ngModel)]` и реактивными формами (`formControl` / `formControlName`).

Компонент соответствует Figma-компоненту `<Checkbox>` (nodeId `16:13529`) с VARIANT-свойствами `state` (default, hover, focus, danger, disabled), `checked` и `indeterminate`. Иконки галочки и минуса в боксе соответствуют DS и не настраиваются — отдельного инпута для иконки нет.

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

## Related

- [Токены](../../figma-code-connect/tokens.md) — цветовые токены состояний и `invalid`
- [Conventions](../../figma-code-connect/conventions.md) — соглашения маппинга Figma → Angular
- [ExtraRadiobutton](../radiobutton/radiobutton.figma.md) — та же раскладка label/caption и работа с формами

## Do / Don't

**Do:**
- Задавайте состояние через модель (`[(ngModel)]` / `formControl`)
- Для невалидного состояния используйте валидаторы формы (Figma `state=danger`)
- Используйте `[indeterminate]="true"` только для «частично выбранного» родительского флажка

**Don't:**
- Не передавайте `binary`, `value`, `size`, `variant`, `checkboxIcon`, `inputId` — у обёртки их нет
- Не подменяйте иконку галочки/минуса стилями приложения — она уже соответствует DS
- Не оборачивайте компонент во внешний `<label>` — подпись задаётся через `label`
