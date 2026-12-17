import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  ExtraDatePickerComponent,
  ExtraDatePickerIconDisplay,
  ExtraDatePickerSelectionMode,
  ExtraDatePickerSize,
  ExtraDatePickerView
} from '../../../../lib/components/date-picker/date-picker.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import {
  DATE_PICKER_INPUTS,
  DatePickerArgs,
  datePickerSourceTransform,
  datePickerValue,
  toDate
} from './date-picker-source';

const template = `
<extra-date-picker
  [formControl]="control"
  [size]="size"
  [selectionMode]="selectionMode"
  [showIcon]="showIcon"
  [showButtonBar]="showButtonBar"
  [showTime]="showTime"
  [inline]="inline"
  [readonly]="readonly"
  [placeholder]="placeholder"
  [dateFormat]="dateFormat"
  [hourLabel]="hourLabel"
  [minuteLabel]="minuteLabel"
  [clearable]="clearable"
  [iconDisplay]="iconDisplay"
  [hourFormat]="hourFormat"
  [minDate]="min"
  [maxDate]="max"
  [view]="view"
  [showOtherMonths]="showOtherMonths"
  [selectOtherMonths]="selectOtherMonths"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [required]="required"
  [fluid]="fluid"
  [inputId]="inputId"
  [name]="name"
  [autocomplete]="autocomplete"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  (onSelect)="onSelect.emit($event)"
  (onMonthChange)="onMonthChange.emit($event)"
  (onYearChange)="onYearChange.emit($event)"
  (onClear)="onClear.emit($event)"
  (onInput)="onInput.emit($event)"
  (onFocus)="onFocus.emit($event)"
  (onBlur)="onBlur.emit($event)"
  (onShow)="onShow.emit()"
  (onHide)="onHide.emit()"
  (onTodayClick)="onTodayClick.emit($event)"
  (onClearClick)="onClearClick.emit()"
></extra-date-picker>
`;

let nextId = 0;

@Component({
  selector: 'app-date-picker-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraDatePickerComponent, ReactiveFormsModule],
  template,
  styles: [':host { display: block; width: 100%; }']
})
export class DatePickerDefaultComponent implements OnChanges {
  @Input() size: ExtraDatePickerSize = 'base';
  @Input() selectionMode: ExtraDatePickerSelectionMode = 'single';
  @Input() showIcon = true;
  @Input() showButtonBar = false;
  @Input() showTime = false;
  @Input() inline = false;
  @Input() readonly = false;
  @Input() placeholder: string | undefined;
  @Input() dateFormat = 'dd.mm.yy';
  @Input() hourLabel = 'Часы';
  @Input() minuteLabel = 'Минуты';
  @Input() clearable = false;
  @Input() iconDisplay: ExtraDatePickerIconDisplay = 'input';
  @Input() hourFormat: string | number = '24';
  @Input() minDate: Date | number | undefined;
  @Input() maxDate: Date | number | undefined;
  @Input() view: ExtraDatePickerView = 'day';
  @Input() showOtherMonths = true;
  @Input() selectOtherMonths = false;
  @Input() label = '';
  @Input() labelPosition: 'top' | 'left' = 'top';
  @Input() floatLabel = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() required = false;
  @Input() fluid = false;
  @Input() inputId = `app-date-picker-${nextId++}`;
  @Input() name: string | undefined;
  @Input() autocomplete = 'off';
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  /** invalid и disabled у ExtraDatePickerComponent читаются из NgControl, поэтому управляем ими через FormControl. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value: Date | Date[] | number | null = null;

  @Output() onSelect = new EventEmitter<Date>();
  @Output() onMonthChange = new EventEmitter<unknown>();
  @Output() onYearChange = new EventEmitter<unknown>();
  @Output() onClear = new EventEmitter<unknown>();
  @Output() onInput = new EventEmitter<Event>();
  @Output() onFocus = new EventEmitter<Event>();
  @Output() onBlur = new EventEmitter<Event>();
  @Output() onShow = new EventEmitter<void>();
  @Output() onHide = new EventEmitter<void>();
  @Output() onTodayClick = new EventEmitter<Date>();
  @Output() onClearClick = new EventEmitter<void>();

  readonly control = new FormControl<Date | Date[] | null>(null);

  get min(): Date | undefined {
    return toDate(this.minDate);
  }

  get max(): Date | undefined {
    return toDate(this.maxDate);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['invalid'] || changes['value'] || changes['selectionMode']) {
      this.control.setValidators(this.invalid ? Validators.required : null);
      this.control.setValue(datePickerValue(this));
      if (this.invalid) this.control.markAsTouched();
    }
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
  }
}

const EVENTS = [
  'onSelect',
  'onMonthChange',
  'onYearChange',
  'onClear',
  'onInput',
  'onFocus',
  'onBlur',
  'onShow',
  'onHide',
  'onTodayClick',
  'onClearClick'
];

/** Биндит только заданные Controls: незаданные входы остаются со значениями по умолчанию компонента. */
export const datePickerRender = (args: Record<string, unknown>) => {
  const names = [...DATE_PICKER_INPUTS, 'invalid', 'disabled', 'value'].filter((name) => args[name] !== undefined);
  return {
    props: args,
    template: `<app-date-picker-default ${names.map((name) => `[${name}]="${name}"`).join(' ')} ${EVENTS.map((name) => `(${name})="${name}($event)"`).join(' ')}></app-date-picker-default>`
  };
};

export const datePickerSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: datePickerSourceTransform({ selector, className })
});
