import { StoryObj } from '@storybook/angular';
import { textareaExampleRender, textareaSource } from './textarea-source';

export const Disabled: StoryObj = {
  name: 'Disabled',
  args: {
    label: '',
    placeholder: 'Введите текст...',
    caption: '',
    info: '',
    disabled: true
  },
  render: (args: any) => textareaExampleRender(args, 'Текст в заблокированном поле'),
  parameters: {
    docs: {
      description: { story: 'Отключённое состояние — управляется через FormControl.' },
      source: textareaSource
    }
  }
};
