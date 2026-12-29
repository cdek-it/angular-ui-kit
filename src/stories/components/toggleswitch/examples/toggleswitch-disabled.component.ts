import { StoryObj } from '@storybook/angular';
import { toggleSwitchRender, toggleSwitchSource } from './toggleswitch-default.component';
import { ToggleSwitchArgs } from './toggleswitch-source';

export const Disabled: StoryObj<ToggleSwitchArgs> = {
  args: { disabled: true },
  render: (args) => toggleSwitchRender(args),
  parameters: {
    docs: {
      source: toggleSwitchSource('app-toggleswitch-disabled', 'ToggleSwitchDisabledComponent')
    }
  }
};
