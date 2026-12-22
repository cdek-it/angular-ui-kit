import { Meta, moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ExtraDatePickerComponent } from '../../../lib/components/date-picker/date-picker.component';
import { DATE_PICKER_DEFAULTS, DatePickerArgs } from './examples/date-picker-source';
import { DatePickerDefaultComponent } from './examples/date-picker-default.component';
import { DatePickerLocaleComponent, Locale } from './examples/date-picker-locale.component';
import { Default } from './examples/date-picker-basic.component';
import { Error } from './examples/date-picker-invalid.component';
import { Disabled } from './examples/date-picker-disabled.component';
import { Readonly } from './examples/date-picker-readonly.component';
import { FloatLabel } from './examples/date-picker-float-label.component';
import { Range } from './examples/date-picker-range.component';
import { Clearable } from './examples/date-picker-clear-icon.component';
import { Fluid } from './examples/date-picker-fluid.component';
import { Inline } from './examples/date-picker-inline.component';
import { Time } from './examples/date-picker-time.component';
import { TimeOnly } from './examples/date-picker-time-only.component';
import { ButtonBar } from './examples/date-picker-button-bar.component';

const meta: Meta<DatePickerArgs> = {
  title: 'Components/Form/DatePicker',
  component: ExtraDatePickerComponent,
  tags: ['autodocs', 'datepicker'],
  decorators: [
    moduleMetadata({
      imports: [DatePickerDefaultComponent, DatePickerLocaleComponent]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: `Компонент выбора даты и времени. Реализует \`ControlValueAccessor\` — работает с реактивными формами и \`ngModel\`. [Figma Design](https://www.figma.com/design/4TYeki0MDLhfPGJstbIicf/UI-kit-PrimeFace-(DS)?node-id=484-5726).

\`\`\`typescript
import { ExtraDatePickerComponent } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    },
    designTokens: { prefix: '--p-datepicker' }
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'base', 'large', 'xlarge'],
      description: 'Размер поля ввода',
      table: {
        category: 'Props',
        defaultValue: { summary: 'base' },
        type: { summary: "'small' | 'base' | 'large' | 'xlarge'" }
      }
    },
    selectionMode: {
      control: 'select',
      options: ['single', 'multiple', 'range'],
      description: 'Режим выбора даты',
      table: {
        category: 'Props',
        defaultValue: { summary: 'single' },
        type: { summary: "'single' | 'multiple' | 'range'" }
      }
    },
    showIcon: {
      control: 'boolean',
      if: { arg: 'inline', truthy: false },
      description: 'Отображает иконку календаря',
      table: {
        category: 'Props',
        defaultValue: { summary: 'true' }
      }
    },
    showButtonBar: {
      control: 'boolean',
      description: 'Отображает кнопки «Сегодня» и «Очистить» в подвале панели',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    showTime: {
      control: 'boolean',
      description: 'Включает выбор времени',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    inline: {
      control: 'boolean',
      description: 'Отображает календарь инлайн без поля ввода',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    invalid: {
      control: 'boolean',
      description: 'Невалидность поля, управляется через FormControl',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    disabled: {
      control: 'boolean',
      description: 'Управляется через FormControl (setDisabledState)',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    readonly: {
      control: 'boolean',
      description: 'Переводит поле в режим «только чтение»',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    placeholder: {
      control: 'text',
      description: 'Текст подсказки внутри поля',
      table: {
        category: 'Props'
      }
    },
    dateFormat: {
      control: 'text',
      description: 'Формат отображения даты',
      table: {
        category: 'Props',
        defaultValue: { summary: 'dd.mm.yy' }
      }
    },
    hourLabel: {
      control: 'text',
      description: 'Подпись поля часов в блоке времени',
      table: {
        category: 'Props',
        defaultValue: { summary: 'Часы' },
        type: { summary: 'string' }
      }
    },
    minuteLabel: {
      control: 'text',
      description: 'Подпись поля минут в блоке времени',
      table: {
        category: 'Props',
        defaultValue: { summary: 'Минуты' },
        type: { summary: 'string' }
      }
    },
    onSelect: {
      control: false,
      description: 'Событие выбора даты',
      table: {
        category: 'Events',
        type: { summary: 'EventEmitter<Date>' }
      }
    },
    clearable: {
      control: 'boolean',
      if: { arg: 'readonly', truthy: false },
      description: 'Отображает иконку очистки содержимого поля',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' }
      }
    },
    iconDisplay: {
      control: 'select',
      options: ['input', 'button'],
      description: 'Где показывать иконку календаря: в поле ввода или отдельной кнопкой',
      table: { category: 'Props' }
    },
    hourFormat: {
      control: 'select',
      options: [24, 12],
      description: 'Формат времени: 24 или 12 часов',
      table: { category: 'Props' }
    },
    minDate: { control: 'date', description: 'Минимальная доступная дата', table: { category: 'Props' } },
    maxDate: { control: 'date', description: 'Максимальная доступная дата', table: { category: 'Props' } },
    view: {
      control: 'select',
      options: ['day', 'month', 'year', 'time', 'date'],
      description: 'Начальный вид панели: день, месяц, год или время',
      table: { category: 'Props' }
    },
    showOtherMonths: {
      control: 'boolean',
      description: 'Показывать дни соседних месяцев в сетке',
      table: { category: 'Props' }
    },
    selectOtherMonths: {
      control: 'boolean',
      description: 'Разрешает выбирать дни соседних месяцев',
      table: { category: 'Props' }
    },
    label: { control: 'text', description: 'Подпись поля', table: { category: 'Props' } },
    labelPosition: {
      control: 'select',
      options: ['top', 'left'],
      description: 'Положение подписи: сверху или слева',
      table: { category: 'Props' }
    },
    floatLabel: {
      control: 'boolean',
      description: 'Подпись внутри поля, всплывающая при вводе',
      table: { category: 'Props' }
    },
    caption: {
      control: 'text',
      description: 'Подпись под полем — подсказка или сообщение',
      table: { category: 'Props' }
    },
    captionSeverity: {
      control: 'select',
      options: ['base', 'danger', 'success', 'warning', 'info'],
      description: 'Тон подписи: обычный, ошибка, успех, предупреждение, информация',
      table: { category: 'Props' }
    },
    info: { control: 'text', description: 'Дополнительная подсказка под полем', table: { category: 'Props' } },
    required: {
      control: 'boolean',
      description: 'Поле обязательное: невалидно, пока значение не выбрано',
      table: { category: 'Props' }
    },
    fluid: {
      control: 'boolean',
      description: 'Растягивает поле на всю ширину контейнера',
      table: { category: 'Props' }
    },
    inputId: {
      control: 'text',
      description: 'id нативного input — для связки с внешним <label>',
      table: { category: 'Props' }
    },
    name: { control: 'text', description: 'Имя поля в HTML-форме', table: { category: 'Props' } },
    autocomplete: {
      control: 'text',
      description: 'Значение атрибута autocomplete нативного input',
      table: { category: 'Props' }
    },
    ariaLabel: {
      control: 'text',
      description: 'Текст для скринридеров, если нет видимой подписи',
      table: { category: 'Props' }
    },
    ariaLabelledBy: {
      control: 'text',
      description: 'id элемента, текст которого подписывает поле',
      table: { category: 'Props' }
    },
    autofocus: {
      control: 'boolean',
      description: 'Ставит фокус на поле после первого рендера',
      table: { category: 'Props' }
    },
    tabindex: {
      control: 'number',
      description: 'Порядок фокуса при навигации клавиатурой',
      table: { category: 'Props' }
    },
    value: { control: 'date', description: 'Текущее значение поля', table: { category: 'Props' } },
    onMonthChange: { control: false, table: { category: 'Events' } },
    onYearChange: { control: false, table: { category: 'Events' } },
    onClear: { control: false, table: { category: 'Events' } },
    onInput: { control: false, table: { category: 'Events' } },
    onFocus: { control: false, table: { category: 'Events' } },
    onBlur: { control: false, table: { category: 'Events' } },
    onShow: { control: false, table: { category: 'Events' } },
    onHide: { control: false, table: { category: 'Events' } },
    onTodayClick: { control: false, table: { category: 'Events' } },
    onClearClick: { control: false, table: { category: 'Events' } }
  },
  args: {
    ...DATE_PICKER_DEFAULTS,
    hourFormat: 24,
    size: 'base',
    selectionMode: 'single',
    showIcon: true,
    clearable: false,
    showButtonBar: false,
    showTime: false,
    inline: false,
    invalid: false,
    disabled: false,
    readonly: false,
    placeholder: 'Calendar',
    dateFormat: 'dd.mm.yy',
    label: 'Label',
    caption: 'Caption',
    info: 'Info',
    required: false,
    floatLabel: false,
    fluid: false,
    onSelect: fn(),
    onMonthChange: fn(),
    onYearChange: fn(),
    onClear: fn(),
    onInput: fn(),
    onFocus: fn(),
    onBlur: fn(),
    onShow: fn(),
    onHide: fn(),
    onTodayClick: fn(),
    onClearClick: fn()
  }
};
export default meta;

export {
  Default,
  Error,
  Disabled,
  Readonly,
  FloatLabel,
  Range,
  Clearable,
  Fluid,
  Inline,
  Time,
  TimeOnly,
  ButtonBar,
  Locale
};
