import { StoryObj } from '@storybook/angular';
import { toggleSwitchRender, toggleSwitchSource } from './toggleswitch-default.component';
import { ToggleSwitchArgs } from './toggleswitch-source';

export const LabelLeft: StoryObj<ToggleSwitchArgs> = {
  args: { labelPosition: 'left', caption: 'Подпись слева от свитча' },
  render: (args) => toggleSwitchRender(args),
  parameters: {
    docs: {
      source: toggleSwitchSource('app-toggleswitch-label-left', 'ToggleSwitchLabelLeftComponent')
    }
  }
};
