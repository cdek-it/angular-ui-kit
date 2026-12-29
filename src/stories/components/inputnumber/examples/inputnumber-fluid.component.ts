import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Fluid: StoryObj<InputNumberArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      source: inputNumberSource('app-inputnumber-fluid', 'InputNumberFluidComponent')
    }
  }
};
