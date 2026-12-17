import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Fluid: StoryObj<TextareaArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      source: textareaSource('app-textarea-fluid', 'TextareaFluidComponent')
    }
  }
};
