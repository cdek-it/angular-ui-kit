import type { ExtraInputTextComponent } from '../../../../lib/components/inputtext/inputtext.component';

export type InputTextArgs = ExtraInputTextComponent & { disabled: boolean; invalid: boolean; value: string };

export interface InputTextSourceOptions {
  selector: string;
  className: string;
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeString = (value: string): string =>
  "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildInputTextSource(
  args: Partial<InputTextArgs>,
  { selector, className }: InputTextSourceOptions
): string {
  const attributes = ['[formControl]="control"'];
  for (const name of ['placeholder', 'label'] as const) {
    if (args[name]) attributes.push(`${name}="${escapeAttribute(args[name])}"`);
  }
  if (args.labelPosition && args.labelPosition !== 'top') attributes.push(`labelPosition="${args.labelPosition}"`);
  for (const name of ['floatLabel', 'requiredMark', 'clearable', 'readonly'] as const) {
    if (args[name]) attributes.push(`[${name}]="true"`);
  }
  if (args.caption) attributes.push(`caption="${escapeAttribute(args.caption)}"`);
  if (args.captionSeverity && args.captionSeverity !== 'base') {
    attributes.push(`captionSeverity="${args.captionSeverity}"`);
  }
  if (args.info) attributes.push(`info="${escapeAttribute(args.info)}"`);
  if (args.size && args.size !== 'base') attributes.push(`size="${args.size}"`);
  if (args.fluid) attributes.push('[fluid]="true"');
  if (args.type && args.type !== 'text') attributes.push(`type="${args.type}"`);
  if (args.required) attributes.push('[required]="true"');
  for (const name of ['name', 'autocomplete', 'ariaLabel', 'ariaLabelledBy'] as const) {
    if (args[name]) attributes.push(`${name}="${escapeAttribute(args[name])}"`);
  }
  if (args.maxLength != null) attributes.push(`[maxLength]="${args.maxLength}"`);
  if (args.autofocus) attributes.push('[autofocus]="true"');
  if (args.tabindex != null) attributes.push(`[tabindex]="${args.tabindex}"`);

  const value = escapeString(args.invalid ? '' : (args.value ?? ''));
  const initial = args.disabled ? `{ value: ${value}, disabled: true }` : value;
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const template =
    '    <extra-input-text\n' +
    attributes.map((attribute) => '      ' + attribute).join('\n') +
    '\n    ></extra-input-text>';

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import { ExtraInputTextComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = new FormControl(${initial}${args.invalid ? ', Validators.required' : ''});
}
`;
}

export const inputTextSourceTransform =
  (options: InputTextSourceOptions) =>
  (_code: string, context: { args: InputTextArgs }): string =>
    buildInputTextSource(context.args, options);
