import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const Error: StoryObj<InputTextArgs> = {
  name: 'Error',
  args: { invalid: true },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      source: inputTextSource('app-inputtext-error', 'InputTextErrorComponent')
    }
  }
};
