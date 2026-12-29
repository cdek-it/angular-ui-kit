import { StoryObj } from '@storybook/angular';
import { MultiSelectArgs } from './multiselect-source';
import { multiSelectRender, multiSelectSource } from './multiselect-default.component';

export const Fluid: StoryObj<MultiSelectArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => multiSelectRender(args),
  parameters: {
    docs: {
      source: multiSelectSource('app-multiselect-fluid', 'MultiSelectFluidComponent')
    }
  }
};
