import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Template: StoryObj<PasswordArgs> = {
  args: { showFeedback: true, autofocus: true, templateMode: 'rules' },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Кастомный контент через `ng-template`: разделитель и список требований к паролю с tabler-иконками.'
      },
      source: passwordSource('app-password-template', 'PasswordTemplateComponent')
    }
  }
};
