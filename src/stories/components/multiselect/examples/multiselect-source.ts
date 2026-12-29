import type { ExtraMultiSelectComponent } from '../../../../lib/components/multiselect/multiselect.component';

export type MultiSelectArgs = ExtraMultiSelectComponent & {
  disabled: boolean;
  invalid: boolean;
  value: { name: string; code: string }[];
};

export interface MultiSelectSourceOptions {
  selector: string;
  className: string;
}

export const OPTIONS = [
  { name: 'Новосибирск', code: 'NSK' },
  { name: 'Москва', code: 'MSK' },
  { name: 'Санкт-Петербург', code: 'SPB' },
  { name: 'Екатеринбург', code: 'EKB' },
  { name: 'Казань', code: 'KZN' }
];

/** Входы extra-multi-select, которые попадают в шаблон. options собираются отдельно. */
export const MULTISELECT_INPUTS = [
  'placeholder',
  'label',
  'labelPosition',
  'floatLabel',
  'showChips',
  'chipIcon',
  'chipClearable',
  'clearable',
  'showCheckbox',
  'showFilter',
  'filterPlaceholder',
  'optionLabel',
  'optionValue',
  'optionDisabled',
  'optionGroupLabel',
  'optionGroupChildren',
  'group',
  'caption',
  'captionSeverity',
  'info',
  'size',
  'readonly',
  'required',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'loading',
  'fluid',
  'appendTo',
  'emptyMessage',
  'emptyFilterMessage'
] as const;

const DEFAULTS: Record<string, unknown> = {
  labelPosition: 'top',
  floatLabel: false,
  showChips: false,
  chipClearable: true,
  clearable: false,
  showCheckbox: true,
  showFilter: false,
  optionGroupChildren: 'items',
  group: false,
  captionSeverity: 'base',
  size: 'base',
  readonly: false,
  required: false,
  autofocus: false,
  loading: false,
  fluid: false,
  appendTo: 'body',
  emptyMessage: 'Нет данных',
  emptyFilterMessage: 'Результаты не найдены'
};

type OptionArgs = Partial<Pick<MultiSelectArgs, 'options' | 'group' | 'optionGroupLabel' | 'optionGroupChildren'>>;

/** Для group без готовых групп делит опции на две группы, чтобы пример работал из Controls. */
export function multiSelectOptions(args: OptionArgs): any[] {
  const source = (args.options ?? OPTIONS) as any[];
  const children = args.optionGroupChildren ?? 'items';
  const groupLabel = args.optionGroupLabel ?? 'name';
  return args.group && source.length > 0 && !source.every((option) => Array.isArray(option?.[children]))
    ? [
        { [groupLabel]: 'Группа 1', [children]: source.slice(0, 2) },
        { [groupLabel]: 'Группа 2', [children]: source.slice(2) }
      ]
    : source;
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildMultiSelectSource(
  args: Partial<MultiSelectArgs>,
  { selector, className }: MultiSelectSourceOptions
): string {
  const attributes = ['[formControl]="control"', '[options]="options"'];
  for (const key of MULTISELECT_INPUTS) {
    let value: unknown = args[key];
    if (key === 'optionGroupLabel' && args.group) value ??= 'name';
    if (value === undefined || value === null || value === '' || DEFAULTS[key] === value) continue;
    attributes.push(
      typeof value === 'string'
        ? `${key}="${escapeAttribute(value)}"`
        : `[${key}]="${escapeAttribute(JSON.stringify(value))}"`
    );
  }
  const template =
    '    <extra-multi-select\n' +
    attributes.map((attribute) => '      ' + attribute).join('\n') +
    '\n    ></extra-multi-select>';
  const indent = (text: string) => text.replace(/\n/g, '\n  ');
  const value = JSON.stringify(args.value ?? null);
  const initial = args.disabled ? `{ value: ${value}, disabled: true }` : value;
  const validators = args.invalid ? ', [() => ({ invalid: true })]' : '';

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraMultiSelectComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraMultiSelectComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  options = ${indent(JSON.stringify(multiSelectOptions(args), null, 2))};

  control = new FormControl<any[] | null>(${initial}${validators});
}
`;
}

export const multiSelectSourceTransform =
  (options: MultiSelectSourceOptions) =>
  (_code: string, context: { args: MultiSelectArgs }): string =>
    buildMultiSelectSource(context.args, options);
