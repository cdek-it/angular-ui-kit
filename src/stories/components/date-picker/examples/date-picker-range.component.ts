import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Range: StoryObj<DatePickerArgs> = {
  args: { selectionMode: 'range', placeholder: 'Период доставки' },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Выбор диапазона дат для указания периода доставки.' },
      source: datePickerSource('app-date-picker-range', 'DatePickerRangeComponent')
    }
  }
};
