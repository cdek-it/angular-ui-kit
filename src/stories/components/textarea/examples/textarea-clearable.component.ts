import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Clearable: StoryObj<TextareaArgs> = {
  name: 'Clearable',
  args: { clearable: true, value: 'Textarea' },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      source: textareaSource('app-textarea-clearable', 'TextareaClearableComponent')
    }
  }
};
