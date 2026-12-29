import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Error: StoryObj<PasswordArgs> = {
  args: { invalid: true },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Поле ввода пароля в состоянии ошибки валидации. `invalid` не публичный `@Input()` — вычисляется автоматически из состояния привязанного `FormControl` (невалидные `Validators` + touched).'
      },
      source: passwordSource('app-password-error', 'PasswordErrorComponent')
    }
  }
};
