import type { ExtraSelectComponent } from '../../../../lib/components/select/select.component';

export type SelectArgs = ExtraSelectComponent & {
  disabled: boolean;
  invalid: boolean;
  value: { name: string; code: string } | null;
};

export interface SelectSourceOptions {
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

/** Входы extra-select, которые попадают в шаблон. options, group и optionGroupLabel собираются отдельно. */
export const SELECT_INPUTS = [
  'label',
  'labelPosition',
  'floatLabel',
  'caption',
  'captionSeverity',
  'info',
  'placeholder',
  'size',
  'editable',
  'clearable',
  'showCheckmark',
  'showFilter',
  'readonly',
  'loading',
  'fluid',
  'required',
  'group',
  'optionLabel',
  'optionValue',
  'optionDisabled',
  'optionGroupLabel',
  'optionGroupChildren',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'appendTo',
  'emptyMessage',
  'emptyFilterMessage',
  'checkmarkIcon',
  'inputId'
] as const;

const DEFAULTS: Record<string, unknown> = {
  labelPosition: 'top',
  floatLabel: false,
  captionSeverity: 'base',
  size: 'base',
  editable: false,
  clearable: false,
  showCheckmark: true,
  showFilter: false,
  readonly: false,
  loading: false,
  fluid: false,
  required: false,
  group: false,
  optionGroupChildren: 'items',
  autofocus: false,
  appendTo: 'body',
  emptyMessage: 'Нет данных',
  emptyFilterMessage: 'Результаты не найдены',
  checkmarkIcon: 'ea5e'
};

type OptionArgs = Partial<Pick<SelectArgs, 'options' | 'group' | 'optionGroupLabel' | 'optionGroupChildren'>>;

/** Для group без готовых групп делит опции на две группы, чтобы пример работал из Controls. */
export function selectOptions(args: OptionArgs): any[] {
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
export function buildSelectSource(args: Partial<SelectArgs>, { selector, className }: SelectSourceOptions): string {
  const attributes = ['[formControl]="control"', '[options]="options"'];
  for (const key of SELECT_INPUTS) {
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
    '    <extra-select\n' + attributes.map((attribute) => '      ' + attribute).join('\n') + '\n    ></extra-select>';
  const indent = (text: string) => text.replace(/\n/g, '\n  ');
  const value = JSON.stringify(args.value ?? null);
  const initial = args.disabled ? `{ value: ${value}, disabled: true }` : value;
  const validators = args.invalid ? ', [() => ({ invalid: true })]' : '';

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraSelectComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraSelectComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  options = ${indent(JSON.stringify(selectOptions(args), null, 2))};

  control = new FormControl(${initial}${validators});
}
`;
}

export const selectSourceTransform =
  (options: SelectSourceOptions) =>
  (_code: string, context: { args: SelectArgs }): string =>
    buildSelectSource(context.args, options);
