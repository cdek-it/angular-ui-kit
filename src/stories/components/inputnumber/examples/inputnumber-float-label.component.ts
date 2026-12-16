import { StoryObj } from '@storybook/angular';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from '../inputnumber-story';

export const FloatLabelStory: StoryObj<InputNumberArgs> = {
  name: 'FloatLabel',
  render: (args) => renderInputNumber(args, 42),
  args: {
    floatLabel: true,
    required: true,
    label: 'Количество'
  },
  parameters: {
    docs: {
      description: {
        story:
          'Плавающая метка внутри поля через `[floatLabel]="true"` — обёртка сама рисует `p-floatlabel` и лейбл, ничего дополнительно оборачивать не нужно. Несовместимо с `showButtons` (кнопки будут скрыты).'
      },
      source: inputNumberSource
    }
  }
};
