import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

const SAMPLE_DATE = new Date(2026, 10, 17, 10, 30);

export const Readonly: StoryObj<DatePickerArgs> = {
  args: { readonly: true, value: SAMPLE_DATE },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      source: datePickerSource('app-date-picker-readonly', 'DatePickerReadonlyComponent')
    }
  }
};
