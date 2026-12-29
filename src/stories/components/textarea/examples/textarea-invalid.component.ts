import { StoryObj } from '@storybook/angular';
import { textareaExampleRender, textareaSource } from './textarea-source';

export const Invalid: StoryObj = {
  name: 'Invalid',
  args: {
    label: 'Описание проблемы',
    placeholder: '',
    caption: '',
    info: '',
    invalid: true
  },
  render: (args: any) => textareaExampleRender(args),
  parameters: {
    docs: {
      description: { story: 'Невалидное состояние — управляется через FormControl + Validators.' },
      source: textareaSource
    }
  }
};
