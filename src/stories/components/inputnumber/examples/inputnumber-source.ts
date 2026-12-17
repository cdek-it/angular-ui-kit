export interface InputNumberArgs {
  placeholder?: string;
  label?: string;
  labelPosition?: string;
  floatLabel?: boolean;
  clearable?: boolean;
  caption?: string;
  captionSeverity?: string;
  info?: string;
  size?: string;
  showButtons?: boolean;
  buttonLayout?: string;
  mode?: string;
  currency?: string;
  locale?: string;
  readonly?: boolean;
  fluid?: boolean;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  minFractionDigits?: number;
  maxFractionDigits?: number;
  useGrouping?: boolean;
  incrementButtonIcon?: string;
  decrementButtonIcon?: string;
  required?: boolean;
  name?: string;
  autocomplete?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  autofocus?: boolean;
  tabindex?: number;
  invalid?: boolean;
  disabled?: boolean;
  value?: number | null;
}

export interface InputNumberSourceOptions {
  selector: string;
  className: string;
}

const escapeAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const escapeTemplate = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

function inputNumberAttributes(a: InputNumberArgs): string[] {
  const parts: string[] = [];

  if (a.placeholder) parts.push(`placeholder="${escapeAttribute(a.placeholder)}"`);
  if (a.label) parts.push(`label="${escapeAttribute(a.label)}"`);
  if (a.labelPosition && a.labelPosition !== 'top') {
    parts.push(`labelPosition="${escapeAttribute(a.labelPosition)}"`);
  }
  if (a.floatLabel) parts.push('[floatLabel]="true"');
  if (a.clearable) parts.push('[clearable]="true"');
  if (a.caption) parts.push(`caption="${escapeAttribute(a.caption)}"`);
  if (a.captionSeverity && a.captionSeverity !== 'base') {
    parts.push(`captionSeverity="${escapeAttribute(a.captionSeverity)}"`);
  }
  if (a.info) parts.push(`info="${escapeAttribute(a.info)}"`);
  if (a.size && a.size !== 'base') parts.push(`size="${escapeAttribute(a.size)}"`);
  if (a.showButtons) parts.push('[showButtons]="true"');
  if (a.buttonLayout && a.buttonLayout !== 'stacked') {
    parts.push(`buttonLayout="${escapeAttribute(a.buttonLayout)}"`);
  }
  if (a.mode && a.mode !== 'decimal') parts.push(`mode="${escapeAttribute(a.mode)}"`);
  if (a.currency) parts.push(`currency="${escapeAttribute(a.currency)}"`);
  if (a.locale) parts.push(`locale="${escapeAttribute(a.locale)}"`);
  if (a.readonly) parts.push('[readonly]="true"');
  if (a.fluid) parts.push('[fluid]="true"');
  if (a.min != null) parts.push(`[min]="${a.min}"`);
  if (a.max != null) parts.push(`[max]="${a.max}"`);
  if (a.step != null && a.step !== 1) parts.push(`[step]="${a.step}"`);
  if (a.prefix) parts.push(`prefix="${escapeAttribute(a.prefix)}"`);
  if (a.suffix) parts.push(`suffix="${escapeAttribute(a.suffix)}"`);
  if (a.minFractionDigits != null) parts.push(`[minFractionDigits]="${a.minFractionDigits}"`);
  if (a.maxFractionDigits != null) parts.push(`[maxFractionDigits]="${a.maxFractionDigits}"`);
  if (a.useGrouping === false) parts.push('[useGrouping]="false"');
  if (a.incrementButtonIcon) parts.push(`incrementButtonIcon="${escapeAttribute(a.incrementButtonIcon)}"`);
  if (a.decrementButtonIcon) parts.push(`decrementButtonIcon="${escapeAttribute(a.decrementButtonIcon)}"`);
  // У компонента required по умолчанию true, поэтому отключение нужно выписывать явно.
  parts.push(`[required]="${!!a.required}"`);
  if (a.name) parts.push(`name="${escapeAttribute(a.name)}"`);
  if (a.autocomplete) parts.push(`autocomplete="${escapeAttribute(a.autocomplete)}"`);
  if (a.ariaLabel) parts.push(`ariaLabel="${escapeAttribute(a.ariaLabel)}"`);
  if (a.ariaLabelledBy) parts.push(`ariaLabelledBy="${escapeAttribute(a.ariaLabelledBy)}"`);
  if (a.autofocus) parts.push('[autofocus]="true"');
  if (a.tabindex != null) parts.push(`[tabindex]="${a.tabindex}"`);

  return parts;
}

/** invalid и disabled живут во FormControl, поэтому попадают в инициализацию контрола. */
function controlInitializer(a: InputNumberArgs): string {
  const raw = a.invalid ? null : (a.value ?? null);
  const value = String(raw);
  const initial = a.disabled ? `{ value: ${value}, disabled: true }` : value;
  return `new FormControl<number | null>(${initial}${a.invalid ? ', Validators.required' : ''})`;
}

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildInputNumberSource(
  args: InputNumberArgs,
  { selector, className }: InputNumberSourceOptions
): string {
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const attributes = ['[formControl]="control"', ...inputNumberAttributes(args)].map(
    (attribute) => '      ' + attribute
  );
  const template = `    <extra-input-number\n${attributes.join('\n')}\n    ></extra-input-number>`;
  const touched = args.invalid
    ? '\n\n  // Компонент показывает ошибку только у touched-контрола.\n  constructor() {\n    this.control.markAsTouched();\n  }'
    : '';

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import { ExtraInputNumberComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputNumberComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = ${controlInitializer(args)};${touched}
}
`;
}

export const inputNumberSourceTransform =
  (options: InputNumberSourceOptions) =>
  (_code: string, context: { args: InputNumberArgs }): string =>
    buildInputNumberSource(context.args, options);
