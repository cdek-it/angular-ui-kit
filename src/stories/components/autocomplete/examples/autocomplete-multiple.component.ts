import { expect, userEvent, waitFor, within } from 'storybook/test';
import { StoryObj } from '@storybook/angular';
import { autoCompleteRender, autoCompleteSource } from './autocomplete-default.component';
import { AutoCompleteArgs } from './autocomplete-source';

export const Multiple: StoryObj<AutoCompleteArgs> = {
  name: 'Multiple',
  args: { multiple: true, showCheckbox: true },
  render: (args) => autoCompleteRender(args),
  argTypes: {
    suggestions: { control: false, table: { disable: true } }
  },
  play: async ({ canvasElement, args }) => {
    if (args.disabled || args.readonly || !args.multiple || args.group || args.suggestions?.length) return;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const expectedHeight = { small: 36, base: 42, large: 50, xlarge: 56 }[args.size ?? 'base'];
    if (!args.floatLabel) {
      await expect(canvasElement.querySelector('.p-autocomplete-input-multiple')!.getBoundingClientRect().height).toBe(
        expectedHeight
      );
    }
    await userEvent.type(input, 'Мо');
    await userEvent.click(await canvas.findByRole('option', { name: 'Москва' }));
    await expect(canvasElement.querySelector('.p-chip-label')).toHaveTextContent('Москва');
    const remove = canvasElement.querySelector<HTMLElement>('.p-chip-remove-icon');
    if (args.chipClearable) {
      await userEvent.click(remove!);
      await waitFor(() => expect(canvasElement.querySelector('.p-chip')).toBeNull());
    } else {
      await expect(remove).not.toBeVisible();
      await userEvent.click(input);
      await userEvent.keyboard('{Backspace}');
    }
    await userEvent.tab();
  },
  parameters: {
    docs: {
      description: {
        story:
          'Множественный выбор с отображением выбранных значений в виде chips и чекбоксом (`showCheckbox`) у каждой опции в списке.'
      },
      source: autoCompleteSource('app-autocomplete-multiple', 'AutoCompleteMultipleComponent')
    }
  }
};
