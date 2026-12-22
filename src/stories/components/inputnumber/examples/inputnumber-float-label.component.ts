import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const FloatLabel: StoryObj<InputNumberArgs> = {
  name: 'FloatLabel',
  args: { floatLabel: true, label: 'FloatLabel' },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Плавающая метка внутри поля через `[floatLabel]="true"` — обёртка сама рисует `p-floatlabel` и лейбл, ничего дополнительно оборачивать не нужно. Несовместимо с `showButtons` (кнопки будут скрыты).'
      },
      source: inputNumberSource('app-inputnumber-float-label', 'InputNumberFloatLabelComponent')
    }
  }
};
