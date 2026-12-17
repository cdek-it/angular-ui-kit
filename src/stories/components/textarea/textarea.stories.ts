import { Meta, moduleMetadata } from '@storybook/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { ExtraTextareaComponent } from '../../../lib/components/textarea/textarea.component';
import { Default, TextareaDefaultComponent } from './examples/textarea-default.component';
import { Error } from './examples/textarea-invalid.component';
import { Disabled } from './examples/textarea-disabled.component';
import { Readonly } from './examples/textarea-readonly.component';
import { Properties } from './examples/textarea-properties.component';
import { Required } from './examples/textarea-required.component';
import { Clearable } from './examples/textarea-clearable.component';
import { Fluid } from './examples/textarea-fluid.component';
import { FloatLabel } from './examples/textarea-float-label.component';
import { AutoResize } from './examples/textarea-autoresize.component';
import { Labels, TextareaLabelsComponent } from './examples/textarea-labels.component';
import { Sizes, TextareaSizesComponent } from './examples/textarea-sizes.component';

type TextareaArgs = ExtraTextareaComponent & { disabled: boolean; invalid: boolean; value: string };

const meta: Meta<TextareaArgs> = {
  title: 'Components/Form/Textarea',
  component: ExtraTextareaComponent,
  tags: ['autodocs', 'textarea'],
  decorators: [
    moduleMetadata({
      imports: [
        ExtraTextareaComponent,
        ReactiveFormsModule,
        TextareaDefaultComponent,
        TextareaLabelsComponent,
        TextareaSizesComponent
      ]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-textarea' },
    docs: {
      description: {
        component: `Многострочное текстовое поле для ввода данных.

\`\`\`typescript
import { ExtraTextareaComponent } from '@cdek-it/angular-ui-kit';
\`\`\`

Значение подключается через \`[(ngModel)]\` или \`[formControl]\` (ControlValueAccessor). Состояния disabled и invalid управляются через FormControl.`
      }
    }
  },
  argTypes: {
    // ── Свойства (docs/components-api/textarea.md) ─────────────────
    label: {
      control: 'text',
      description: 'Текст названия поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    requiredMark: {
      control: 'boolean',
      description: 'Маркер «*» перед лейблом (только визуальный)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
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
      table: { category: 'Свойства', defaultValue: { summary: 'false' }, type: { summary: 'boolean' } }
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
      description: 'Текст тултипа иконки рядом с лейблом',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    placeholder: {
      control: 'text',
      description: 'Подсказка при пустом поле',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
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
    clearable: {
      control: 'boolean',
      if: { arg: 'readonly', truthy: false },
      description: 'Показывает иконку очистки при наличии значения',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    resizable: {
      control: 'boolean',
      description: 'Разрешает нативный resize-уголок (перетаскиванием)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'true' },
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
    autoResize: {
      control: 'boolean',
      description: 'Автоматически увеличивает высоту по мере ввода',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    rows: {
      control: 'number',
      description: 'Стартовая высота поля в строках',
      table: {
        category: 'Свойства',
        defaultValue: { summary: '3' },
        type: { summary: 'number' }
      }
    },
    cols: {
      control: 'number',
      description: 'Ширина поля в символах',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'number' }
      }
    },
    required: {
      control: 'boolean',
      description: 'Пустое поле делает FormControl невалидным',
      table: { category: 'Свойства', defaultValue: { summary: 'false' }, type: { summary: 'boolean' } }
    },
    name: {
      control: 'text',
      description: 'Имя поля для браузерного автозаполнения',
      table: { category: 'Свойства', type: { summary: 'string' } }
    },
    autocomplete: {
      control: 'text',
      description: 'Значение нативного атрибута autocomplete',
      table: { category: 'Свойства', type: { summary: 'string' } }
    },
    maxLength: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Максимальное количество символов',
      table: { category: 'Свойства', type: { summary: 'number' } }
    },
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
    tabindex: {
      control: { type: 'number', step: 1 },
      description: 'Порядок перехода по Tab',
      table: { category: 'Дополнительно', type: { summary: 'number' } }
    },
    autofocus: {
      control: 'boolean',
      description: 'Автофокус при монтировании компонента',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    // ── Состояния (управляются через FormControl) ───────────────────
    disabled: {
      control: 'boolean',
      description: 'Отключённое состояние — управляется через FormControl',
      table: {
        category: 'Состояния',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    invalid: {
      control: 'boolean',
      description: 'Невалидное состояние — вычисляется из NgControl (Validators)',
      table: {
        category: 'Состояния',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    readonly: {
      control: 'boolean',
      description: 'Только для чтения',
      table: {
        category: 'Состояния',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    value: {
      control: 'text',
      description: 'Значение FormControl',
      table: {
        category: 'Состояния',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    // Hidden computed props
    modelValue: { table: { disable: true } },
    primeSize: { table: { disable: true } },
    sizeClass: { table: { disable: true } },
    inputId: { table: { disable: true } },
    // ── События ──────────────────────────────────────────────────
    onResize: {
      control: false,
      description: 'Событие изменения высоты поля пользователем',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<ExtraTextareaResizeEvent>' }
      }
    },
    onClear: {
      control: false,
      description: 'Событие очистки поля (при clearable)',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<void>' }
      }
    }
  },
  args: {
    label: 'Label',
    labelPosition: 'top',
    floatLabel: false,
    caption: 'Caption',
    captionSeverity: 'base',
    info: 'Info',
    placeholder: 'Placeholder',
    size: 'base',
    clearable: false,
    resizable: true,
    fluid: false,
    autoResize: false,
    rows: 3,
    autofocus: false,
    required: false,
    name: undefined,
    autocomplete: undefined,
    maxLength: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    tabindex: undefined,
    disabled: false,
    invalid: false,
    requiredMark: true,
    readonly: false,
    value: ''
  }
};

export default meta;

export {
  Default,
  Error,
  Disabled,
  Readonly,
  Properties,
  Required,
  Clearable,
  Fluid,
  FloatLabel,
  AutoResize,
  Labels,
  Sizes
};
