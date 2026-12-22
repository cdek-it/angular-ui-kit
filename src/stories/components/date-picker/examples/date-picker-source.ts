import type { ExtraDatePickerComponent } from '../../../../lib/components/date-picker/date-picker.component';

export type DatePickerArgs = Pick<
  ExtraDatePickerComponent,
  | 'size'
  | 'selectionMode'
  | 'showIcon'
  | 'showButtonBar'
  | 'showTime'
  | 'inline'
  | 'readonly'
  | 'placeholder'
  | 'dateFormat'
  | 'hourLabel'
  | 'minuteLabel'
  | 'clearable'
  | 'iconDisplay'
  | 'minDate'
  | 'maxDate'
  | 'view'
  | 'showOtherMonths'
  | 'selectOtherMonths'
  | 'label'
  | 'labelPosition'
  | 'floatLabel'
  | 'caption'
  | 'captionSeverity'
  | 'info'
  | 'required'
  | 'fluid'
  | 'inputId'
  | 'name'
  | 'autocomplete'
  | 'ariaLabel'
  | 'ariaLabelledBy'
  | 'autofocus'
  | 'tabindex'
  | 'onSelect'
  | 'onMonthChange'
  | 'onYearChange'
  | 'onClear'
  | 'onInput'
  | 'onFocus'
  | 'onBlur'
  | 'onShow'
  | 'onHide'
  | 'onTodayClick'
  | 'onClearClick'
> & { hourFormat: string | number; disabled: boolean; invalid: boolean; value: Date | Date[] | number | null };

export interface DatePickerSourceOptions {
  selector: string;
  className: string;
}

/** Имена входов, которые демо-компонент пробрасывает в extra-date-picker. */
export const DATE_PICKER_INPUTS = [
  'size',
  'selectionMode',
  'showIcon',
  'showButtonBar',
  'showTime',
  'inline',
  'readonly',
  'placeholder',
  'dateFormat',
  'hourLabel',
  'minuteLabel',
  'clearable',
  'iconDisplay',
  'hourFormat',
  'minDate',
  'maxDate',
  'view',
  'showOtherMonths',
  'selectOtherMonths',
  'label',
  'labelPosition',
  'floatLabel',
  'caption',
  'captionSeverity',
  'info',
  'required',
  'fluid',
  'inputId',
  'name',
  'autocomplete',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex'
] as const;

export const DATE_PICKER_DEFAULTS: Record<string, unknown> = {
  size: 'base',
  selectionMode: 'single',
  showIcon: true,
  iconDisplay: 'input',
  inline: false,
  showButtonBar: false,
  showTime: false,
  hourFormat: '24',
  clearable: false,
  readonly: false,
  view: 'day',
  showOtherMonths: true,
  selectOtherMonths: false,
  hourLabel: 'Часы',
  minuteLabel: 'Минуты',
  dateFormat: 'dd.mm.yy',
  label: '',
  labelPosition: 'top',
  floatLabel: false,
  caption: '',
  captionSeverity: 'base',
  info: '',
  required: false,
  fluid: false,
  autocomplete: 'off',
  autofocus: false
};

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

export const toDate = (value: unknown): Date | undefined =>
  value == null || value === '' ? undefined : value instanceof Date ? value : new Date(value as number);

const dateLiteral = (date: Date): string =>
  `new Date(${[date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes()].join(', ')})`;

/** Приводит value из Controls к значению FormControl: число — это timestamp, а для multiple/range нужен массив. */
export function datePickerValue(args: Partial<Pick<DatePickerArgs, 'value' | 'selectionMode'>>): Date | Date[] | null {
  let value = args.value ?? null;
  if (typeof value === 'number') value = new Date(value);
  if (value && !Array.isArray(value) && args.selectionMode && args.selectionMode !== 'single') value = [value];
  return value;
}

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildDatePickerSource(
  args: Partial<DatePickerArgs>,
  { selector, className }: DatePickerSourceOptions
): string {
  const attributes = ['[formControl]="control"'];
  const fields: string[] = [];
  for (const key of DATE_PICKER_INPUTS) {
    const raw = args[key as keyof DatePickerArgs];
    const value = key === 'hourFormat' && raw != null ? String(raw) : raw;
    if (value === undefined || value === null || value === '' || DATE_PICKER_DEFAULTS[key] === value) continue;
    if (key === 'minDate' || key === 'maxDate') {
      const date = toDate(value);
      if (date) {
        attributes.push(`[${key}]="${key}"`);
        fields.push(`  ${key} = ${dateLiteral(date)};`);
      }
    } else if (typeof value === 'string') {
      attributes.push(`${key}="${escapeAttribute(value)}"`);
    } else {
      attributes.push(`[${key}]="${JSON.stringify(value)}"`);
    }
  }

  const value = datePickerValue(args);
  const literal = Array.isArray(value) ? `[${value.map(dateLiteral).join(', ')}]` : value ? dateLiteral(value) : 'null';
  const initial = args.disabled ? `{ value: ${literal}, disabled: true }` : literal;
  const validators = args.invalid ? ', Validators.required' : '';
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const touchedBlock = args.invalid ? '\n\n  constructor() {\n    this.control.markAsTouched();\n  }' : '';
  const template =
    '    <extra-date-picker\n' +
    attributes.map((attribute) => '      ' + attribute).join('\n') +
    '\n    ></extra-date-picker>';

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import { ExtraDatePickerComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraDatePickerComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = new FormControl<Date | Date[] | null>(${initial}${validators});${fields.length ? '\n' + fields.join('\n') : ''}${touchedBlock}
}
`;
}

export const datePickerSourceTransform =
  (options: DatePickerSourceOptions) =>
  (_code: string, context: { args: DatePickerArgs }): string =>
    buildDatePickerSource(context.args, options);
