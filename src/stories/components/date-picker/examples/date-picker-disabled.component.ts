import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Disabled: StoryObj<DatePickerArgs> = {
  args: { disabled: true },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Заблокированное поле выбора даты (через FormControl).' },
      source: datePickerSource('app-date-picker-disabled', 'DatePickerDisabledComponent')
    }
  }
};
