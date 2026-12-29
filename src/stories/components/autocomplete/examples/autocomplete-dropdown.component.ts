import { expect, userEvent, waitFor, within } from 'storybook/test';
import { StoryObj } from '@storybook/angular';
import { autoCompleteRender, autoCompleteSource } from './autocomplete-default.component';
import { AutoCompleteArgs } from './autocomplete-source';

export const Dropdown: StoryObj<AutoCompleteArgs> = {
  name: 'Dropdown',
  args: { dropdown: true },
  render: (args) => autoCompleteRender(args),
  argTypes: {
    suggestions: { control: false, table: { disable: true } }
  },
  play: async ({ canvasElement, args }) => {
    if (args.disabled || args.readonly || !args.dropdown || args.multiple || args.group || args.suggestions?.length)
      return;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const button = canvasElement.querySelector<HTMLButtonElement>('.p-autocomplete-dropdown');
    await expect(button).not.toBeNull();
    await expect(button!.getBoundingClientRect().width).toBeLessThan(60);
    await userEvent.click(button!);
    await userEvent.click(await canvas.findByRole('option', { name: 'Москва' }));
    await expect(input).toHaveValue('Москва');
    await userEvent.clear(input);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvasElement.querySelector('.p-autocomplete-overlay')).toBeNull());
    await userEvent.tab();
  },
  parameters: {
    docs: {
      description: {
        story: 'Автодополнение с кнопкой выпадающего списка для отображения всех вариантов.'
      },
      source: autoCompleteSource('app-autocomplete-dropdown', 'AutoCompleteDropdownComponent')
    }
  }
};
