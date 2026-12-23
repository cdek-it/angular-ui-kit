import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Header: StoryObj<PasswordArgs> = {
  args: { showFeedback: true, autofocus: true, templateMode: 'header' },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Шапка панели через `extraPasswordHeader` (над правилами) и подвал через `extraPasswordFooter`.'
      },
      source: passwordSource('app-password-header', 'PasswordHeaderComponent')
    }
  }
};
