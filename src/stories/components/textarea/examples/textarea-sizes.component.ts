import { StoryObj } from '@storybook/angular';
import { textareaExampleRender, textareaSource } from './textarea-source';

export const Sizes: StoryObj = {
  name: 'Sizes',
  args: {
    label: '',
    placeholder: 'Введите текст...',
    caption: '',
    info: '',
    size: 'base'
  },
  render: (args: any) => textareaExampleRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Все доступные размеры компонента: small, base, large, xlarge. Выберите размер через Controls.'
      },
      source: textareaSource
    }
  }
};
