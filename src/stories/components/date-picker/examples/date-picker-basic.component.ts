import { StoryObj } from '@storybook/angular';
import { datePickerRender, datePickerSource } from './date-picker-default.component';
import { DatePickerArgs } from './date-picker-source';

export const Default: StoryObj<DatePickerArgs> = {
  args: { showTime: true, showButtonBar: true },
  render: (args) => datePickerRender(args),
  parameters: {
    docs: {
      description: { story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.' },
      source: datePickerSource('app-date-picker-basic', 'DatePickerBasicComponent')
    }
  }
};
