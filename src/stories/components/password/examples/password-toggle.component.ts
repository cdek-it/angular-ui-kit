import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const ToggleMask: StoryObj<PasswordArgs> = {
  args: { showMaskToggle: true },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: { story: 'Возможность показать/скрыть введённый пароль по иконке.' },
      source: passwordSource('app-password-toggle', 'PasswordToggleComponent')
    }
  }
};
