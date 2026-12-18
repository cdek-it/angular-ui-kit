import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { FormControl, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraMultiSelectComponent,
  ExtraMultiSelectLabelPosition,
  ExtraMultiSelectSize
} from '../../../../lib/components/multiselect/multiselect.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import {
  MULTISELECT_INPUTS,
  MultiSelectArgs,
  multiSelectOptions,
  multiSelectSourceTransform
} from './multiselect-source';

/** `invalid` показывает визуальное состояние, а не результат правила. */
const alwaysInvalid = (): ValidationErrors => ({ invalid: true });

const template = `
<extra-multi-select
  [formControl]="control"
  [options]="items"
  [placeholder]="placeholder"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [showChips]="showChips"
  [chipIcon]="chipIcon"
  [chipClearable]="chipClearable"
  [clearable]="clearable"
  [showCheckbox]="showCheckbox"
  [showFilter]="showFilter"
  [filterPlaceholder]="filterPlaceholder"
  [optionLabel]="optionLabel"
  [optionValue]="optionValue"
  [optionDisabled]="optionDisabled"
  [optionGroupLabel]="group ? (optionGroupLabel ?? 'name') : optionGroupLabel"
  [optionGroupChildren]="optionGroupChildren"
  [group]="group"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [size]="size"
  [readonly]="readonly"
  [required]="required"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  [loading]="loading"
  [fluid]="fluid"
  [appendTo]="appendTo"
  [emptyMessage]="emptyMessage"
  [emptyFilterMessage]="emptyFilterMessage"
></extra-multi-select>
`;

/** Фиксирует ширину поля шириной референса Figma (272px). encapsulation: None — стили должны
 *  действовать на PrimeNG-разметку внутри extra-multi-select. */
@Component({
  selector: 'app-multiselect-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ExtraMultiSelectComponent, ReactiveFormsModule],
  host: { '[class.multiselect-story-fix]': '!fluid' },
  template,
  styles: `
    app-multiselect-default {
      display: block;
    }

    app-multiselect-default.multiselect-story-fix {
      width: 272px;
      max-width: 100%;
    }

    app-multiselect-default.multiselect-story-fix .p-multiselect {
      width: 100%;
    }
  `
})
export class MultiSelectDefaultComponent implements OnChanges {
  @Input() placeholder = '';
  @Input() label = '';
  @Input() labelPosition: ExtraMultiSelectLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() showChips = false;
  @Input() chipIcon: string | undefined;
  @Input() chipClearable = true;
  @Input() clearable = false;
  @Input() showCheckbox = true;
  @Input() showFilter = false;
  @Input() filterPlaceholder: string | undefined;
  @Input() options: any[] | undefined;
  @Input() optionLabel: string | undefined;
  @Input() optionValue: string | undefined;
  @Input() optionDisabled: string | undefined;
  @Input() optionGroupLabel: string | undefined;
  @Input() optionGroupChildren = 'items';
  @Input() group = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() size: ExtraMultiSelectSize = 'base';
  @Input() readonly = false;
  @Input() required = false;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  @Input() loading = false;
  @Input() fluid = false;
  @Input() appendTo: any = 'body';
  @Input() emptyMessage = 'Нет данных';
  @Input() emptyFilterMessage = 'Результаты не найдены';
  /** invalid и disabled — не входы компонента: они задаются состоянием контрола. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value: MultiSelectArgs['value'] | null = null;

  /** Контрол живёт между сменами Controls: выбор пользователя не сбрасывается, пока не изменится сам arg value. */
  readonly control = new FormControl<MultiSelectArgs['value'] | null>(null);

  get items(): any[] {
    return multiSelectOptions(this);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.control.setValue(this.value ?? null);
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
    if (changes['invalid']) {
      this.control.setValidators(this.invalid ? [alwaysInvalid] : []);
      this.control.updateValueAndValidity({ emitEvent: false });
      if (this.invalid) this.control.markAsTouched();
      else this.control.markAsUntouched();
    }
  }
}

/** Биндит только заданные Controls: незаданные входы остаются со значениями по умолчанию компонента. */
export const multiSelectRender = (args: Record<string, unknown>) => {
  const names = [...MULTISELECT_INPUTS, 'options', 'invalid', 'disabled', 'value'].filter(
    (name) => args[name] !== undefined
  );
  return {
    props: args,
    template: `<app-multiselect-default ${names.map((name) => `[${name}]="${name}"`).join(' ')}></app-multiselect-default>`
  };
};

export const multiSelectSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: multiSelectSourceTransform({ selector, className })
});

export const Default: StoryObj<MultiSelectArgs> = {
  name: 'Default',
  render: (args) => multiSelectRender(args),
  parameters: {
    docs: {
      description: { story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.' },
      source: multiSelectSource('app-multiselect-default', 'MultiSelectDefaultComponent')
    }
  }
};
