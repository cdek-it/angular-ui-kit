import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Fluid: StoryObj<DatePickerArgs> = {
  args: { fluid: true },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      source: datePickerSource('app-date-picker-fluid', 'DatePickerFluidComponent')
    }
  }
};
