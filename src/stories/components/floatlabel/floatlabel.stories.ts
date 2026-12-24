import { FormsModule } from '@angular/forms';
import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { ExtraAutoCompleteComponent } from '../../../lib/components/autocomplete/autocomplete.component';
import { ExtraDatePickerComponent } from '../../../lib/components/date-picker/date-picker.component';
import { ExtraInputMaskComponent } from '../../../lib/components/inputmask/inputmask.component';
import { ExtraInputNumberComponent } from '../../../lib/components/inputnumber/inputnumber.component';
import { ExtraInputTextComponent } from '../../../lib/components/inputtext/inputtext.component';
import { ExtraMultiSelectComponent } from '../../../lib/components/multiselect/multiselect.component';
import { ExtraPasswordComponent } from '../../../lib/components/password/password.component';
import { ExtraSelectComponent } from '../../../lib/components/select/select.component';
import { ExtraTextareaComponent } from '../../../lib/components/textarea/textarea.component';

type FloatLabelArgs = { filled: boolean };

const meta: Meta<FloatLabelArgs> = {
  title: 'Components/Form/FloatLabel',
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        ExtraInputTextComponent,
        ExtraInputMaskComponent,
        ExtraInputNumberComponent,
        ExtraPasswordComponent,
        ExtraTextareaComponent,
        ExtraSelectComponent,
        ExtraMultiSelectComponent,
        ExtraAutoCompleteComponent,
        ExtraDatePickerComponent
      ]
    })
  ],
  parameters: { layout: 'padded' },
  argTypes: {
    filled: { control: 'boolean', name: 'Заполнить поля', table: { category: 'Состояния' } }
  },
  args: { filled: false }
};
export default meta;

export const Comparison: StoryObj<FloatLabelArgs> = {
  name: 'Сравнение полей',
  render: ({ filled }) => ({
    props: {
      sizes: ['small', 'base', 'large'],
      cities: ['Москва', 'Казань', 'Омск'],
      city: filled ? 'Казань' : null,
      selectedCities: filled ? ['Казань'] : [],
      date: filled ? new Date(2026, 11, 25) : null,
      amount: filled ? 123 : null,
      digits: filled ? '123456' : ''
    },
    template: `
      @for (size of sizes; track size) {
        <table style="width: 100%; min-width: 900px; table-layout: fixed; border-collapse: separate; border-spacing: 12px; margin-bottom: 12px">
          <caption style="text-align: left; padding-inline-start: 12px; font-weight: 600">{{ size }}</caption>
          <tbody>
            <tr>
              <td><extra-input-text label="InputText" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="city" /></td>
              <td><extra-input-mask label="InputMask" mask="999-999" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="digits" /></td>
              <td><extra-input-number label="InputNumber" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="amount" /></td>
              <td><extra-password label="Password" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="digits" /></td>
              <td rowspan="2" style="vertical-align: top">
                <extra-textarea label="Textarea" [rows]="3" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="city" />
              </td>
            </tr>
            <tr>
              <td><extra-select label="Select" [options]="cities" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="city" /></td>
              <td><extra-multi-select label="MultiSelect" [options]="cities" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="selectedCities" /></td>
              <td><extra-auto-complete label="AutoComplete" [suggestions]="cities" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="city" /></td>
              <td><extra-date-picker label="DatePicker" [size]="size" [floatLabel]="true" [fluid]="true" [ngModel]="date" /></td>
            </tr>
          </tbody>
        </table>
      }
    `
  })
};
