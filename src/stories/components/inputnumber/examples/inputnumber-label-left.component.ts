import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const LabelLeft: StoryObj<InputNumberArgs> = {
  name: 'LabelLeft',
  args: { labelPosition: 'left' },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Положения лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля; floatLabel — плавающий лейбл внутри поля (поднимается при фокусе или заполнении). Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: inputNumberSource('app-inputnumber-label-left', 'InputNumberLabelLeftComponent')
    }
  }
};
