import { StoryObj } from '@storybook/angular';
import { inputmaskRender, inputmaskSource } from './inputmask-default.component';
import { InputMaskArgs } from './inputmask-source';

export const FloatLabel: StoryObj<InputMaskArgs> = {
  name: 'FloatLabel',
  args: { floatLabel: true, label: 'FloatLabel', placeholder: '' },
  render: (args) => inputmaskRender(args),
  parameters: {
    docs: {
      source: inputmaskSource('app-inputmask-float-label', 'InputMaskFloatLabelComponent')
    }
  }
};
