import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Currency: StoryObj<InputNumberArgs> = {
  name: 'Currency',
  args: { mode: 'currency', currency: 'RUB', locale: 'ru-RU', value: 1234.5 },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Форматирование значения как валюты через `suffix`. Режим `mode="currency"` не используется из-за известного бага PrimeNG с кареткой.'
      },
      source: inputNumberSource('app-inputnumber-currency', 'InputNumberCurrencyComponent')
    }
  }
};
