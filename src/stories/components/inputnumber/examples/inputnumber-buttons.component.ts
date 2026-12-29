import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Buttons: StoryObj<InputNumberArgs> = {
  name: 'Buttons',
  args: { showButtons: true },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Числовое поле с кнопками увеличения/уменьшения в горизонтальной раскладке. Кастомные SVG-иконки +/− используются по умолчанию.'
      },
      source: inputNumberSource('app-inputnumber-buttons', 'InputNumberButtonsComponent')
    }
  }
};
