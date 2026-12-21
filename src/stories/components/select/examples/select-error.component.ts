import { StoryObj } from '@storybook/angular';
import { SelectArgs } from './select-source';
import { selectRender, selectSource } from './select-default.component';

export const Error: StoryObj<SelectArgs> = {
  name: 'Error',
  args: { invalid: true },
  render: (args) => selectRender(args),
  parameters: {
    docs: { source: selectSource('app-select-error', 'SelectErrorComponent') }
  }
};
