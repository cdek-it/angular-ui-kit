import { StoryObj } from '@storybook/angular';
import { autoCompleteRender, autoCompleteSource } from './autocomplete-default.component';
import { AutoCompleteArgs } from './autocomplete-source';

export const Error: StoryObj<AutoCompleteArgs> = {
  name: 'Error',
  args: { invalid: true, captionSeverity: 'danger' },
  render: (args) => autoCompleteRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Невалидное состояние — определяется через валидаторы `FormControl` (нужно, чтобы контрол также был touched).'
      },
      source: autoCompleteSource('app-autocomplete-error', 'AutoCompleteErrorComponent')
    }
  }
};
