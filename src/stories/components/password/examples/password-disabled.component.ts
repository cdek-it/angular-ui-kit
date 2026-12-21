import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const Disabled: StoryObj<PasswordArgs> = {
  args: { disabled: true },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Поле ввода пароля в отключённом состоянии. `disabled` не публичный `@Input()`, отключается через форму (`disabled: true` в `FormControl`), см. `ControlValueAccessor.setDisabledState`.'
      },
      source: passwordSource('app-password-disabled', 'PasswordDisabledComponent')
    }
  }
};
