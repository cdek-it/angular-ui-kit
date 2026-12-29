import { StoryObj } from '@storybook/angular';
import { OPTIONS, SelectArgs } from './select-source';
import { selectRender, selectSource } from './select-default.component';

export const Readonly: StoryObj<SelectArgs> = {
  name: 'Readonly',
  args: { readonly: true, value: OPTIONS[0] },
  render: (args) => selectRender(args),
  parameters: {
    controls: { exclude: ['clearable'] },
    docs: { source: selectSource('app-select-readonly', 'SelectReadonlyComponent') }
  }
};
