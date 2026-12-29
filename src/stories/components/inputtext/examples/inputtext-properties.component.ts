import { StoryObj } from '@storybook/angular';
import { inputTextRender, inputTextSource } from './inputtext-default.component';
import { InputTextArgs } from './inputtext-source';

export const Properties: StoryObj<InputTextArgs> = {
  name: 'Properties',
  args: { type: 'password', size: 'large' },
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      source: inputTextSource('app-inputtext-properties', 'InputTextPropertiesComponent')
    }
  }
};
