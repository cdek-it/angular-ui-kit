import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Readonly: StoryObj<InputNumberArgs> = {
  name: 'Readonly',
  args: { readonly: true, value: 42 },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      source: inputNumberSource('app-inputnumber-readonly', 'InputNumberReadonlyComponent')
    }
  }
};
