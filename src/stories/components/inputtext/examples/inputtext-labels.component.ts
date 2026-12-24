import { StoryObj } from '@storybook/angular';
import { InputTextArgs } from './inputtext-source';
import { inputTextRender, inputTextSource } from './inputtext-default.component';

export const Labels: StoryObj<InputTextArgs> = {
  name: 'Labels',
  args: {
    label: 'Лейбл',
    labelPosition: 'top',
    placeholder: 'Введите текст...',
    requiredMark: false,
    info: 'Дополнительная информация в тултипе',
    caption: 'Пояснение под полем'
  },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Положение лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля. Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: inputTextSource('app-inputtext-labels', 'InputTextLabelsComponent')
    }
  }
};
