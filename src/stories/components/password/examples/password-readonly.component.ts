import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Readonly: StoryObj<PasswordArgs> = {
  args: { readonly: true },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      source: passwordSource('app-password-readonly', 'PasswordReadonlyComponent')
    }
  }
};
