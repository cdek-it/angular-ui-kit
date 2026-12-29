import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Inline: StoryObj<DatePickerArgs> = {
  args: { inline: true, label: '', caption: '' },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Инлайн-календарь без поля ввода.' },
      source: datePickerSource('app-date-picker-inline', 'DatePickerInlineComponent')
    }
  }
};
