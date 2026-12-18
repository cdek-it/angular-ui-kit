import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { ExtraInputTextComponent } from '../../../lib/components/inputtext/inputtext.component';
import { InputTextArgs } from './examples/inputtext-source';
import { Default, InputTextDefaultComponent } from './examples/inputtext-default.component';
import { Properties } from './examples/inputtext-properties.component';
import { Error } from './examples/inputtext-error.component';
import { Disabled } from './examples/inputtext-disabled.component';
import { Readonly } from './examples/inputtext-readonly.component';
import { FloatLabel } from './examples/inputtext-float-label.component';
import { Clearable } from './examples/inputtext-clearable.component';
import { Fluid } from './examples/inputtext-fluid.component';
import {
  InputTextReactiveFormsComponent,
  ReactiveForms as ReactiveFormsStory
} from './examples/inputtext-reactive-forms.component';
import { InputTextLabelsComponent, Labels, LabelLeft } from './examples/inputtext-labels.component';

type Story = StoryObj<InputTextArgs>;

const meta: Meta<InputTextArgs> = {
  title: 'Components/Form/InputText',
  component: ExtraInputTextComponent,
  tags: ['autodocs', 'inputtext'],
  decorators: [
    moduleMetadata({
      imports: [InputTextDefaultComponent, InputTextReactiveFormsComponent, InputTextLabelsComponent]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: `Текстовое поле для ввода данных.


\`\`\`typescript
import { ExtraInputTextComponent } from '@cdek-it/angular-ui-kit';
\`\`\`

Значение подключается через \`[(ngModel)]\` или \`[formControl]\` (ControlValueAccessor). Состояния disabled и invalid управляются через FormControl.`
      }
    }
  },
  argTypes: {
    // ── Свойства (docs/components-api/inputtext.md) ───────────────
    placeholder: {
      control: 'text',
      description: 'Текст подсказки внутри поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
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
        defaultValue: { summary: 'top' },
        type: { summary: "'top' | 'left'" }
      }
    },
    floatLabel: {
      control: 'boolean',
      description: 'Плавающий лейбл внутри поля (перекрывает labelPosition)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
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
    clearable: {
      control: 'boolean',
      if: { arg: 'readonly', truthy: false },
      description: 'Отображение иконки для очистки поля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    readonly: {
      control: 'boolean',
      description: 'Только чтение; очистка поля недоступна',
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
      description: 'Вариант подписи под полем: меняет цвет и иконку',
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
    fluid: {
      control: 'boolean',
      description: 'Растягивает поле на всю ширину контейнера',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    type: {
      control: 'select',
      options: ['text', 'password'],
      description: 'Тип поля input',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'text' },
        type: { summary: "'text' | 'password'" }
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
    autofocus: {
      control: 'boolean',
      description: 'Автофокус при монтировании поля',
      table: { category: 'Дополнительно', defaultValue: { summary: 'false' }, type: { summary: 'boolean' } }
    },
    tabindex: {
      control: { type: 'number', step: 1 },
      description: 'Порядок перехода по Tab',
      table: { category: 'Дополнительно', type: { summary: 'number' } }
    },
    // ── Состояния (управляются через FormControl) ────────────────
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
    value: {
      control: 'text',
      description: 'Значение FormControl',
      table: {
        category: 'Состояния',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    // ── События ───────────────────────────────────────────────────
    onClear: {
      control: false,
      description: 'Срабатывает при очистке поля иконкой × (только при clearable)',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<void>' }
      }
    },
    // Hidden computed props
    modelValue: { table: { disable: true } },
    primeSize: { table: { disable: true } },
    sizeClass: { table: { disable: true } },
    inputId: { table: { disable: true } }
  },
  args: {
    placeholder: 'Placeholder',
    label: 'Label',
    labelPosition: 'top',
    floatLabel: false,
    requiredMark: true,
    clearable: false,
    readonly: false,
    caption: 'Caption',
    captionSeverity: 'base',
    info: 'Info',
    size: 'base',
    fluid: false,
    type: 'text',
    required: false,
    name: undefined,
    autocomplete: undefined,
    maxLength: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    autofocus: false,
    tabindex: undefined,
    disabled: false,
    invalid: false,
    value: ''
  }
};

export default meta;

const ReactiveForms: Story = {
  ...(ReactiveFormsStory as Story),
  parameters: {
    ...ReactiveFormsStory.parameters,
    docs: {
      ...(ReactiveFormsStory.parameters?.['docs'] ?? {}),
      description: {
        story:
          'Компонент реализует ControlValueAccessor, поэтому `[formControl]` работает в обе стороны. Ввод с клавиатуры и очистка иконкой × пишут значение в контрол (value, dirty), blur помечает его touched, а `setValue()`, `reset()`, `disable()` / `enable()` со стороны формы обновляют само поле. Состояние invalid берётся из NgControl — красная рамка появляется по Validators, без отдельного пропа.'
      }
    }
  }
};

export { Default, Properties, Error, Disabled, Readonly, FloatLabel, Clearable, Fluid, ReactiveForms, Labels, LabelLeft };
