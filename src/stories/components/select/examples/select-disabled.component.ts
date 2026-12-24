import { StoryObj } from '@storybook/angular';
import { SelectArgs } from './select-source';
import { selectRender, selectSource } from './select-default.component';

const OPTIONS = [
  { name: 'Новосибирск', code: 'NSK' },
  { name: 'Москва', code: 'MSK' },
  { name: 'Санкт-Петербург', code: 'SPB' }
];

export const Disabled: StoryObj<SelectArgs> = {
  name: 'Disabled',
  args: {
    disabled: true,
    label: '',
    caption: '',
    info: '',
    placeholder: 'Выберите город...',
    options: OPTIONS
  },
  render: (args) => selectRender(args),
  parameters: {
    docs: {
      description: { story: 'Отключённое состояние — управляется через FormControl.' },
      source: selectSource('app-select-disabled', 'SelectDisabledComponent')
    }
  }
};
