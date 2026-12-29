import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const WithoutLabel: StoryObj<InputNumberArgs> = {
  name: 'WithoutLabel',
  args: { label: '', caption: '', info: '' },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      source: inputNumberSource('app-inputnumber-without-label', 'InputNumberWithoutLabelComponent')
    }
  }
};
