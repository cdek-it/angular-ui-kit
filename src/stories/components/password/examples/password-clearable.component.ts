import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Clearable: StoryObj<PasswordArgs> = {
  args: { clearable: true, value: 'Password' },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      source: passwordSource('app-password-clearable', 'PasswordClearableComponent')
    }
  }
};
