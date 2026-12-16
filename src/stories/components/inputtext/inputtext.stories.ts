import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExtraInputTextComponent } from '../../../lib/components/inputtext/inputtext.component';
import {
  InputTextReactiveFormsComponent,
  ReactiveForms as ReactiveFormsStory
} from './examples/inputtext-reactive-forms.component';
import { InputTextLabelsComponent, Labels, LabelLeft } from './examples/inputtext-labels.component';
import { InputTextTypesComponent, TypePassword } from './examples/inputtext-types.component';

type InputTextArgs = ExtraInputTextComponent & { disabled: boolean; invalid: boolean; value: string };

const meta: Meta<InputTextArgs> = {
  title: 'Components/Form/InputText',
  component: ExtraInputTextComponent,
  tags: ['autodocs', 'inputtext'],
  decorators: [
    moduleMetadata({
      imports: [
        ExtraInputTextComponent,
        ReactiveFormsModule,
        InputTextReactiveFormsComponent,
        InputTextLabelsComponent,
        InputTextTypesComponent
      ]
    })
  ],
  parameters: {
    docs: {
      source: {
        language: 'html',
        transform: (_code: string, context: { args: Partial<Omit<InputTextArgs, 'onClear'>> }) =>
          renderInputText(context.args).template
      },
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
type Story = StoryObj<InputTextArgs>;

// ── Один рендер компонента ───────────────────────────────────────────────────
// Каждая сторис — пресет варианта Figma (comp-json/FORM/InputText/STORIES.md): в args задана
// только её ось, остальное равно варианту Figma по умолчанию и меняется в Controls.
const renderInputText = (args: Partial<Omit<InputTextArgs, 'onClear'>>) => {
  const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const parts: string[] = [];

  if (args.placeholder) parts.push(`placeholder="${escape(args.placeholder)}"`);
  if (args.label) parts.push(`label="${escape(args.label)}"`);
  if (args.labelPosition && args.labelPosition !== 'top') parts.push(`labelPosition="${escape(args.labelPosition)}"`);
  if (args.floatLabel) parts.push(`[floatLabel]="true"`);
  if (args.requiredMark) parts.push(`[requiredMark]="true"`);
  if (args.clearable) parts.push(`[clearable]="true"`);
  if (args.readonly) parts.push(`[readonly]="true"`);
  if (args.caption) parts.push(`caption="${escape(args.caption)}"`);
  if (args.captionSeverity && args.captionSeverity !== 'base')
    parts.push(`captionSeverity="${escape(args.captionSeverity)}"`);
  if (args.info) parts.push(`info="${escape(args.info)}"`);
  if (args.size && args.size !== 'base') parts.push(`size="${escape(args.size)}"`);
  if (args.fluid) parts.push(`[fluid]="true"`);
  if (args.type && args.type !== 'text') parts.push(`type="${escape(args.type)}"`);
  if (args.required) parts.push(`[required]="true"`);
  if (args.name) parts.push(`name="${escape(args.name)}"`);
  if (args.autocomplete) parts.push(`autocomplete="${escape(args.autocomplete)}"`);
  if (args.maxLength != null) parts.push(`[maxLength]="${args.maxLength}"`);
  if (args.ariaLabel) parts.push(`ariaLabel="${escape(args.ariaLabel)}"`);
  if (args.ariaLabelledBy) parts.push(`ariaLabelledBy="${escape(args.ariaLabelledBy)}"`);
  if (args.autofocus) parts.push(`[autofocus]="true"`);
  if (args.tabindex != null) parts.push(`[tabindex]="${args.tabindex}"`);

  const validators = args.invalid ? [Validators.required] : [];
  const control = new FormControl(
    { value: args.invalid ? '' : (args.value ?? ''), disabled: !!args.disabled },
    validators
  );
  if (args.invalid) control.markAsTouched();

  const template = `<extra-input-text [formControl]="control"\n  ${parts.join('\n  ')}\n></extra-input-text>`;

  // В props уходит только control: Storybook присваивает «не-@Input» пропсы прямо на инстанс,
  // а invalid у компонента — геттер из NgControl, и присваивание роняет сторис с TypeError.
  return { props: { control }, template };
};

export const Default: Story = {
  name: 'Default',
  render: (args) => renderInputText(args),
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивное поле со всеми свойствами спецификации. Используйте Controls для изменения пропсов; disabled и invalid управляются через FormControl.'
      }
    }
  }
};

export const Properties: Story = {
  name: 'Properties',
  args: { type: 'password', size: 'large' },
  render: (args) => renderInputText(args)
};

export const Error: Story = {
  name: 'Error',
  args: { invalid: true },
  render: (args) => renderInputText(args)
};

export const Disabled: Story = {
  name: 'Disabled',
  args: { disabled: true },
  render: (args) => renderInputText(args)
};

export const Readonly: Story = {
  name: 'Readonly',
  args: { readonly: true },
  render: (args) => renderInputText(args)
};

export const FloatLabel: Story = {
  name: 'FloatLabel',
  args: { floatLabel: true, label: 'FloatLabel' },
  render: (args) => renderInputText(args)
};

export const Clearable: Story = {
  name: 'Clearable',
  args: { clearable: true, value: 'InputText' },
  render: (args) => renderInputText(args),
  parameters: {
    docs: {
      description: {
        story:
          'Поле с иконкой очистки (clearable). Иконка × доступна с клавиатуры (Enter / Space) и появляется только при наличии значения.'
      }
    }
  }
};

export const Fluid: Story = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => renderInputText(args),
  parameters: {
    docs: {
      description: {
        story:
          'Растягивание на всю ширину контейнера (fluid). При `[fluid]="true"` поле занимает 100% ширины родителя вместо собственной ширины по умолчанию. Контейнер в примере — 600px и обведён пунктиром, чтобы было видно, что поле тянется ровно по его границам.'
      }
    }
  }
};

export const ReactiveForms: Story = {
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

// ── Примеры: по одному виду на story ────────────────────────────────────────
export { Labels, LabelLeft, TypePassword };
