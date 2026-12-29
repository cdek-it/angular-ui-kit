import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const FloatLabel: StoryObj<InputTextArgs> = {
  name: 'FloatLabel',
  args: { floatLabel: true, label: 'FloatLabel' },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      source: inputTextSource('app-inputtext-float-label', 'InputTextFloatLabelComponent')
    }
  }
};
