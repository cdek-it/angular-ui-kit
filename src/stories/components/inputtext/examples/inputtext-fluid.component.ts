import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const Fluid: StoryObj<InputTextArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Растягивание на всю ширину контейнера (fluid). При `[fluid]="true"` поле занимает 100% ширины родителя вместо собственной ширины по умолчанию. Контейнер в примере — 600px и обведён пунктиром, чтобы было видно, что поле тянется ровно по его границам.'
      },
      source: inputTextSource('app-inputtext-fluid', 'InputTextFluidComponent')
    }
  }
};
