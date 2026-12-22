import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Clearable: StoryObj<InputNumberArgs> = {
  name: 'Clearable',
  args: { clearable: true, value: 42 },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Поле с иконкой очистки (clearable) — соответствует PrimeNG `showClear`. Иконка появляется только при наличии значения.'
      },
      source: inputNumberSource('app-inputnumber-clearable', 'InputNumberClearableComponent')
    }
  }
};
