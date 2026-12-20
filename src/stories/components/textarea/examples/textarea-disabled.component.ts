import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Disabled: StoryObj<TextareaArgs> = {
  name: 'Disabled',
  args: { disabled: true },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Отключённое состояние — управляется через FormControl.'
      },
      source: textareaSource('app-textarea-disabled', 'TextareaDisabledComponent')
    }
  }
};
