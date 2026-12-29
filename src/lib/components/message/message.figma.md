---
component: ExtraMessage
selector: extra-message
import:
  symbol: ExtraMessageComponent
  from: '@cdek-it/angular-ui-kit'
figma:
  fileKey: 'Q1BWgZ7zoV5UzlBOnjW0cM'
  nodeId: '27679:153421'
  name: '<Message>'
status: stable
updated: '2026-12-11'
---

# Message

Figma UI Kit DS v2.1: страница MESSAGES, набор `<Message>` `27679:153421` — 10 вариантов
(`severity` secondary/info/success/warning/danger × `fluid` false/true), close-кнопка —
`_<Message.ButtonClose>` `27697:161804` (`severity` × `state` default/hover/focus).

| Figma                                    | API                                              | Геометрия                                                          |
| ---------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------ |
| `severity=secondary`                     | `severity="secondary"`                           | Фон `colors.solid.zinc.50`, иконка и текст `color.fg.default`      |
| `severity=info/success/warning/danger`   | `severity`                                       | Фон `color.bg.status.*.weak.default`, иконка `message.extend.ext*` |
| `fluid=true`                             | `fluid`                                          | Ширина по контейнеру (в Figma 404, в ките — растяжение)            |
| `messages/width` small/base/large/xlarge | `size`                                           | 272 / 304 / 336 / 400                                              |
| `show-icon=true`                         | `showIcon`                                       | Медиа 32×32, глиф 24 (path 20)                                     |
| `show-close=true`                        | `showClose`                                      | Кнопка 24×24, радиус 4, иконка `ti-x` 16 (path 9,3)                |
| `show-timer=true`                        | `showTimer`                                      | Линия 4 px внизу, вставка 14, rail 8 px; автоскрытие 3 с           |
| `message`                                | `message`                                        | Заголовок 16/20, вес 700, `color.fg.default`                       |
| `caption` + `show-caption`               | `caption`                                        | Подпись 14/18, вес 400, `color.fg.default`, gap 4                  |
| `Slot.Body` / `Slot.Footer`              | `<ng-content>` / `extraMessageTemplate="footer"` | Слоты под текстом, gap 14                                          |

Базовые значения: корпус 304×auto, радиус 14, паддинг контента 14 со всех сторон, gap контента 14,
gap иконка↔текст 8, текст↔close 14, отступ заголовка сверху 6, таймер 276×4.
Рамка: `borderWidth` 1 px, цвет прозрачный — видимой линии в макете нет.
Заливки: secondary `#fafafa`, info `#fafdff`, success `#fafffb`, danger `#fffafa`, warning `#fffdfa`.
Иконки: secondary `#2b2e33`, info `#4496e8`, success `#1dc831`, danger `#e85244`, warning `#f5b83d`.
Таймер: secondary `#f0f0f1`/`#cecfd2`, info `#d4ecfe`/`#aad7fb`, success `#d4fedc`/`#aafbb7`,
danger `#fed4d4`/`#fbacaa`, warning `#ffeed4`/`#fddeaa`.

## Состояния

| Состояние       | Figma                                                | Реализация                                                                            |
| --------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------- |
| close default   | фон прозрачный, глиф `#2b2e33`                       | фон `colors.alpha.black.0`, цвет `color.fg.default`                                   |
| close hover     | фон прозрачный (вариант `state=hover` не отличается) | без hover-фона, токен `closeButton.hoverBackground`                                   |
| close focus     | в макете без видимого кольца                         | `focus-visible` с кольцом `color.border.focus` — осознанное отклонение по доступности |
| selected/active | в макете нет                                         | —                                                                                     |

## Отличия и ограничения

- Размерная лестница `size` (small/base/large/xlarge) перенесена из переменной Figma `messages/width`:
  272 / 304 / 336 / 400. `fluid` — расширение кита.
- Заголовок в макете набран `Noto Sans Display Bold`; в ките подключён только `Noto Sans` 400/700,
  поэтому используется `fonts.fontFamily.base` + `fontWeight.bold` — та же ситуация, что у `toast`.
- Тёмной темы в наборе нет: фон и текст берут `semantic`-алиасы (переключаются темой),
  фон secondary и цвета таймера заданы примитивами по аналогии с `toast`.
- Токены `colorScheme.*.outlined.*` и `simple.*` в CSS не применяются — резерв дизайна.
- `role`/aria уведомления — от PrimeNG Message, отдельного API не добавляли.
- Дефолт `showClose` — `true`, как `show-close` в Figma.
