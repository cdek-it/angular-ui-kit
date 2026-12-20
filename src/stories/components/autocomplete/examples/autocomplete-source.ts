import type { ExtraAutoCompleteComponent } from '../../../../lib/components/autocomplete/autocomplete.component';

export type AutoCompleteArgs = ExtraAutoCompleteComponent & {
  disabled: boolean;
  invalid: boolean;
};

export interface AutoCompleteSourceOptions {
  selector: string;
  className: string;
}

export const CITIES = [
  'Москва',
  'Санкт-Петербург',
  'Новосибирск',
  'Екатеринбург',
  'Казань',
  'Нижний Новгород',
  'Самара',
  'Омск'
];

export const GROUPED_CITIES = [
  { label: 'Города', items: ['Москва', 'Санкт-Петербург'] },
  { label: 'Регионы', items: ['Новосибирск', 'Екатеринбург'] }
];

export const AUTOCOMPLETE_INPUTS = [
  'label',
  'labelPosition',
  'floatLabel',
  'multiple',
  'showCheckbox',
  'chipClearable',
  'dropdown',
  'clearable',
  'forceSelection',
  'caption',
  'captionSeverity',
  'info',
  'placeholder',
  'size',
  'readonly',
  'fluid',
  'required',
  'group',
  'optionLabel',
  'optionValue',
  'optionDisabled',
  'optionGroupLabel',
  'optionGroupChildren',
  'dropdownMode',
  'completeOnFocus',
  'minLength',
  'delay',
  'scrollHeight',
  'emptyMessage',
  'unique',
  'dataKey',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'name',
  'autocomplete',
  'chipIcon'
] as const;

const DEFAULTS: Record<string, unknown> = {
  labelPosition: 'top',
  floatLabel: false,
  multiple: false,
  showCheckbox: false,
  chipClearable: true,
  dropdown: false,
  clearable: false,
  forceSelection: false,
  captionSeverity: 'base',
  size: 'base',
  readonly: false,
  fluid: false,
  required: false,
  group: false,
  dropdownMode: 'blank',
  completeOnFocus: false,
  minLength: 1,
  delay: 300,
  scrollHeight: '200px',
  unique: false,
  autofocus: false
};

type DataArgs = Partial<Pick<AutoCompleteArgs, 'suggestions' | 'group' | 'optionLabel' | 'optionGroupChildren'>>;

/** Исходный набор подсказок: заданные suggestions или примеры городов. */
export const autoCompleteSourceData = (args: DataArgs): any[] =>
  args.suggestions?.length ? args.suggestions : args.group ? GROUPED_CITIES : CITIES;

/** Фильтрация по запросу, как в completeMethod: для group фильтруются дочерние опции. */
export function filterSuggestions(args: DataArgs, query: string): any[] {
  const normalized = (query || '').toLowerCase();
  const matches = (option: unknown) => {
    const label =
      args.optionLabel && typeof option === 'object' && option !== null
        ? (option as Record<string, unknown>)[args.optionLabel]
        : option;
    return String(label ?? '')
      .toLowerCase()
      .includes(normalized);
  };
  const children = args.optionGroupChildren ?? 'items';
  const source = autoCompleteSourceData(args);
  return args.group
    ? source
        .map((group) => ({ ...group, [children]: (group[children] ?? []).filter(matches) }))
        .filter((group) => group[children].length > 0)
    : source.filter(matches);
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildAutoCompleteSource(
  args: Partial<AutoCompleteArgs>,
  { selector, className }: AutoCompleteSourceOptions
): string {
  const attributes = ['[formControl]="control"', '[suggestions]="filtered"', '(completeMethod)="search($event)"'];
  for (const key of AUTOCOMPLETE_INPUTS) {
    if (args.multiple && (key === 'dropdown' || key === 'dropdownMode')) continue;
    let value: unknown = args[key];
    if (key === 'optionGroupLabel' || key === 'optionGroupChildren') {
      if (!args.group) continue;
      value ??= key === 'optionGroupLabel' ? 'label' : 'items';
    } else if (value === undefined || value === null || value === '' || DEFAULTS[key] === value) continue;
    attributes.push(
      typeof value === 'string'
        ? `${key}="${escapeAttribute(value)}"`
        : `[${key}]="${escapeAttribute(JSON.stringify(value))}"`
    );
  }
  const template =
    '    <extra-auto-complete\n' +
    attributes.map((attribute) => '      ' + attribute).join('\n') +
    '\n    ></extra-auto-complete>';
  const indent = (text: string) => text.replace(/\n/g, '\n  ');
  const children = args.optionGroupChildren ?? 'items';
  const label = args.optionLabel ? `(option as Record<string, unknown>)['${args.optionLabel}']` : 'option';
  const matches = `const matches = (option: unknown) =>
      String(${args.optionLabel ? `typeof option === 'object' && option !== null ? ${label} : option` : 'option'} ?? '')
        .toLowerCase()
        .includes(query);`;
  const filter = args.group
    ? `this.filtered = this.all
      .map((group) => ({ ...group, ${children}: (group.${children} ?? []).filter(matches) }))
      .filter((group) => group.${children}.length > 0);`
    : 'this.filtered = this.all.filter(matches);';
  const initial = args.multiple ? '[]' : 'null';
  const control = `new FormControl<string | string[] | null>(${
    args.disabled ? `{ value: ${initial}, disabled: true }` : initial
  }${args.invalid ? ', [Validators.required]' : ''})`;

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule${args.invalid ? ', Validators' : ''} } from '@angular/forms';
import { ExtraAutoCompleteComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraAutoCompleteComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  private readonly all: any[] = ${indent(JSON.stringify(autoCompleteSourceData(args), null, 2))};

  filtered: any[] = ${args.suggestions?.length ? 'this.all' : '[]'};

  control = ${control};

  search(event: { query: string }): void {
    const query = (event.query || '').toLowerCase();
    ${matches}
    ${filter}
  }
}
`;
}

export const autoCompleteSourceTransform =
  (options: AutoCompleteSourceOptions) =>
  (_code: string, context: { args: AutoCompleteArgs }): string =>
    buildAutoCompleteSource(context.args, options);
