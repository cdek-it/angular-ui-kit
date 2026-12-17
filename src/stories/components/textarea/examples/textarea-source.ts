export interface TextareaArgs {
  label?: string;
  requiredMark?: boolean;
  labelPosition?: string;
  caption?: string;
  captionSeverity?: string;
  info?: string;
  placeholder?: string;
  size?: string;
  clearable?: boolean;
  resizable?: boolean;
  readonly?: boolean;
  fluid?: boolean;
  autoResize?: boolean;
  rows?: number;
  cols?: number;
  autofocus?: boolean;
  required?: boolean;
  name?: string;
  autocomplete?: string;
  maxLength?: number;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  tabindex?: number;
  invalid?: boolean;
  disabled?: boolean;
  value?: string;
}

export interface TextareaSourceOptions {
  selector: string;
  className: string;
}

const escapeAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const escapeString = (value: string): string =>
  "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";

const escapeTemplate = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

function textareaAttributes(a: TextareaArgs): string[] {
  const parts: string[] = [];

  if (a.label) parts.push(`label="${escapeAttribute(a.label)}"`);
  if (a.requiredMark) parts.push('[requiredMark]="true"');
  if (a.labelPosition && a.labelPosition !== 'default') {
    parts.push(`labelPosition="${escapeAttribute(a.labelPosition)}"`);
  }
  if (a.caption) parts.push(`caption="${escapeAttribute(a.caption)}"`);
  if (a.captionSeverity && a.captionSeverity !== 'base') {
    parts.push(`captionSeverity="${escapeAttribute(a.captionSeverity)}"`);
  }
  if (a.info) parts.push(`info="${escapeAttribute(a.info)}"`);
  if (a.placeholder) parts.push(`placeholder="${escapeAttribute(a.placeholder)}"`);
  if (a.size && a.size !== 'base') parts.push(`size="${escapeAttribute(a.size)}"`);
  if (a.clearable) parts.push('[clearable]="true"');
  if (!a.resizable) parts.push('[resizable]="false"');
  if (a.readonly) parts.push('[readonly]="true"');
  if (a.fluid) parts.push('[fluid]="true"');
  if (a.autoResize) parts.push('[autoResize]="true"');
  if (a.rows && a.rows !== 3) parts.push(`[rows]="${a.rows}"`);
  if (a.cols) parts.push(`[cols]="${a.cols}"`);
  if (a.autofocus) parts.push('[autofocus]="true"');
  // У компонента required по умолчанию true, поэтому отключение нужно выписывать явно.
  parts.push(`[required]="${!!a.required}"`);
  if (a.name) parts.push(`name="${escapeAttribute(a.name)}"`);
  if (a.autocomplete) parts.push(`autocomplete="${escapeAttribute(a.autocomplete)}"`);
  if (a.maxLength != null) parts.push(`[maxLength]="${a.maxLength}"`);
  if (a.ariaLabel) parts.push(`ariaLabel="${escapeAttribute(a.ariaLabel)}"`);
  if (a.ariaLabelledBy) parts.push(`ariaLabelledBy="${escapeAttribute(a.ariaLabelledBy)}"`);
  if (a.tabindex != null) parts.push(`[tabindex]="${a.tabindex}"`);

  return parts;
}

/** invalid и disabled живут во FormControl, поэтому попадают в инициализацию контрола. */
function controlInitializer(a: TextareaArgs): string {
  const value = escapeString(a.invalid ? '' : (a.value ?? ''));
  const initial = a.disabled ? `{ value: ${value}, disabled: true }` : value;
  return `new FormControl(${initial}${a.invalid ? ', Validators.required' : ''})`;
}

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildTextareaSource(args: TextareaArgs, { selector, className }: TextareaSourceOptions): string {
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const attributes = ['[formControl]="control"', ...textareaAttributes(args)].map((attribute) => '      ' + attribute);
  const template = `    <extra-textarea\n${attributes.join('\n')}\n    ></extra-textarea>`;

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import { ExtraTextareaComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTextareaComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = ${controlInitializer(args)};
}
`;
}

export const textareaSourceTransform =
  (options: TextareaSourceOptions) =>
  (_code: string, context: { args: TextareaArgs }): string =>
    buildTextareaSource(context.args, options);
