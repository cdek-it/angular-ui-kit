[Открыть в Figma →](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=15953-4475&m=dev)

# ExtraToast

> ✅ **Реализован**: `ExtraToastComponent` (`@cdek-it/angular-ui-kit`) соответствует спецификации.

Уведомление, отображаемое поверх интерфейса (overlay-вариант `ExtraMessage`; в потоке документа используется `ExtraMessage`).

Показ уведомлений устроен в два уровня: сам компонент `<extra-toast>` — это контейнер, монтируемый
один раз, а показ каждого отдельного уведомления выполняется отдельным императивным вызовом. Поэтому
и свойства ниже разделены на два независимых набора.

# Свойства компонента (`<extra-toast>`)

| Свойство   | Описание                                                                                       | Типизация                                                                                       | По умолчанию |
| ---------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------ |
| `position` | позиция группы уведомлений на экране                                                           | `top-right \| top-left \| top-center \| bottom-right \| bottom-left \| bottom-center \| center` | `top-right`  |
| `key`      | ключ контейнера; показывает только уведомления с тем же `key` (несколько независимых очередей) | `string`                                                                                        | —            |
| `life`     | время автозакрытия по умолчанию (мс) для уведомлений этого контейнера                          | `number`                                                                                        | `5000`       |

# Свойства уведомления (передаются при вызове показа)

| Свойство    | Описание                                                     | Типизация                              | По умолчанию             |
| ----------- | ------------------------------------------------------------ | -------------------------------------- | ------------------------ |
| `severity`  | тип сообщения                                                | `info \| success \| warning \| danger` | `info`                   |
| `showTimer` | таймер автоскрытия                                           | `boolean`                              | `true`                   |
| `message`   | заголовок сообщения                                          | `string`                               | —                        |
| `caption`   | подробности сообщения                                        | `string`                               | —                        |
| `icon`      | класс иконки tabler icon (вместо стандартной для `severity`) | `string`                               | — (иконка по `severity`) |
| `showClose` | кнопка закрытия                                              | `boolean`                              | `false`                  |

# Слоты (content projection)

Относятся к уведомлению — так же передаются при вызове показа, а не проецируются в `<extra-toast>`.

| Слот      | Описание              |
| --------- | --------------------- |
| `content` | контент после caption |
| `footer`  | контент футера        |

# События

Относится к уведомлению — передаётся полем при вызове показа, а не эмитится самим `<extra-toast>`.

| Событие | Описание                             | Типизация    |
| ------- | ------------------------------------ | ------------ |
| `close` | срабатывает при закрытии уведомления | `() => void` |

# Реализация в vue-ui-kit

> ✅ **Реализован**: `ExtraToast` + `useExtraToast()` + плагин `ExtraToastService` (`@cdek-it/vue-ui-kit`), [PR](https://github.com/cdek-it/vue-ui-kit/pull/222).

Контейнер монтируется один раз, показ уведомления — императивный вызов. Подключение и показ:

```typescript
import { createApp } from 'vue';
import { ExtraToastService, ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const app = createApp(App);
app.use(ExtraToastService);

const toast = useExtraToast();
toast.add({ severity: 'success', message: 'Готово', caption: 'Операция выполнена' });
```

Отличия от таблиц выше, обусловленные Vue:

| Спека (таблицы выше) | vue-ui-kit | Причина |
| -------------------- | ---------- | ------- |
| контейнер `key` | проп `group` | `key` во Vue — зарезервированный атрибут |
| контейнер `life` (дефолт 5000) | дефолт `life` применяется к сообщению в `useExtraToast().add()` | PrimeVue Toast не имеет контейнерного пропа `life` |
| `showTimer` | `showTimer` (upstream `timer` PrimeVue принимается молча) | |
| слоты `content`/`footer` (`TemplateRef`) | поля `content`/`footer` объекта сообщения: `VNode` или `() => VNode` | во Vue нет `TemplateRef`, контент передаётся данными |
| `severity` `info \| success \| warning \| danger` | те же значения; upstream-имена `warn`/`error` принимаются молча | |
| — | проп контейнера `width`: `sm \| md \| lg \| xlg` | расширение vue-ui-kit |
| — | слоты контейнера `messageicon` / `message` / `container` (переопределение разметки PrimeVue) | расширение vue-ui-kit |

Остальные поля (`message`, `caption`, `icon`, `showClose`, `close`/`onClose`, `position`) соответствуют таблицам выше.
