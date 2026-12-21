[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=375-1701)

# ExtraPassword

| Вход              | Тип                          | По умолчанию | Назначение                                                                 |
| ----------------- | ---------------------------- | ------------ | -------------------------------------------------------------------------- |
| `showFeedback`    | `boolean`                    | `true`       | Панель надёжности при фокусе; скрыта у disabled/readonly.                  |
| `showMaskToggle`  | `boolean`                    | `false`      | Кнопка показать/скрыть пароль.                                             |
| `placeholder`     | `string \| undefined`        | —            | Подсказка пустого поля.                                                    |
| `size`            | `ExtraPasswordSize`          | `"base"`     | Размер поля и иконок.                                                      |
| `variant`         | `'filled' \| 'outlined'`     | `"outlined"` | Вариант PrimeNG: filled или outlined; обе поверхности соответствуют Figma. |
| `fluid`           | `boolean`                    | `false`      | Занимать доступную ширину.                                                 |
| `label`           | `string`                     | `""`         | Текст лейбла.                                                              |
| `labelPosition`   | `ExtraPasswordLabelPosition` | `"top"`      | Лейбл сверху или слева.                                                    |
| `floatLabel`      | `boolean`                    | `false`      | Плавающий лейбл внутри поля, перекрывает labelPosition.                    |
| `caption`         | `string`                     | `""`         | Подпись через ExtraCaptionComponent.                                       |
| `captionSeverity` | `ExtraCaptionSeverity`       | `"base"`     | Вариант подписи; видимая ошибка формы имеет приоритет danger.              |
| `requiredMark`    | `boolean`                    | `false`      | Только визуальная звёздочка, без валидатора.                               |
| `clearable`       | `boolean`                    | `false`      | Кнопка очистки непустого значения; отсутствует у disabled/readonly.        |
| `info`            | `string`                     | `""`         | Текст tooltip на иконке лейбла; иконка скрыта у FloatLabel.                |
| `promptLabel`     | `string`                     | `""`         | Текст для пустого пароля в панели, по умолчанию из словаря PrimeNG.        |
| `weakLabel`       | `string`                     | `""`         | Текст слабого пароля, по умолчанию из словаря PrimeNG.                     |
| `mediumLabel`     | `string`                     | `""`         | Текст среднего пароля, по умолчанию из словаря PrimeNG.                    |
| `strongLabel`     | `string`                     | `""`         | Текст надёжного пароля, по умолчанию из словаря PrimeNG.                   |
| `inputStyleClass` | `string \| undefined`        | —            | Дополнительные CSS-классы внутреннего input.                               |
| `ariaLabel`       | `string \| undefined`        | —            | Доступное имя поля; без label и ariaLabelledBy берётся из словаря PrimeNG. |
| `ariaLabelledBy`  | `string \| undefined`        | —            | ID внешнего элемента, задающего доступное имя.                             |
| `appendTo`        | `any`                        | `"body"`     | Место панели: body, self или HTMLElement.                                  |
| `autofocus`       | `boolean`                    | `false`      | Фокус при монтировании включённого поля.                                   |
| `required`        | `boolean`                    | `false`      | Validators.required и нативный required.                                   |
| `name`            | `string \| undefined`        | —            | Нативное имя input.                                                        |
| `autocomplete`    | `string \| undefined`        | —            | Нативная подсказка автозаполнения.                                         |
| `maxLength`       | `number \| undefined`        | —            | Нативное максимальное число символов.                                      |
| `tabindex`        | `number \| undefined`        | —            | Порядок фокуса, по умолчанию естественный tabindex=0.                      |
| `readonly`        | `boolean`                    | `false`      | Запрет ввода и очистки; показать пароль можно.                             |

| Выход   | Тип                   | Когда                                                |
| ------- | --------------------- | ---------------------------------------------------- |
| `focus` | `EventEmitter<Event>` | Нативный фокус input.                                |
| `blur`  | `EventEmitter<Event>` | Потеря фокуса после передачи touched форме.          |
| `clear` | `EventEmitter<void>`  | Пользователь очистил поле; значение становится null. |
