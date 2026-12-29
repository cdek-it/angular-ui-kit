import { StoryObj } from '@storybook/angular';
import { inputmaskRender, inputmaskSource } from './inputmask-default.component';
import { InputMaskArgs } from './inputmask-source';

export const Clearable: StoryObj<InputMaskArgs> = {
  name: 'Clearable',
  args: { clearable: true },
  render: (args) => inputmaskRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Поле с иконкой очистки (clearable). Иконка × появляется только при заполненном значении; по клику значение сбрасывается и срабатывает `(onClear)`.'
      },
      source: inputmaskSource('app-inputmask-clearable', 'InputMaskClearableComponent')
    }
  }
};
