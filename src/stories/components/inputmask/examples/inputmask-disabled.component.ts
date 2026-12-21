import { StoryObj } from '@storybook/angular';
import { inputmaskRender, inputmaskSource } from './inputmask-default.component';
import { InputMaskArgs } from './inputmask-source';

export const Disabled: StoryObj<InputMaskArgs> = {
  name: 'Disabled',
  args: { disabled: true },
  render: (args) => inputmaskRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Отключённое состояние — управляется через FormControl.'
      },
      source: inputmaskSource('app-inputmask-disabled', 'InputMaskDisabledComponent')
    }
  }
};
