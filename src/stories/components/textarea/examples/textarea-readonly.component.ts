import { StoryObj } from '@storybook/angular';
import { textareaExampleRender, textareaSource } from './textarea-source';

export const Readonly: StoryObj = {
  name: 'Readonly',
  args: {
    label: '',
    placeholder: 'Введите текст...',
    caption: '',
    info: '',
    readonly: true
  },
  render: (args: any) => textareaExampleRender(args, 'Только для чтения — этот текст нельзя изменить.'),
  parameters: {
    docs: {
      description: { story: 'Режим только для чтения — содержимое отображается, но не редактируется.' },
      source: textareaSource
    }
  }
};
