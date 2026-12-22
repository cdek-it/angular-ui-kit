import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

const SAMPLE_DATE = new Date(2026, 10, 17, 10, 30);

export const Clearable: StoryObj<DatePickerArgs> = {
  args: { clearable: true, value: SAMPLE_DATE },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Иконка очистки для быстрого сброса выбранной даты.' },
      source: datePickerSource('app-date-picker-clear-icon', 'DatePickerClearIconComponent')
    }
  }
};
