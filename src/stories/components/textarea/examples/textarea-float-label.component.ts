import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const FloatLabel: StoryObj<TextareaArgs> = {
  name: 'FloatLabel',
  argTypes: { clearable: { control: 'boolean', description: 'Показывает иконку очистки поверх float-лейбла' } },
  args: { labelPosition: 'float', label: 'FloatLabel' },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      description: {
        story: '`[floatLabel]="true"` — лейбл всплывает над полем при фокусе/значении, независимо от `labelPosition`.'
      },
      source: textareaSource('app-textarea-float-label', 'TextareaFloatLabelComponent')
    }
  }
};
