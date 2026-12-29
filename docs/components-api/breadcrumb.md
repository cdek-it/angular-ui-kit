[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=735-7985&m=dev)

# ExtraBreadcrumb

> ✅ **Реализован**: `ExtraBreadcrumbComponent` (`@cdek-it/angular-ui-kit`) соответствует спецификации.

Навигационный компонент «хлебные крошки», показывающий путь текущей страницы в иерархии.
Использует `p-breadcrumb` как основу для разметки, навигации и доступности; пункты, типы,
меню и сворачивание реализованы кастомным шаблоном.

## Свойства

| Свойство        | Описание                                                       | Типизация                                  | По умолчанию          |
| --------------- | -------------------------------------------------------------- | ------------------------------------------ | --------------------- |
| `model`         | пункты пути; последний видимый пункт без `url`/`command`/`routerLink` — текущая страница | `ExtraBreadcrumbItem[]`                    | `[]`                  |
| `home`          | корневой пункт «Домой» (обычно иконка)                          | `ExtraBreadcrumbItem \| undefined`         | `undefined`           |
| `separatorIcon` | CSS-класс иконки сепаратора                                     | `string`                                   | `'ti ti-chevron-right'` |
| `maxItems`      | максимальное число видимых пунктов; середина сворачивается в `ellipsis` | `number \| undefined`                      | `undefined`           |
| `ariaLabel`     | доступное имя навигации                                         | `string`                                   | `'Хлебные крошки'`    |

- `home` участвует в подсчёте `maxItems` и в выборе последнего видимого пункта.
- При `visible: false` пункт не отображается, не участвует в подсчёте `maxItems` и не может стать текущей страницей.
- `ellipsis` и `dropdown` не рендерятся, если у них нет видимых дочерних `items`.

## События

Событий нет. Действие пункта задаётся через `command` в `ExtraBreadcrumbItem` или навигацией по
`url`/`routerLink`.

## ExtraBreadcrumbItem

```ts
type ExtraBreadcrumbItemType = 'link' | 'page' | 'ellipsis' | 'dropdown';

interface ExtraBreadcrumbItem extends ExtraMenuItem {
  type?: ExtraBreadcrumbItemType;
  items?: ExtraBreadcrumbItem[];
  ariaLabel?: string;
}
```

| Свойство    | Описание                                                                 | Типизация                                                                 | По умолчанию |
| ----------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ------------ |
| `type`      | явный тип пункта                                                         | `'link' \| 'page' \| 'ellipsis' \| 'dropdown'`                            | —            |
| `items`     | пункты меню для `dropdown` и скрытые уровни для `ellipsis`               | `ExtraBreadcrumbItem[]`                                                   | —            |
| `ariaLabel` | доступное имя кнопки `ellipsis`                                          | `string`                                                                  | `'Показать скрытые разделы'` |

### Правила определения типа

1. Если задан `type`, используется он.
2. Если у пункта есть видимые `items`, тип — `dropdown`.
3. Последний видимый пункт без `url`, `command` и `routerLink` — `page`.
4. Остальные пункты — `link`.

Текущая страница (`page`) рендерится как `span` с `aria-current="page"` и не является ссылкой.

## Поддержка полей ExtraMenuItem

| Поле                                                                                          | Поддержка | Примечание |
| --------------------------------------------------------------------------------------------- | --------- | ---------- |
| `label`, `icon`                                                                               | ✅        | `icon` — CSS-класс tabler целиком; для `home` по умолчанию `ti ti-home` |
| `url`, `target`                                                                               | ✅        | нативный `<a>` |
| `routerLink`, `queryParams`, `fragment`, `queryParamsHandling`, `preserveFragment`, `skipLocationChange`, `replaceUrl`, `state`, `routerLinkActiveOptions` | ✅ | Angular Router; при `disabled` переход отключается |
| `command`, `disabled`                                                                         | ✅        | `command` вызывается до навигации; `disabled` блокирует клик и фокус |
| `visible`                                                                                     | ✅        | фильтрует `home`, `model` и вложенные `items` |
| `tabindex`, `title`, `id`                                                                     | ✅        | для ссылок; у пунктов меню `tabindex="-1"` и фокус перемещается стрелками |
| `items`                                                                                       | ✅        | меню `dropdown` / скрытые уровни `ellipsis` |
| `badge`, `badgeStyleClass`, `tooltip`, `tooltipOptions`, `style`, `styleClass`, `iconStyle`, `iconClass`, `escape`, `expanded`, `automationId` | ❌ | не входят в контракт Breadcrumb |

`separatorIcon` задаётся только на компоненте: штатный `pTemplate="separator"` PrimeNG не получает
контекст пункта.

## Клавиатура и доступность

| Элемент | Клавиши / атрибуты |
| ------- | ------------------ |
| Навигация | `<nav aria-label="...">`, `aria-current="page"` у текущей страницы |
| Ссылки (`url`/`routerLink`) | Tab, Enter (нативная активация), `aria-disabled` в disabled-состоянии |
| Ссылки с `command` без `href` | `tabindex="0"`, Enter/Space вызывают `command` |
| Триггер `dropdown`/`ellipsis` | `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`; Enter/Space/щелчок открывают меню, `ArrowDown`/`ArrowUp` открывают и ставят фокус на пункт, `Escape` закрывает и возвращает фокус |
| Меню | `role="menu"`, пункты `role="menuitem"`; `ArrowDown`/`ArrowUp` — циклический фокус, `Home`/`End` — первый/последний, `Escape`/`Tab` — закрыть и вернуть фокус на триггер |
