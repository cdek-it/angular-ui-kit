import { StoryObj } from '@storybook/angular';
import { InputNumberArgs, inputNumberSource, renderInputNumber } from '../inputnumber-story';

export const LabelLeft: StoryObj<InputNumberArgs> = {
  name: 'LabelLeft',
  render: (args) => renderInputNumber(args),
  args: {
    labelPosition: 'left',
    label: 'Лейбл слева',
    placeholder: '0'
  },
  parameters: {
    docs: {
      description: {
        story:
          'Положения лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля; floatLabel — плавающий лейбл внутри поля (несовместим с showButtons). Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: inputNumberSource
    }
  }
};
