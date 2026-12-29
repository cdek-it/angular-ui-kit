import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Feedback: StoryObj<PasswordArgs> = {
  args: { showFeedback: true, autofocus: true },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: { story: 'Индикатор надёжности пароля с визуальной шкалой (слабый / средний / сильный).' },
      source: passwordSource('app-password-feedback', 'PasswordFeedbackComponent')
    }
  }
};
