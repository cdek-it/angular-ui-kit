import { Meta, moduleMetadata } from '@storybook/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { fn } from 'storybook/test';
import { ExtraToggleSwitchComponent } from '../../../lib/components/toggleswitch/toggleswitch.component';
import { Default, ToggleSwitchDefaultComponent } from './examples/toggleswitch-default.component';
import { Checked } from './examples/toggleswitch-checked.component';
import { Danger } from './examples/toggleswitch-danger.component';
import { Disabled } from './examples/toggleswitch-disabled.component';
import { LabelLeft } from './examples/toggleswitch-label-left.component';
import { Loading } from './examples/toggleswitch-loading.component';
import { Bare, ToggleSwitchBareComponent } from './examples/toggleswitch-bare.component';
import { Positions, ToggleSwitchPositionsComponent } from './examples/toggleswitch-positions.component';
import { States, ToggleSwitchStatesComponent } from './examples/toggleswitch-states.component';
import { ToggleSwitchArgs } from './examples/toggleswitch-source';

const meta: Meta<ToggleSwitchArgs> = {
  title: 'Components/Form/ToggleSwitch',
  component: ExtraToggleSwitchComponent,
  tags: ['autodocs', 'toggleswitch'],
  decorators: [
    moduleMetadata({
      imports: [
        ExtraToggleSwitchComponent,
        ReactiveFormsModule,
        ToggleSwitchDefaultComponent,
        ToggleSwitchBareComponent,
        ToggleSwitchPositionsComponent,
        ToggleSwitchStatesComponent
      ]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-toggleswitch' },
    docs: {
      description: {
        component: `Переключатель-свитч для мгновенного включения/выключения одной бинарной настройки.


\`\`\`typescript
import { ExtraToggleSwitchComponent } from '@cdek-it/angular-ui-kit/components/toggleswitch';
\`\`\`

Значение подключается через \`[(ngModel)]\` или \`[formControl]\` (ControlValueAccessor). Состояния disabled и invalid управляются через FormControl.`
      }
    }
  },
  argTypes: {
    label: { control: 'text', description: 'Текст названия рядом с переключателем' },
    labelPosition: {
      control: 'select',
      options: ['right', 'left'],
      description: 'Положение лейбла'
    },
    caption: { control: 'text', description: 'Текст пояснения под лейблом' },
    ariaLabel: { control: 'text', description: 'Доступное имя; обязателен, когда свитч используется без label' },
    ariaLabelledBy: { control: 'text' },
    autofocus: { control: 'boolean' },
    tabindex: { control: 'number' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    loading: {
      control: 'boolean',
      description: 'Состояние загрузки: переключение заблокировано, рядом с ручкой индикатор'
    },
    disabled: { control: 'boolean', description: 'Отключённое состояние — управляется через FormControl' },
    invalid: { control: 'boolean', description: 'Невалидное состояние — вычисляется из NgControl (Validators)' },
    value: { control: 'boolean' },
    onChange: { control: false, description: 'Событие изменения состояния' },
    onFocus: { control: false, description: 'Событие фокуса' },
    onBlur: { control: false, description: 'Событие потери фокуса' }
  },
  args: {
    label: 'Label',
    labelPosition: 'right',
    caption: 'Caption',
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    autofocus: false,
    tabindex: undefined,
    readonly: false,
    required: false,
    loading: false,
    disabled: false,
    invalid: false,
    value: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn()
  }
};
export default meta;

export { Default, Checked, Danger, Disabled, LabelLeft, Loading, Bare, Positions, States };
