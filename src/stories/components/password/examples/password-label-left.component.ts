import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const LabelLeft: StoryObj<PasswordArgs> = {
  args: { labelPosition: 'left' },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      source: passwordSource('app-password-label-left', 'PasswordLabelLeftComponent')
    }
  }
};
