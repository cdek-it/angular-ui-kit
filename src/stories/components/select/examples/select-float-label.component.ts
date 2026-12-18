import { StoryObj } from '@storybook/angular';
import { SelectArgs } from './select-source';
import { selectRender, selectSource } from './select-default.component';

export const FloatLabel: StoryObj<SelectArgs> = {
  name: 'FloatLabel',
  args: { floatLabel: true, label: 'FloatLabel' },
  render: (args) => selectRender(args),
  parameters: {
    controls: { exclude: ['size'] },
    docs: { source: selectSource('app-select-float-label', 'SelectFloatLabelComponent') }
  }
};
