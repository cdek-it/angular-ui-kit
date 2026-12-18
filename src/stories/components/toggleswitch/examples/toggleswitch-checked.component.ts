import { StoryObj } from '@storybook/angular';
import { toggleSwitchRender, toggleSwitchSource } from './toggleswitch-default.component';
import { ToggleSwitchArgs } from './toggleswitch-source';

export const Checked: StoryObj<ToggleSwitchArgs> = {
  args: { value: true },
  render: (args) => toggleSwitchRender(args),
  parameters: {
    docs: {
      source: toggleSwitchSource('app-toggleswitch-checked', 'ToggleSwitchCheckedComponent')
    }
  }
};
