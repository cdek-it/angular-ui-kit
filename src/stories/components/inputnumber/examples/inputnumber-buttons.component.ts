import { StoryObj } from '@storybook/angular';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from '../inputnumber-story';

export const Buttons: StoryObj<InputNumberArgs> = {
  name: 'Buttons',
  render: (args) => renderInputNumber(args),
  args: {
    showButtons: true,
    buttonLayout: 'horizontal'
  },
  parameters: {
    docs: {
      description: {
        story:
          'Числовое поле с кнопками увеличения/уменьшения в горизонтальной раскладке. Кастомные SVG-иконки +/− используются по умолчанию.'
      },
      source: inputNumberSource
    }
  }
};
