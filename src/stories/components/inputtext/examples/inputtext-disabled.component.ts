import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const Disabled: StoryObj<InputTextArgs> = {
  name: 'Disabled',
  args: { disabled: true },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      source: inputTextSource('app-inputtext-disabled', 'InputTextDisabledComponent')
    }
  }
};
