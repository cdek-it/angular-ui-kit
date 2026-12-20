import { StoryObj } from '@storybook/angular';
import { autoCompleteRender, autoCompleteSource } from './autocomplete-default.component';
import { AutoCompleteArgs } from './autocomplete-source';

export const Fluid: StoryObj<AutoCompleteArgs> = {
  name: 'Fluid',
  args: { fluid: true },
  render: (args) => autoCompleteRender(args),
  parameters: {
    docs: {
      source: autoCompleteSource('app-autocomplete-fluid', 'AutoCompleteFluidComponent')
    }
  }
};
