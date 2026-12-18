import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const Clearable: StoryObj<InputTextArgs> = {
  name: 'Clearable',
  args: { clearable: true, value: 'InputText' },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Поле с иконкой очистки (clearable). Иконка × доступна с клавиатуры (Enter / Space) и появляется только при наличии значения.'
      },
      source: inputTextSource('app-inputtext-clearable', 'InputTextClearableComponent')
    }
  }
};
