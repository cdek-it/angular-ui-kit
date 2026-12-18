import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Required: StoryObj<TextareaArgs> = {
  name: 'Required',
  args: { required: true, label: '', caption: '', info: '', placeholder: '', requiredMark: false },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      source: textareaSource('app-textarea-required', 'TextareaRequiredComponent')
    }
  }
};
