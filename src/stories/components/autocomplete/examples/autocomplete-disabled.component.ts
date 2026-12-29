import { StoryObj } from '@storybook/angular';
import { autoCompleteRender, autoCompleteSource } from './autocomplete-default.component';
import { AutoCompleteArgs } from './autocomplete-source';

export const Disabled: StoryObj<AutoCompleteArgs> = {
  name: 'Disabled',
  args: { disabled: true },
  render: (args) => autoCompleteRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Поле автодополнения в отключённом состоянии — управляется через FormControl.'
      },
      source: autoCompleteSource('app-autocomplete-disabled', 'AutoCompleteDisabledComponent')
    }
  }
};
