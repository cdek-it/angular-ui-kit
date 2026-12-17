import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Readonly: StoryObj<TextareaArgs> = {
  name: 'Readonly',
  args: { readonly: true },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Режим только для чтения — содержимое отображается, но не редактируется.'
      },
      source: textareaSource('app-textarea-readonly', 'TextareaReadonlyComponent')
    }
  }
};
