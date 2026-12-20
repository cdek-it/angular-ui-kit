import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Error: StoryObj<TextareaArgs> = {
  name: 'Error',
  args: { invalid: true },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Невалидное состояние — управляется через FormControl + Validators.'
      },
      source: textareaSource('app-textarea-invalid', 'TextareaInvalidComponent')
    }
  }
};
