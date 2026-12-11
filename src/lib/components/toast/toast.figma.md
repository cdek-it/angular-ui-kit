---
component: ExtraToast
selector: extra-toast
import:
  symbol: ExtraToastComponent
  from: '@cdek-it/angular-ui-kit'
figma:
  fileKey: 'Q1BWgZ7zoV5UzlBOnjW0cM'
  nodeId: '27697:170415'
  name: '<Toast>'
status: stable
updated: '2026-12-11'
---

# Toast

Live Figma UI Kit DS: страница Toast 📱, набор `27697:170415` — 10 вариантов
(`severity` secondary/info/success/danger/warning × `fluid` false/true), props `show-timer`, `show-close`,
`show-icon`, `show-caption`, `show-content`, `show-footer`, `message`, `caption`, слоты `<Slot.Body>`, `<Slot.Footer>`.

Toast — overlay-вариант `ExtraMessage`: контейнер `<extra-toast>` монтируется один раз, содержимое передаётся
императивно через `ExtraToastService.add({...})`.

| Figma                                            | API                               | Геометрия                                                                                  |
| ------------------------------------------------ | --------------------------------- | ------------------------------------------------------------------------------------------ |
| `severity=secondary/info/success/danger/warning` | поле `severity` в `add()`         | Фон `colorScheme.*.background`, прозрачная рамка, media иконки 32, глиф 24                 |
| `fluid=true`                                     | `fluid`                           | Ширина 100% контейнера; базовый вариант — 304                                              |
| `show-timer=true`                                | `showTimer`, `timerFixed`, `life` | Линия таймера 4 px внизу, заполнение 75 %, анимация по `life`; `timerFixed` — без анимации |
| `show-close=true`                                | `showClose`                       | Кнопка 24×24, радиус 4, иконка `ti-x` 16                                                   |
| `show-icon=true`                                 | `showIcon`                        | Иконка `ti-*` 32                                                                           |
| `show-caption=true`                              | `caption`                         | Подпись 14/18                                                                              |
| `show-content=true`                              | шаблон `content` в `add()`        | Слот `.p-toast-message-text`                                                               |
| `show-footer=true`                               | шаблон `footer` в `add()`         | Класс `.p-toast-footer`                                                                    |
| `message`, `caption`                             | `message`, `caption`              | Текст заголовка и подписи                                                                  |

Базовые значения: ширина 304, радиус 14, контент паддинг 14, заголовок 16/20, тень `effects.elevation.300`
(status) / `effects.elevation.400` (secondary).

## Отличия и ограничения

- `position`, `key`, `life` — свойства контейнера (в Figma их нет); `width` через CSS-переменную — расширение кита.
- `showTimer` управляет только линией; автоскрытие по-прежнему задаётся `timer`/`life`.
- Токены `extend.ext*.closeButton.focusBackground` добавлены по Figma, но в CSS не применяются (фокус кнопки
  закрытия уже покрыт focus-ring кольцом) — гейт помечает их WARN.
- Гейт `check-stories-source` структурно неприменим: контейнер скрыт, пока нет сообщения; snippets проверены вручную
  (один `<extra-toast>` на story, параметры — в payload сервиса).
- `onClose` и слоты передаются в payload сервиса, а не входами контейнера.

Статичные карточки-превью из примеров удалены, чтобы UI совпадал с показанным кодом; примеры сохранены.
Описания stories и Controls скопированы из `origin/main` дословно.
