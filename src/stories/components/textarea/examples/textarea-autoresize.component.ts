import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const AutoResize: StoryObj<TextareaArgs> = {
  name: 'AutoResize',
  args: { autoResize: true, rows: 2 },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Режим авторасширения — поле увеличивается по высоте по мере ввода текста.'
      },
      source: textareaSource('app-textarea-autoresize', 'TextareaAutoResizeComponent')
    }
  }
};
