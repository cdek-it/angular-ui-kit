import { StoryObj } from '@storybook/angular';
import { toggleSwitchRender, toggleSwitchSource } from './toggleswitch-default.component';
import { ToggleSwitchArgs } from './toggleswitch-source';

export const Loading: StoryObj<ToggleSwitchArgs> = {
  args: { loading: true, caption: 'Загрузка…' },
  render: (args) => toggleSwitchRender(args),
  parameters: {
    docs: {
      source: toggleSwitchSource('app-toggleswitch-loading', 'ToggleSwitchLoadingComponent')
    }
  }
};
