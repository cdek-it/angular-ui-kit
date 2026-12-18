import { StoryObj } from '@storybook/angular';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from '../inputnumber-story';

export const Currency: StoryObj<InputNumberArgs> = {
  name: 'Currency',
  render: (args) => renderInputNumber(args, 1250),
  args: {
    suffix: ' ₽',
    useGrouping: true
  },
  parameters: {
    docs: {
      description: {
        story:
          'Форматирование значения как валюты через `suffix`. Режим `mode="currency"` не используется из-за известного бага PrimeNG с кареткой.'
      },
      source: inputNumberSource
    }
  }
};
