import { Meta, moduleMetadata } from '@storybook/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { fn } from 'storybook/test';
import {
  ExtraInputMaskComponent,
  ExtraInputMaskLabelPosition,
  ExtraInputMaskSize
} from '../../../lib/components/inputmask/inputmask.component';
import { InputMaskArgs } from './examples/inputmask-source';
import { Default, InputMaskDefaultComponent } from './examples/inputmask-default.component';
import { Danger } from './examples/inputmask-danger.component';
import { Disabled } from './examples/inputmask-disabled.component';
import { Readonly } from './examples/inputmask-readonly.component';
import { FloatLabel } from './examples/inputmask-float-label.component';
import { Clearable } from './examples/inputmask-clearable.component';
import { Fluid } from './examples/inputmask-fluid.component';
import { Labels, InputMaskLabelsComponent } from './examples/inputmask-labels.component';
import { ReactiveForms, InputMaskReactiveFormsComponent } from './examples/inputmask-reactive-forms.component';
import { Sizes, InputMaskSizesComponent } from './examples/inputmask-sizes.component';
import { States, InputMaskStatesComponent } from './examples/inputmask-states.component';

const meta: Meta<InputMaskArgs> = {
  title: 'Components/Form/InputMask',
  component: ExtraInputMaskComponent,
  tags: ['autodocs', 'inputmask'],
  decorators: [
    moduleMetadata({
      imports: [
        ExtraInputMaskComponent,
        ReactiveFormsModule,
        InputMaskDefaultComponent,
        InputMaskLabelsComponent,
        InputMaskReactiveFormsComponent,
        InputMaskSizesComponent,
        InputMaskStatesComponent
      ]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-inputtext' },
    docs: {
      description: {
        component: `Поле ввода по маске. Используется для данных в фиксированном формате: дата, телефон, серийный номер и т.д.


\`\`\`typescript
import { ExtraInputMaskComponent } from '@cdek-it/angular-ui-kit';
\`\`\`

Значение подключается через \`[(ngModel)]\` или \`[formControl]\` (ControlValueAccessor). Состояния disabled и invalid управляются через FormControl.`
      }
    }
  },
  argTypes: {
    mask: { control: 'text', description: 'Маска ввода (9 — цифра, a — буква, * — цифра или буква)' },
    slotChar: { control: 'text', description: 'Символ-заполнитель маски' },
    autoClear: { control: 'boolean', description: 'Очищать поле при неполном вводе (на blur)' },
    unmask: { control: 'boolean', description: 'Возвращать значение без маски (raw), а не отформатированное' },
    characterPattern: { control: 'text', description: 'Регулярное выражение для символов типа a в маске' },
    keepBuffer: { control: 'boolean', description: 'Сохранять введённые символы при очистке маски' },
    placeholder: { control: 'text', description: 'Текст подсказки внутри поля' },
    label: { control: 'text', description: 'Текст названия поля' },
    labelPosition: {
      control: 'select',
      options: ['top', 'left'] satisfies ExtraInputMaskLabelPosition[],
      if: { arg: 'floatLabel', truthy: false },
      description: 'Положение лейбла'
    },
    floatLabel: { control: 'boolean', description: 'Плавающий лейбл внутри поля' },
    caption: { control: 'text', description: 'Текст пояснения под полем' },
    captionSeverity: { control: 'select', options: ['base', 'info', 'success', 'warning', 'danger'] },
    info: { control: 'text', description: 'Текст с доп. информацией (показывается в тултипе иконки ti-info-circle)' },
    size: {
      control: 'select',
      options: ['small', 'base', 'large', 'xlarge'] satisfies ExtraInputMaskSize[],
      description: 'Размер поля'
    },
    clearable: {
      control: 'boolean',
      description: 'Отображение иконки для очистки поля',
      if: { arg: 'readonly', truthy: false }
    },
    fluid: { control: 'boolean', description: 'Растягивает поле на всю ширину контейнера' },
    readonly: { control: 'boolean', description: 'Только для чтения' },
    autocomplete: { control: 'text', description: 'Значение атрибута autocomplete для input' },
    required: { control: 'boolean' },
    name: { control: 'text' },
    ariaLabel: { control: 'text' },
    ariaLabelledBy: { control: 'text' },
    autofocus: { control: 'boolean' },
    tabindex: { control: 'number' },
    disabled: { control: 'boolean', description: 'Отключённое состояние — управляется через FormControl' },
    invalid: { control: 'boolean', description: 'Невалидное состояние — вычисляется из NgControl (Validators)' },
    value: { control: 'text' },
    onComplete: { control: false, description: 'Срабатывает при полном заполнении маски' },
    onInput: { control: false, description: 'Срабатывает при вводе значения' },
    onClear: { control: false, description: 'Срабатывает при очистке поля иконкой × (только при clearable)' },
    onFocus: { control: false, description: 'Срабатывает при фокусе' },
    onBlur: { control: false, description: 'Срабатывает при потере фокуса' }
  },
  args: {
    mask: '999-999-99-99',
    slotChar: '_',
    autoClear: true,
    unmask: false,
    characterPattern: '[A-Za-z]',
    keepBuffer: false,
    placeholder: '999-999-99-99',
    label: 'Телефон',
    labelPosition: 'top',
    floatLabel: false,
    caption: '',
    captionSeverity: 'base',
    info: '',
    size: 'base',
    clearable: false,
    fluid: false,
    readonly: false,
    autocomplete: 'off',
    required: false,
    name: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    autofocus: false,
    tabindex: undefined,
    disabled: false,
    invalid: false,
    value: '111-111-11-11',
    onComplete: fn(),
    onInput: fn(),
    onClear: fn(),
    onFocus: fn(),
    onBlur: fn()
  }
};
export default meta;

export { Default, Danger, Disabled, Readonly, FloatLabel, Clearable, Fluid, Labels, ReactiveForms, Sizes, States };
