import { StoryObj } from '@storybook/angular';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from '../inputnumber-story';

export const Clearable: StoryObj<InputNumberArgs> = {
  name: 'Clearable',
  render: (args) => renderInputNumber(args, 42),
  args: {
    clearable: true,
    label: 'С очисткой',
    placeholder: '0',
    caption: 'Иконка × появляется при наличии значения'
  },
  parameters: {
    docs: {
      description: {
        story:
          'Поле с иконкой очистки (clearable) — соответствует PrimeNG `showClear`. Иконка появляется только при наличии значения.'
      },
      source: inputNumberSource
    }
  }
};
