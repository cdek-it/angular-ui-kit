[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=21-1193&m=dev)

# ExtraBadge

> ✅ **Реализован**: `ExtraBadgeComponent` (`@cdek-it/angular-ui-kit`) соответствует спецификации.

Счётчик или статус для элемента.

| Свойство   | Описание                                              | Типизация                                         | По умолчанию |
| ---------- | ----------------------------------------------------- | ------------------------------------------------- | ------------ |
| `severity` | вариант стиля                                         | `primary \| info \| success \| warning \| danger` | `primary`    |
| `value`    | значение (счётчик/текст; при `dot=true` игнорируется) | `string \| number`                                | `''`         |
| `dot`      | режим точки (без значения; приоритетнее `value`)      | `boolean`                                         | `false`      |
| `size`     | размер                                                | `small \| base \| large`                          | `base`       |
