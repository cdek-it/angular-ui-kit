import { StoryObj } from '@storybook/angular';
import { autoCompleteRender, autoCompleteSource } from './autocomplete-default.component';
import { AutoCompleteArgs } from './autocomplete-source';

export const Grouped: StoryObj<AutoCompleteArgs> = {
  name: 'Grouped',
  args: { group: true },
  render: (args) => autoCompleteRender(args),
  parameters: {
    docs: {
      source: autoCompleteSource('app-autocomplete-grouped', 'AutoCompleteGroupedComponent')
    }
  }
};
