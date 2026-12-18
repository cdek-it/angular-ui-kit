import { StoryObj } from '@storybook/angular';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from '../inputnumber-story';

export const Disabled: StoryObj<InputNumberArgs> = {
  name: 'Disabled',
  render: (args) => renderInputNumber(args, 42),
  args: {
    showButtons: true,
    buttonLayout: 'horizontal',
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Отключённое состояние — поле и кнопки недоступны для взаимодействия.'
      },
      source: inputNumberSource
    }
  }
};
