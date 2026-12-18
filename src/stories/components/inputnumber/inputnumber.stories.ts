import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ReactiveFormsModule } from '@angular/forms';
import { ExtraInputNumberComponent } from '../../../lib/components/inputnumber/inputnumber.component';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from './inputnumber-story';
import { FloatLabelStory } from './examples/inputnumber-float-label.component';
import { LabelLeft } from './examples/inputnumber-labels.component';
import { Clearable } from './examples/inputnumber-clearable.component';
import { Currency } from './examples/inputnumber-currency.component';
import { Buttons } from './examples/inputnumber-buttons.component';
import { Disabled } from './examples/inputnumber-disabled.component';

const meta: Meta<InputNumberArgs> = {
  title: 'Components/Form/InputNumber',
  component: ExtraInputNumberComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [ExtraInputNumberComponent, ReactiveFormsModule]
    }),
    // Figma-фрейм поля — 240 px; fluid-сторис растягивается сама.
    (story: any, context: any) => {
      const rendered = story(context);
      if (context?.args?.fluid) return rendered;
      return { ...rendered, template: `<div style="width: 240px">${rendered.template}</div>` };
    }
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
    value: {
      control: 'number',
      description: 'Начальное значение поля',
      table: {
        category: 'Свойства',
        type: { summary: 'number' }
      }
    },
    captionSeverity: {
      control: 'select',
      options: ['base', 'success', 'warning', 'danger', 'info'],
      description: 'Статус пояснения и иконки под полем',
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
    showButtons: {
      control: 'boolean',
      description: 'Отображает кнопки увеличения/уменьшения; недоступно при `floatLabel: true`',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    buttonLayout: {
      control: 'select',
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
    incrementButtonIcon: {
      control: 'text',
      description: 'CSS-класс иконки увеличения; по умолчанию рисуется SVG «+»',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
      }
    },
    decrementButtonIcon: {
      control: 'text',
      description: 'CSS-класс иконки уменьшения; по умолчанию рисуется SVG «−»',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' }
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
    inputSizeClass: { table: { disable: true } },
    sizeClass: { table: { disable: true } },
    inputId: { table: { disable: true } },

    // ── События ────────────────────────────────────────────────
    onInput: {
      control: false,
      action: 'onInput',
      description: 'Срабатывает при вводе значения',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<ExtraInputNumberInputEvent>' }
      }
    },
    onClear: {
      control: false,
      action: 'onClear',
      description: 'Срабатывает при очистке значения (иконка `clearable`)',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<void>' }
      }
    }
  },
  args: {
    placeholder: 'Введите число...',
    label: '',
    labelPosition: 'top',
    floatLabel: false,
    clearable: false,
    caption: '',
    captionSeverity: 'base',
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
    useGrouping: true,
    required: false,
    name: undefined,
    autocomplete: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    autofocus: false,
    tabindex: undefined,
    incrementButtonIcon: undefined,
    decrementButtonIcon: undefined,
    onInput: fn(),
    onClear: fn()
  }
};

export default meta;
type Story = StoryObj<InputNumberArgs>;

// ── Default ──────────────────────────────────────────────────────────────────
export const Default: Story = {
  name: 'Default',
  render: (args) => renderInputNumber(args),
  args: {
    label: 'Число'
  },
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
      },
      source: inputNumberSource
    }
  }
};

// ── Состояния ────────────────────────────────────────────────────────────────
export const Error: Story = {
  name: 'Error',
  render: (args) => renderInputNumber(args),
  args: { invalid: true },
  parameters: {
    docs: { source: inputNumberSource }
  }
};

export const Readonly: Story = {
  name: 'Readonly',
  render: (args) => renderInputNumber(args, 42),
  args: { readonly: true },
  parameters: {
    docs: { source: inputNumberSource }
  }
};

export const WithoutLabel: Story = {
  name: 'WithoutLabel',
  render: (args) => renderInputNumber(args, 42),
  args: { label: '', caption: '', info: '' },
  parameters: {
    docs: { source: inputNumberSource }
  }
};

export const Fluid: Story = {
  name: 'Fluid',
  render: (args) => renderInputNumber(args),
  args: { fluid: true },
  parameters: {
    docs: { source: inputNumberSource }
  }
};

// ── Re-exports from example components ────────────────────────────────────
export { Currency, Buttons, Disabled, FloatLabelStory as FloatLabel, LabelLeft, Clearable };
