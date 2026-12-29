import { StoryObj } from '@storybook/angular';
import { passwordRender, passwordSource } from './password-default.component';
import { PasswordArgs } from './password-source';

export const FloatLabel: StoryObj<PasswordArgs> = {
  args: { floatLabel: true, label: 'FloatLabel' },
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Интеграция с `floatLabel` — плавающая метка внутри поля. Кликните на поле чтобы увидеть анимацию.'
      },
      source: passwordSource('app-password-float-label', 'PasswordFloatLabelComponent')
    }
  }
};
