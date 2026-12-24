import { StoryObj } from '@storybook/angular';
import { textareaExampleRender, textareaSource } from './textarea-source';

export const Labels: StoryObj = {
  name: 'Labels',
  args: {
    label: 'Лейбл',
    labelPosition: 'top',
    placeholder: 'Введите текст...',
    info: 'Показывается только менеджеру',
    caption: 'Пояснение под полем'
  },
  render: (args: any) => textareaExampleRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Положения лейбла (labelPosition): top (по умолчанию) и left. caption — пояснение под полем, info — текст тултипа у иконки рядом с лейблом. Без label и caption поле не оборачивается.'
      },
      source: textareaSource
    }
  }
};
