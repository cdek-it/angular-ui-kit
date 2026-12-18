import { StoryObj } from '@storybook/angular';
import { OPTIONS, MultiSelectArgs } from './multiselect-source';
import { multiSelectRender, multiSelectSource } from './multiselect-default.component';

export const Readonly: StoryObj<MultiSelectArgs> = {
  name: 'Readonly',
  args: { readonly: true, value: [OPTIONS[0], OPTIONS[1]] },
  render: (args) => multiSelectRender(args),
  parameters: {
    docs: {
      source: multiSelectSource('app-multiselect-readonly', 'MultiSelectReadonlyComponent')
    }
  }
};
