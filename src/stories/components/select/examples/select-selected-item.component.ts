import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraSelectComponent,
  ExtraSelectOptionDirective,
  ExtraSelectSelectedItemDirective,
  ExtraSelectSize
} from '../../../../lib/components/select/select.component';

const alwaysInvalid = (): ValidationErrors => ({ invalid: true });

const OPTIONS = [
  { name: 'Москва', code: 'MOW' },
  { name: 'Санкт-Петербург', code: 'LED' },
  { name: 'Новосибирск', code: 'OVB' },
  { name: 'Екатеринбург', code: 'SVX' }
];

const template = `
<div class="w-80">
  <extra-select
    [formControl]="control"
    [options]="options"
    optionLabel="name"
    placeholder="Выберите город..."
    [size]="size"
    [clearable]="clearable"
    [readonly]="readonly"
  >
    <ng-template extraSelectOption let-option>
      <div class="flex items-center gap-2">
        <i class="ti ti-map-pin"></i>
        <span>{{ option.name }}</span>
        <small class="text-surface-400 ml-auto">{{ option.code }}</small>
      </div>
    </ng-template>

    <ng-template extraSelectSelectedItem let-option>
      <div class="flex items-center gap-2">
        <i class="ti ti-map-pin text-primary"></i>
        <span class="font-semibold">{{ option.name }}</span>
        <span class="text-surface-400">({{ option.code }})</span>
      </div>
    </ng-template>
  </extra-select>
</div>
`;

@Component({
  selector: 'app-select-selected-item',
  standalone: true,
  imports: [ExtraSelectComponent, ExtraSelectOptionDirective, ExtraSelectSelectedItemDirective, ReactiveFormsModule],
  template
})
export class SelectSelectedItemComponent {
  @Input() size: ExtraSelectSize = 'base';
  @Input() clearable = false;
  @Input() readonly = false;

  readonly options = OPTIONS;
  // значение задано сразу: без него поле показывает плейсхолдер,
  // и шаблон выбранного значения — то, ради чего история, — не виден
  control = new FormControl(OPTIONS[0]);

  @Input() set disabled(val: boolean) {
    val ? this.control.disable() : this.control.enable();
  }

  @Input() set invalid(val: boolean) {
    this.control.setValidators(val ? [alwaysInvalid] : []);
    this.control.updateValueAndValidity({ emitEvent: false });
    if (val) this.control.markAsTouched();
    else this.control.markAsUntouched();
  }
}

export const SelectedItem: StoryObj = {
  name: 'Selected Item',
  render: (args: any) => ({
    props: {
      size: args['size'],
      clearable: args['clearable'],
      readonly: args['readonly'],
      disabled: args['disabled'],
      invalid: args['invalid']
    },
    template: `<app-select-selected-item [size]="size" [clearable]="clearable" [readonly]="readonly" [disabled]="disabled" [invalid]="invalid"></app-select-selected-item>`
  }),
  parameters: {
    controls: { exclude: ['placeholder', 'label', 'labelPosition', 'floatLabel', 'caption', 'info', 'showFilter', 'showCheckbox'] },
    docs: {
      description: {
        story: `Два независимых шаблона на одном поле:

- \`extraSelectOption\` — как выглядит пункт в раскрытом списке;
- \`extraSelectSelectedItem\` — как выглядит выбранное значение в закрытом поле.

Оба получают опцию через \`let-option\` — это элемент массива \`options\` целиком, а не строка из \`optionLabel\`. Поле открывается с уже выбранной «Москвой», чтобы было видно оформление выбранного значения: жирное название, иконка цветом акцента и код в скобках. Раскройте список — пункты оформлены иначе: код прижат вправо, иконка нейтральная.

Если задать только \`extraSelectOption\`, закрытое поле покажет обычный текст из \`optionLabel\`: шаблоны не наследуют друг друга.`
      },
      source: {
        language: 'ts',
        code: `
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  ExtraSelectComponent,
  ExtraSelectOptionDirective,
  ExtraSelectSelectedItemDirective,
} from '@cdek-it/angular-ui-kit';

@Component({
  selector: 'app-cities',
  standalone: true,
  // обе директивы обязательны: без импорта ng-template просто не будет найден
  imports: [
    ExtraSelectComponent,
    ExtraSelectOptionDirective,
    ExtraSelectSelectedItemDirective,
    ReactiveFormsModule,
  ],
  template: \`
    <extra-select [formControl]="control" [options]="options" optionLabel="name" placeholder="Выберите город...">
      <!-- пункт раскрытого списка -->
      <ng-template extraSelectOption let-option>
        <div class="flex items-center gap-2">
          <i class="ti ti-map-pin"></i>
          <span>{{ option.name }}</span>
          <small class="text-surface-400 ml-auto">{{ option.code }}</small>
        </div>
      </ng-template>

      <!-- выбранное значение в закрытом поле -->
      <ng-template extraSelectSelectedItem let-option>
        <div class="flex items-center gap-2">
          <i class="ti ti-map-pin text-primary"></i>
          <span class="font-semibold">{{ option.name }}</span>
          <span class="text-surface-400">({{ option.code }})</span>
        </div>
      </ng-template>
    </extra-select>
  \`,
})
export class CitiesComponent {
  options = [
    { name: 'Москва', code: 'MOW' },
    { name: 'Санкт-Петербург', code: 'LED' },
    { name: 'Новосибирск', code: 'OVB' },
    { name: 'Екатеринбург', code: 'SVX' },
  ];

  // без optionValue в модели лежит сам объект опции —
  // поэтому и предвыбор задаётся объектом из options
  control = new FormControl(this.options[0]);
}
        `
      }
    }
  }
};
