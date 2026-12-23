[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=484-5470&m=dev)

# ExtraInputText

| Свойство          | Описание                                                                                  | Типизация                          | По умолчанию |
| ----------------- | ----------------------------------------------------------------------------------------- | ---------------------------------- | ------------ |
| `placeholder`     | текст подсказки внутри поля                                                               | `string`                           | `''`         |
| `label`           | текст названия поля                                                                       | `string`                           | `''`         |
| `labelPosition`   | положение лейбла                                                                          | `top \| left`                      | `top`        |
| `floatLabel`      | плавающий лейбл внутри поля (перекрывает `labelPosition`)                                 | `boolean`                          | `false`      |
| `requiredMark`    | маркер «\*» перед лейблом (только визуальный, валидацию не включает)                      | `boolean`                          | `false`      |
| `clearable`       | отображение иконки для очистки поля                                                       | `boolean`                          | `false`      |
| `caption`         | текст пояснения под полем                                                                 | `string`                           | `''`         |
| `captionSeverity` | вариант пояснения (цвет и штатная иконка): `base`, `success`, `warning`, `danger`, `info` | `ExtraCaptionSeverity`             | `base`       |
| `showCaptionIcon` | отображение штатной или кастомной иконки пояснения (слот `captionIcon`)                   | `boolean`                          | `true`       |
| `info`            | текст с доп. информацией (показывается в тултипе иконки ti-info-circle)                   | `string`                           | `''`         |
| `size`            | размер поля                                                                               | `small \| base \| large \| xlarge` | `base`       |
| `fluid`           | растягивает поле на всю ширину контейнера                                                 | `boolean`                          | `false`      |
| `type`            | тип поля input                                                                            | `text \| password`                 | `text`       |
| `readonly`        | только для чтения                                                                         | `boolean`                          | `false`      |
| `required`        | поле обязательно для заполнения                                                           | `boolean`                          | `false`      |
| `name`            | имя поля (нативный атрибут `name`); используется браузером для автозаполнения             | `string`                           | —            |
| `autocomplete`    | значение нативного атрибута `autocomplete`                                                | `string`                           | —            |
| `maxLength`       | максимальное количество символов                                                          | `number`                           | —            |
| `ariaLabel`       | метка для программ экранного доступа                                                      | `string`                           | —            |
| `ariaLabelledBy`  | `id` внешнего элемента-метки для доступности                                              | `string`                           | —            |
| `autofocus`       | автофокус при монтировании компонента                                                     | `boolean`                          | `false`      |
| `tabindex`        | порядок перехода по Tab                                                                   | `number`                           | —            |

В невалидном состоянии поля для пояснения принудительно применяется `danger` независимо от `captionSeverity`.

# Слоты (content projection)

| Слот          | Описание                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `caption`     | полная замена пояснения под полем                                                                                               |
| `captionIcon` | замена только иконки пояснения; текст берётся из `caption`, цвет — из `captionSeverity`; скрывается при `showCaptionIcon=false` |

# Стекозависимые пропсы

| Описание      | Angular                                         | Vue          | React   | Типизация | По умолчанию |
| ------------- | ----------------------------------------------- | ------------ | ------- | --------- | ------------ |
| значение поля | `ngModel` \| `formControl` \| `formControlName` | `modelValue` | `value` | `string`  | `''`         |
