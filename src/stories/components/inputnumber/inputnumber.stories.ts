import { Meta, moduleMetadata } from '@storybook/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { fn } from 'storybook/test';
import { ExtraInputNumberComponent } from '../../../lib/components/inputnumber/inputnumber.component';
import { Default, InputNumberDefaultComponent } from './examples/inputnumber-default.component';
import { Buttons } from './examples/inputnumber-buttons.component';
import { FloatLabel } from './examples/inputnumber-float-label.component';
import { Clearable } from './examples/inputnumber-clearable.component';
import { Currency } from './examples/inputnumber-currency.component';
import { Disabled } from './examples/inputnumber-disabled.component';
import { Error } from './examples/inputnumber-invalid.component';
import { Readonly } from './examples/inputnumber-readonly.component';
import { LabelLeft } from './examples/inputnumber-label-left.component';
import { WithoutLabel } from './examples/inputnumber-without-label.component';
import { Fluid } from './examples/inputnumber-fluid.component';
import { Labels, InputNumberLabelsComponent } from './examples/inputnumber-labels.component';
const INPUTS = [
  'placeholder',
  'label',
  'labelPosition',
  'floatLabel',
  'clearable',
  'caption',
  'captionSeverity',
  'info',
  'size',
  'showButtons',
  'buttonLayout',
  'mode',
  'currency',
  'locale',
  'readonly',
  'fluid',
  'min',
  'max',
  'step',
  'prefix',
  'suffix',
  'minFractionDigits',
  'maxFractionDigits',
  'useGrouping',
  'incrementButtonIcon',
  'decrementButtonIcon',
  'required',
  'name',
  'autocomplete',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex'
] as const;
type NumberArgs = Pick<
  ExtraInputNumberComponent,
  (typeof INPUTS)[number] | 'onInput' | 'onClear' | 'modelValue' | 'inputSizeClass' | 'sizeClass' | 'inputId'
