import { Meta, moduleMetadata } from '@storybook/angular';
import { ExtraAutoCompleteComponent } from '../../../lib/components/autocomplete/autocomplete.component';
import { AutoCompleteArgs } from './examples/autocomplete-source';
import { AutoCompleteDefaultComponent, Default } from './examples/autocomplete-default.component';
import { Error } from './examples/autocomplete-error.component';
import { Disabled } from './examples/autocomplete-disabled.component';
import { Dropdown } from './examples/autocomplete-dropdown.component';
import { Multiple } from './examples/autocomplete-multiple.component';
import { Grouped } from './examples/autocomplete-grouped.component';
import { Fluid } from './examples/autocomplete-fluid.component';
import { AutoCompleteLabelsComponent, Labels, LabelLeft, FloatLabel } from './examples/autocomplete-labels.component';
import { AutoCompleteClearableComponent, Clearable } from './examples/autocomplete-clearable.component';
import { AutoCompleteObjectsComponent, Objects } from './examples/autocomplete-objects.component';

const meta: Meta<AutoCompleteArgs> = {
  title: 'Components/Form/AutoComplete',
  component: ExtraAutoCompleteComponent,
  tags: ['autodocs', 'autocomplete'],
  decorators: [
    moduleMetadata({
      imports: [
        AutoCompleteDefaultComponent,
        AutoCompleteLabelsComponent,
        AutoCompleteClearableComponent,
        AutoCompleteObjectsComponent
      ]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-autocomplete' },
    docs: {
      description: {
        component: `Поле ввода с автодополнением, поддерживающее одиночный и множественный выбор, объекты, кнопку выпадающего списка, группировку и фильтрацию. Поддерживает встроенные label/caption/info.

\`\`\`typescript
import { ExtraAutoCompleteComponent } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    }
  },
  argTypes: {
    // ── Свойства ─────────────────────────────────────────────
    label: {
      control: 'text',
      description: 'Текст названия поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    labelPosition: {
      control: 'select',
      options: ['top', 'left'],
      if: { arg: 'floatLabel', truthy: false },
      description: 'Положение лейбла',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'top'" },
        type: { summary: "'top' | 'left'" }
      }
    },
    floatLabel: {
      control: 'boolean',
      description: 'Плавающий лейбл внутри поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    multiple: {
      control: 'boolean',
      description: 'Режим множественного выбора (chips)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    showCheckbox: {
      control: 'boolean',
      description: 'Отображать чекбокс у каждой опции в списке',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    chipClearable: {
      control: 'boolean',
      description: 'Отображение иконки удаления chip (при multiple)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' }
      }
    },
    dropdown: {
      control: 'boolean',
      if: { arg: 'multiple', truthy: false },
      description: 'Показывать кнопку выпадающего списка',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    clearable: {
      control: 'boolean',
      if: { arg: 'readonly', truthy: false },
      description: 'Показывать иконку очистки поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    forceSelection: {
      control: 'boolean',
      description: 'Ограничить ввод только значениями из списка',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    caption: {
      control: 'text',
      description: 'Текст пояснения под полем',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    captionSeverity: {
      control: 'select',
      options: ['base', 'success', 'warning', 'danger', 'info'],
      description: 'Вариант подписи (цвет и иконка), Figma `_<Caption>` variant',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'base'" },
        type: { summary: "'base' | 'success' | 'warning' | 'danger' | 'info'" }
      }
    },
    info: {
      control: 'text',
      description: 'Текст с доп. информацией (показывается в тултипе иконки ti-info-circle)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    placeholder: {
      control: 'text',
      description: 'Текст-подсказка при пустом поле',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
      }
    },
    size: {
      control: 'select',
      options: ['small', 'base', 'large', 'xlarge'],
      description: 'Размер поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'base'" },
        type: { summary: "'small' | 'base' | 'large' | 'xlarge'" }
      }
    },
    readonly: {
      control: 'boolean',
      description: 'Только для чтения',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    fluid: {
      control: 'boolean',
      description: 'Растягивает поле на всю ширину контейнера',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    required: {
      control: 'boolean',
      description: 'Поле обязательно для заполнения (NG_VALIDATORS)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    group: {
      control: 'boolean',
      description: 'Группировка подсказок (suggestions с группами)',
      table: {
        category: 'Данные',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    suggestions: {
      control: 'object',
      description: 'Массив подсказок или групп (заполняется обработчиком completeMethod)',
      table: { category: 'Данные', type: { summary: 'any[]' } }
    },
    optionLabel: {
      control: 'text',
      description: 'Поле опции с текстом',
      table: { category: 'Данные', type: { summary: 'string' } }
    },
    optionValue: {
      control: 'text',
      description: 'Поле опции со значением',
      table: { category: 'Данные', type: { summary: 'string' } }
    },
    optionDisabled: {
      control: 'text',
      description: 'Поле опции с признаком disabled',
      table: { category: 'Данные', type: { summary: 'string' } }
    },
    optionGroupLabel: {
      control: 'text',
      description: 'Поле группы с заголовком',
      table: { category: 'Данные', type: { summary: 'string' } }
    },
    optionGroupChildren: {
      control: 'text',
      description: 'Поле группы со списком опций',
      table: {
        category: 'Данные',
        defaultValue: { summary: "'items'" },
        type: { summary: 'string' }
      }
    },
    dropdownMode: {
      control: 'select',
      if: { arg: 'multiple', truthy: false },
      options: ['blank', 'current'],
      description: 'Режим кнопки dropdown: подсказки с нуля или от текущего значения',
      table: {
        category: 'Данные',
        defaultValue: { summary: "'blank'" },
        type: { summary: "'blank' | 'current'" }
      }
    },
    completeOnFocus: {
      control: 'boolean',
      description: 'Показывать подсказки при фокусе',
      table: {
        category: 'Данные',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    minLength: {
      control: { type: 'number', step: 1 },
      description: 'Минимальная длина запроса для подсказок',
      table: {
        category: 'Данные',
        defaultValue: { summary: '1' },
        type: { summary: 'number' }
      }
    },
    delay: {
      control: { type: 'number', step: 50 },
      description: 'Задержка перед вызовом completeMethod, мс',
      table: {
        category: 'Данные',
        defaultValue: { summary: '300' },
        type: { summary: 'number' }
      }
    },
    scrollHeight: {
      control: 'text',
      description: 'Высота прокрутки списка подсказок',
      table: {
        category: 'Данные',
        defaultValue: { summary: "'200px'" },
        type: { summary: 'string' }
      }
    },
    emptyMessage: {
      control: 'text',
      description: 'Текст при пустом списке подсказок',
      table: { category: 'Данные', type: { summary: 'string' } }
    },
    unique: {
      control: 'boolean',
      description: 'Запрет повторного выбора значения (multiple)',
      table: {
        category: 'Данные',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    dataKey: {
      control: 'text',
      description: 'Ключ сравнения объектов-значений',
      table: { category: 'Данные', type: { summary: 'string' } }
    },
    // ── Дополнительно ──────────────────────────────────────────
    ariaLabel: {
      control: 'text',
      description: 'Метка для программ экранного доступа',
      table: { category: 'Дополнительно', type: { summary: 'string' } }
    },
    ariaLabelledBy: {
      control: 'text',
      description: 'ID внешнего элемента-метки',
      table: { category: 'Дополнительно', type: { summary: 'string' } }
    },
    autofocus: {
      control: 'boolean',
      description: 'Автофокус при монтировании поля',
      table: {
        category: 'Дополнительно',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    tabindex: {
      control: { type: 'number', step: 1 },
      description: 'Порядок перехода по Tab',
      table: { category: 'Дополнительно', type: { summary: 'number' } }
    },
    name: {
      control: 'text',
      description: 'Атрибут name нативного input',
      table: { category: 'Дополнительно', type: { summary: 'string' } }
    },
    autocomplete: {
      control: 'text',
      description: 'Атрибут autocomplete нативного input',
      table: { category: 'Дополнительно', type: { summary: 'string' } }
    },
    chipIcon: {
      control: 'text',
      description: 'Класс иконки удаления chip',
      table: { category: 'Дополнительно', type: { summary: 'string' } }
    },
    // ── Внутренние (не контролируются) ─────────────────────────
    computedInputStyleClass: { table: { disable: true } },
    invalid: { control: 'boolean', description: 'Невалидное состояние — вычисляется из NgControl (Validators)' },
    disabled: { control: 'boolean', description: 'Отключает взаимодействие — управляется через FormControl' },
    modelValue: { table: { disable: true } },
    // ── События ────────────────────────────────────────────────
    completeMethod: {
      control: false,
      description: 'Срабатывает при вводе — обработчик должен заполнить suggestions',
      table: { category: 'События', type: { summary: 'EventEmitter<ExtraAutoCompleteCompleteEvent>' } }
    },
    onSelect: {
      control: false,
      description: 'Срабатывает при выборе варианта',
      table: { category: 'События', type: { summary: 'EventEmitter<ExtraAutoCompleteSelectEvent>' } }
    },
    onUnselect: {
      control: false,
      description: 'Срабатывает при снятии выбора (multiple)',
      table: { category: 'События', type: { summary: 'EventEmitter<ExtraAutoCompleteUnselectEvent>' } }
    },
    onDropdownClick: {
      control: false,
      description: 'Срабатывает при клике по кнопке dropdown',
      table: { category: 'События', type: { summary: 'EventEmitter<ExtraAutoCompleteDropdownClickEvent>' } }
    },
    onShow: {
      control: false,
      description: 'Срабатывает при открытии оверлея с подсказками',
      table: { category: 'События', type: { summary: 'EventEmitter<Event>' } }
    },
    onHide: {
      control: false,
      description: 'Срабатывает при закрытии оверлея',
      table: { category: 'События', type: { summary: 'EventEmitter<Event>' } }
    },
    onFocus: {
      control: false,
      description: 'Срабатывает при получении фокуса',
      table: { category: 'События', type: { summary: 'EventEmitter<Event>' } }
    },
    onBlur: {
      control: false,
      description: 'Срабатывает при потере фокуса',
      table: { category: 'События', type: { summary: 'EventEmitter<Event>' } }
    },
    onClear: {
      control: false,
      description: 'Срабатывает при очистке значения (иконка clearable)',
      table: { category: 'События', type: { summary: 'EventEmitter<void>' } }
    }
  },
  args: {
    label: 'Label',
    labelPosition: 'top',
    floatLabel: false,
    multiple: false,
    showCheckbox: false,
    chipClearable: true,
    dropdown: false,
    clearable: false,
    forceSelection: false,
    caption: 'Caption',
    captionSeverity: 'base',
    info: 'Info',
    placeholder: 'Placeholder',
    size: 'base',
    readonly: false,
    fluid: false,
    required: false,
    group: false,
    suggestions: [],
    optionLabel: undefined,
    optionValue: undefined,
    optionDisabled: undefined,
    optionGroupLabel: 'label',
    optionGroupChildren: 'items',
    dropdownMode: 'blank',
    completeOnFocus: false,
    minLength: 1,
    delay: 300,
    scrollHeight: '200px',
    emptyMessage: undefined,
    unique: false,
    dataKey: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    autofocus: false,
    tabindex: undefined,
    name: undefined,
    autocomplete: undefined,
    chipIcon: undefined,
    disabled: false,
    invalid: false
  }
};

export default meta;

export {
  Default,
  Error,
  Disabled,
  Dropdown,
  Multiple,
  Grouped,
  Fluid,
  Labels,
  LabelLeft,
  FloatLabel,
  Clearable,
  Objects
};
