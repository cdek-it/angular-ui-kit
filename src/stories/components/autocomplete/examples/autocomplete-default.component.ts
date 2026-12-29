import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraAutoCompleteComponent,
  ExtraAutoCompleteLabelPosition,
  ExtraAutoCompleteSize
} from '../../../../lib/components/autocomplete/autocomplete.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import {
  AUTOCOMPLETE_INPUTS,
  AutoCompleteArgs,
  autoCompleteSourceTransform,
  filterSuggestions
} from './autocomplete-source';

const template = `
<extra-auto-complete
  [formControl]="control"
  [suggestions]="filtered"
  (completeMethod)="search($event)"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [multiple]="multiple"
  [showCheckbox]="showCheckbox"
  [chipClearable]="chipClearable"
  [clearable]="clearable"
  [forceSelection]="forceSelection"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [placeholder]="placeholder"
  [size]="size"
  [readonly]="readonly"
  [fluid]="fluid"
  [required]="required"
  [group]="group"
  [optionLabel]="optionLabel"
  [optionValue]="optionValue"
  [optionDisabled]="optionDisabled"
  [optionGroupLabel]="optionGroupLabel"
  [optionGroupChildren]="optionGroupChildren"
  [completeOnFocus]="completeOnFocus"
  [minLength]="minLength"
  [delay]="delay"
  [scrollHeight]="scrollHeight"
  [emptyMessage]="emptyMessage"
  [unique]="unique"
  [dataKey]="dataKey"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  [name]="name"
  [autocomplete]="autocomplete"
  [chipIcon]="chipIcon"
  [dropdown]="!multiple && dropdown"
  [dropdownMode]="multiple ? 'blank' : dropdownMode"
></extra-auto-complete>
`;

/** Фиксирует ширину поля шириной референса Figma (272px). encapsulation: None — стили должны
 *  действовать на PrimeNG-разметку внутри extra-auto-complete. */
@Component({
  selector: 'app-autocomplete-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ExtraAutoCompleteComponent, ReactiveFormsModule],
  host: { '[class.autocomplete-story-fix]': '!fluid' },
  template,
  styles: `
    app-autocomplete-default {
      display: block;
    }

    app-autocomplete-default.autocomplete-story-fix {
      width: 272px;
    }

    app-autocomplete-default.autocomplete-story-fix .p-autocomplete {
      width: 100%;
    }
  `
})
export class AutoCompleteDefaultComponent implements OnChanges {
  @Input() label = '';
  @Input() labelPosition: ExtraAutoCompleteLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() multiple = false;
  @Input() showCheckbox = false;
  @Input() chipClearable = true;
  @Input() dropdown = false;
  @Input() clearable = false;
  @Input() forceSelection = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() placeholder: string | undefined;
  @Input() size: ExtraAutoCompleteSize = 'base';
  @Input() readonly = false;
  @Input() fluid = false;
  @Input() required = false;
  @Input() group = false;
  @Input() optionLabel: string | undefined;
  @Input() optionValue: string | undefined;
  @Input() optionDisabled: string | undefined;
  @Input() optionGroupLabel: string | undefined;
  @Input() optionGroupChildren: string | undefined;
  @Input() dropdownMode: 'blank' | 'current' = 'blank';
  @Input() completeOnFocus = false;
  @Input() minLength = 1;
  @Input() delay = 300;
  @Input() scrollHeight = '200px';
  @Input() emptyMessage: string | undefined;
  @Input() unique = false;
  @Input() dataKey: string | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  @Input() name: string | undefined;
  @Input() autocomplete: string | undefined;
  @Input() chipIcon: string | undefined;
  @Input() suggestions: any[] = [];
  /** invalid и disabled задаются состоянием контрола, а не входами компонента. */
  @Input() invalid = false;
  @Input() disabled = false;

  filtered: any[] = [];
  readonly control = new FormControl<string | string[] | null>(null);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['multiple']) this.control.setValue(this.multiple ? [] : null);
    if (changes['suggestions']) this.filtered = this.suggestions ?? [];
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
    if (changes['invalid']) {
      this.control.setValidators(this.invalid ? [Validators.required] : []);
      this.control.updateValueAndValidity({ emitEvent: false });
      if (this.invalid) this.control.markAsTouched();
      else this.control.markAsUntouched();
    }
  }

  search(event: { query: string }): void {
    this.filtered = filterSuggestions(this, event.query);
  }
}

/** Биндит только заданные Controls: незаданные входы остаются со значениями по умолчанию компонента. */
export const autoCompleteRender = (args: Record<string, unknown>) => {
  const names = [...AUTOCOMPLETE_INPUTS, 'suggestions', 'invalid', 'disabled'].filter(
    (name) => args[name] !== undefined
  );
  return {
    props: args,
    template: `<app-autocomplete-default ${names.map((name) => `[${name}]="${name}"`).join(' ')}></app-autocomplete-default>`
  };
};

export const autoCompleteSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: autoCompleteSourceTransform({ selector, className })
});

export const Default: StoryObj<AutoCompleteArgs> = {
  name: 'Default',
  render: (args) => autoCompleteRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
      },
      source: autoCompleteSource('app-autocomplete-default', 'AutoCompleteDefaultComponent')
    }
  }
};
