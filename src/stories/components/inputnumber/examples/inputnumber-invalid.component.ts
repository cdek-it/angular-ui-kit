import { StoryObj } from '@storybook/angular';
import { inputNumberRender, inputNumberSource } from './inputnumber-default.component';
import { InputNumberArgs } from './inputnumber-source';

export const Error: StoryObj<InputNumberArgs> = {
  name: 'Error',
  args: { invalid: true, captionSeverity: 'danger' },
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      source: inputNumberSource('app-inputnumber-invalid', 'InputNumberInvalidComponent')
    }
  }
};
