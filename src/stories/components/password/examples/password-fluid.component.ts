import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Fluid: StoryObj<PasswordArgs> = {
  args: { fluid: true },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      source: passwordSource('app-password-fluid', 'PasswordFluidComponent')
    }
  }
};
