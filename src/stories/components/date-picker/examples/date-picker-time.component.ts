import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Time: StoryObj<DatePickerArgs> = {
  args: { showTime: true },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Выбор даты и времени для указания точного момента отправки.' },
      source: datePickerSource('app-date-picker-time', 'DatePickerTimeComponent')
    }
  }
};
