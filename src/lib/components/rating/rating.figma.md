---
component: ExtraRating
selector: extra-rating
import:
  symbol: ExtraRatingComponent
  from: '@cdek-it/angular-ui-kit'
figma:
  fileKey: 'Q1BWgZ7zoV5UzlBOnjW0cM'
  nodeId: '384:1881'
  name: '<Rating>'
status: stable
updated: '2026-12-23'
---

# Rating

Figma `<Rating>` (`384:1881`) построен на осях `area`, `disabled`, `size` и `state`.

| Figma                    | Angular                             | Геометрия                                                                  |
| ------------------------ | ----------------------------------- | -------------------------------------------------------------------------- |
| `area=compact`           | `area="compact"`                    | item равен звезде: 24 / 28 / 42 px; labels без бокового отступа            |
| `area=extended`          | `area="extended"`                   | item 44 / 48 / 62 px, padding 10 px, labels с `padding-inline: 10px`       |
| `disabled=true`          | `FormControl.disable()`             | значение не меняется, hover не показывается; размеры и padding не меняются |
| `size=small/base/large`  | `size="small" \| "base" \| "large"` | звёзды 24 / 28 / 42 px                                                     |
| `state=default/selected` | значение `null` / выбрано N звёзд   | заполненные звёзды `#f5b83d`, пустые `#85888e`                             |
| `state=hover`            | hover превью                        | только при `disabled=false`; первые три звезды контурные `#f5b83d`         |
| `show-labels=true`       | `showLabels`                        | подписи 12/14, цвет `#85888e`; `label-min` / `label-max`                   |

`area` управляет только площадью клика и отступами. Возможность изменить значение определяет только `disabled`; отдельного `readonly` в Figma и Angular API нет. `paddings` из прежней документации не используется.

Значение оценки задаётся моделью (`[(ngModel)]`, `formControl`, `formControlName`). `stars` задаёт число звёзд (по умолчанию 5). `autofocus`, `ariaLabel` и `ariaLabelledBy` не имеют отдельной оси в Figma.

Figma-варианты: 3 размера × 2 `area` × 2 `disabled`; для `disabled=false` есть `default`, `selected` и `hover`, для `disabled=true` — только `default` и `selected` (30 вариантов).
