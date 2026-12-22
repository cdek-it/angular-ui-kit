import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Error: StoryObj<DatePickerArgs> = {
  args: { invalid: true, captionSeverity: 'danger' },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Невалидное состояние поля выбора даты.' },
      source: datePickerSource('app-date-picker-invalid', 'DatePickerInvalidComponent')
    }
  }
};
