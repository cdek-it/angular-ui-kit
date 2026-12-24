import { StoryObj } from '@storybook/angular';
import { TEXTAREA_TEMPLATE, textareaExampleRender, textareaSource } from './textarea-source';

export const AutoResize: StoryObj = {
  name: 'AutoResize',
  args: {
    label: '',
    placeholder: 'Начните вводить текст — поле расширится...',
    caption: '',
    info: '',
    autoResize: true,
    rows: 2
  },
  render: (args: any) =>
    textareaExampleRender(
      args,
      '',
      `<div style="display: flex; flex-direction: column; gap: 8px; width: 320px;">\n${TEXTAREA_TEMPLATE}\n</div>`
    ),
  parameters: {
    docs: {
      description: {
        story: 'Режим авторасширения — поле увеличивается по высоте по мере ввода текста.'
      },
      source: textareaSource
    }
  }
};
