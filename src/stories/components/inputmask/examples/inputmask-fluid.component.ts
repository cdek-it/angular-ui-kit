import { StoryObj } from '@storybook/angular';
import { inputmaskRender, inputmaskSource } from './inputmask-default.component';
import { InputMaskArgs } from './inputmask-source';

export const Fluid: StoryObj<InputMaskArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => {
    const rendered = inputmaskRender(args);
    return {
      props: rendered.props,
      template: `<div class="border border-dashed border-surface-200 p-4" style="width: 600px">\n${rendered.template}\n</div>`
    };
  },
  parameters: {
    docs: {
      description: {
        story:
          'Растягивание на всю ширину контейнера (fluid). При `[fluid]="true"` поле занимает 100% ширины родителя вместо собственной ширины по умолчанию. Контейнер в примере — 600px и обведён пунктиром, чтобы было видно, что поле тянется ровно по его границам.'
      },
      source: inputmaskSource('app-inputmask-fluid', 'InputMaskFluidComponent', true)
    }
  }
};
