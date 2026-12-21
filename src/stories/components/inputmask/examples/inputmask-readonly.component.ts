import { StoryObj } from '@storybook/angular';
import { inputmaskRender, inputmaskSource } from './inputmask-default.component';
import { InputMaskArgs } from './inputmask-source';

export const Readonly: StoryObj<InputMaskArgs> = {
  name: 'Readonly',
  args: { readonly: true },
  render: (args) => inputmaskRender(args),
  parameters: {
    docs: {
      source: inputmaskSource('app-inputmask-readonly', 'InputMaskReadonlyComponent')
    }
  }
};
