import { StoryObj } from '@storybook/angular';
import { inputmaskRender, inputmaskSource } from './inputmask-default.component';
import { InputMaskArgs } from './inputmask-source';

export const Danger: StoryObj<InputMaskArgs> = {
  name: 'Danger',
  args: { invalid: true, value: '', caption: 'Поле обязательно', captionSeverity: 'danger' },
  render: (args) => inputmaskRender(args),
  parameters: {
    docs: {
      source: inputmaskSource('app-inputmask-danger', 'InputMaskDangerComponent')
    }
  }
};
