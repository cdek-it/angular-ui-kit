import { StoryObj } from '@storybook/angular';
import { toggleSwitchRender, toggleSwitchSource } from './toggleswitch-default.component';
import { ToggleSwitchArgs } from './toggleswitch-source';

export const Danger: StoryObj<ToggleSwitchArgs> = {
  args: { invalid: true, caption: 'Обязательное поле' },
  render: (args) => toggleSwitchRender(args),
  parameters: {
    docs: {
      source: toggleSwitchSource('app-toggleswitch-danger', 'ToggleSwitchDangerComponent')
    }
  }
};
