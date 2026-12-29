import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const ButtonBar: StoryObj<DatePickerArgs> = {
  args: { showButtonBar: true },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Панель кнопок «Сегодня» и «Очистить» для быстрого выбора.' },
      source: datePickerSource('app-date-picker-button-bar', 'DatePickerButtonBarComponent')
    }
  }
};
