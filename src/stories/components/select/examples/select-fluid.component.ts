import { StoryObj } from '@storybook/angular';
import { SelectArgs } from './select-source';
import { selectRender, selectSource } from './select-default.component';

export const Fluid: StoryObj<SelectArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => selectRender(args),
  parameters: {
    docs: { source: selectSource('app-select-fluid', 'SelectFluidComponent') }
  }
};
