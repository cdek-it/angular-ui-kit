import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Labels: StoryObj<InputNumberArgs> = {
  name: 'Labels',
  args: {
    label: 'Лейбл сверху',
    labelPosition: 'top',
    placeholder: '0',
    info: 'Дополнительная информация в тултипе',
    caption: 'Пояснение под полем'
  },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Положения лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля; floatLabel — плавающий лейбл внутри поля (поднимается при фокусе или заполнении). Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: inputNumberSource('app-inputnumber-labels', 'InputNumberLabelsComponent')
    }
  }
};
