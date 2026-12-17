import { StoryObj } from '@storybook/angular';
import { textareaRender, textareaSource } from './textarea-default.component';
import { TextareaArgs } from './textarea-source';

export const Properties: StoryObj<TextareaArgs> = {
  name: 'Properties',
  args: {
    placeholder: 'Введите текст...',
    label: 'Comment',
    requiredMark: true,
    labelPosition: 'default',
    caption: 'Caption',
    captionSeverity: 'base',
    info: 'Info',
    clearable: true,
    resizable: true,
    size: 'base',
    readonly: false,
    fluid: false,
    autoResize: false,
    rows: 3,
    cols: 20,
    autofocus: false,
    required: false,
    name: 'field',
    autocomplete: 'off',
    maxLength: 100,
    ariaLabel: 'Label',
    ariaLabelledBy: undefined,
    tabindex: 0,
    value: 'Text'
  },
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      source: textareaSource('app-textarea-properties', 'TextareaPropertiesComponent')
    }
  }
};
