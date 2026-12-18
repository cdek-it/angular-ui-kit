import { StoryObj } from '@storybook/angular';
import { MultiSelectArgs } from './multiselect-source';
import { multiSelectRender, multiSelectSource } from './multiselect-default.component';

export const FloatLabel: StoryObj<MultiSelectArgs> = {
  name: 'FloatLabel',
  args: { floatLabel: true, label: 'FloatLabel' },
  render: (args) => multiSelectRender(args),
  parameters: {
    controls: { exclude: ['labelPosition'] },
    docs: {
      description: {
        story:
          'Положения лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля; floatLabel — плавающий лейбл внутри поля. Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: multiSelectSource('app-multiselect-float-label', 'MultiSelectFloatLabelComponent')
    }
  }
};