> & { value: number | null; disabled: boolean; invalid: boolean };
const meta: Meta<NumberArgs> = {
  title: 'Components/Form/InputNumber',
  component: ExtraInputNumberComponent,
  tags: ['autodocs', 'inputnumber'],
  decorators: [
    moduleMetadata({
      imports: [ExtraInputNumberComponent, ReactiveFormsModule, InputNumberDefaultComponent, InputNumberLabelsComponent]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-inputnumber' },
    docs: {
      description: {
        component: `Числовое поле ввода с поддержкой форматирования, валюты, кнопок увеличения/уменьшения и встроенных label/caption/info.

\`\`\`typescript
import { ExtraInputNumberComponent } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    }
  },
  argTypes: {
    // ── Свойства ─────────────────────────────────────────────
    placeholder: {
      control: 'text',
      description: 'Подсказка при пустом поле',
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
        defaultValue: { summary: "'top'" },
        type: { summary: "'top' | 'left'" }
      }
    },
    floatLabel: {
      control: 'boolean',
      description: 'Плавающий лейбл внутри поля; несовместим со `showButtons`',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    clearable: {
      control: 'boolean',
      description: 'Отображение иконки для очистки поля',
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
      description: 'Вариант подписи (цвет и иконка)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'base' },
        type: { summary: "'base' | 'success' | 'warning' | 'danger' | 'info'" }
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
    incrementButtonIcon: {
      control: 'text',
      description: 'CSS-класс иконки увеличения (при showButtons)',
      table: { category: 'Кнопки', type: { summary: 'string' } }
    },
    decrementButtonIcon: {
      control: 'text',
      description: 'CSS-класс иконки уменьшения (при showButtons)',
      table: { category: 'Кнопки', type: { summary: 'string' } }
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
    showButtons: {
      control: 'boolean',
      if: { arg: 'floatLabel', truthy: false },
      description: 'Отображает кнопки увеличения/уменьшения; недоступно при `floatLabel: true`',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    buttonLayout: {
      control: 'select',
      if: { arg: 'showButtons', truthy: true },
      options: ['stacked', 'horizontal', 'vertical'],
      description: 'Расположение кнопок',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'stacked'" },
        type: { summary: "'stacked' | 'horizontal' | 'vertical'" }
      }
    },
    mode: {
      control: 'select',
      options: ['decimal', 'currency'],
      description: 'Режим форматирования',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'decimal'" },
        type: { summary: "'decimal' | 'currency'" }
      }
    },
    currency: {
      control: 'text',
      description: 'ISO 4217 код валюты (при `mode="currency"`)',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
      }
    },
    locale: {
      control: 'text',
      description: 'Локаль для форматирования',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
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
    min: {
      control: 'number',
      description: 'Минимальное значение',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'number' }
      }
    },
    max: {
      control: 'number',
      description: 'Максимальное значение',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'number' }
      }
    },
    step: {
      control: 'number',
      description: 'Шаг изменения значения',
      table: {
        category: 'Свойства',
        defaultValue: { summary: '1' },
        type: { summary: 'number' }
      }
    },
    useGrouping: {
      control: 'boolean',
      description: 'Использовать разделитель групп разрядов',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' }
      }
    },
    prefix: {
      control: 'text',
      description: 'Текст перед значением',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
      }
    },
    suffix: {
      control: 'text',
      description: 'Текст после значения',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
      }
    },
    minFractionDigits: {
      control: 'number',
      description: 'Минимальное количество знаков после запятой',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'number' }
      }
    },
    maxFractionDigits: {
      control: 'number',
      description: 'Максимальное количество знаков после запятой',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'number' }
      }
    },
    // ── Состояния (управляются через FormControl) ─────────────
    disabled: {
      control: 'boolean',
      description: 'Отключает взаимодействие — управляется через FormControl',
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
    // Hidden computed props
    modelValue: { table: { disable: true }, description: 'Текущее значение поля (для formControl)' },
    inputSizeClass: { table: { disable: true }, description: 'CSS-класс нативного input — под размер поля' },
    sizeClass: { table: { disable: true }, description: 'CSS-класс корневого элемента — под размер поля' },
    inputId: { table: { disable: true }, description: 'id нативного input — для связки с внешним <label>' },

    // ── События ────────────────────────────────────────────────
    onInput: {
      control: false,
      description: 'Срабатывает при вводе значения',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<ExtraInputNumberInputEvent>' }
      }
    },
    onClear: {
      control: false,
      description: 'Срабатывает при очистке значения (иконка `clearable`)',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<void>' }
      }
    },
    value: { control: 'number', description: 'Значение поля ввода числа' }
  },
  args: {
    ...{
      placeholder: 'Введите число...',
      label: '',
      labelPosition: 'top',
      floatLabel: false,
      clearable: false,
      caption: '',
      captionSeverity: 'base',
      required: false,
      name: undefined,
      autocomplete: undefined,
      incrementButtonIcon: undefined,
      decrementButtonIcon: undefined,
      ariaLabel: undefined,
      ariaLabelledBy: undefined,
      autofocus: false,
      tabindex: undefined,
      info: '',
      size: 'base',
      showButtons: false,
      buttonLayout: 'stacked',
      mode: 'decimal',
      disabled: false,
      invalid: false,
      readonly: false,
      fluid: false,
      step: 1,
      useGrouping: true
    },
    placeholder: 'Placeholder',
    label: 'Label',
    caption: 'Caption',
    info: 'Info',
    size: 'small',
    buttonLayout: 'horizontal',
    value: null,
    onInput: fn(),
    onClear: fn()
  }
};
export default meta;
export {
  Default,
  Buttons,
  FloatLabel,
  Clearable,
  Currency,
  Disabled,
  Error,
  Readonly,
  LabelLeft,
  WithoutLabel,
  Fluid,
  Labels
};
