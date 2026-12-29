import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const TimeOnly: StoryObj<DatePickerArgs> = {
  args: { view: 'time' },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      source: datePickerSource('app-date-picker-time-only', 'DatePickerTimeOnlyComponent')
    }
  }
};
