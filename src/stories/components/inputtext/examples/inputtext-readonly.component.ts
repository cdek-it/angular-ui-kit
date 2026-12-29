import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const Readonly: StoryObj<InputTextArgs> = {
  name: 'Readonly',
  args: { readonly: true },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      source: inputTextSource('app-inputtext-readonly', 'InputTextReadonlyComponent')
    }
  }
};
