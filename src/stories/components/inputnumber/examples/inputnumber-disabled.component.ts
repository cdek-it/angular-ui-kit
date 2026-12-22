import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Disabled: StoryObj<InputNumberArgs> = {
  name: 'Disabled',
  args: { disabled: true },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Отключённое состояние — поле и кнопки недоступны для взаимодействия.'
      },
      source: inputNumberSource('app-inputnumber-disabled', 'InputNumberDisabledComponent')
    }
  }
};
