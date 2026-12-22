import type { ExtraToggleSwitchLabelPosition } from '../../../../lib/components/toggleswitch/toggleswitch.component';

export interface ToggleSwitchArgs {
  label?: string;
  labelPosition?: ExtraToggleSwitchLabelPosition;
  caption?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  autofocus?: boolean;
  tabindex?: number;
  readonly?: boolean;
  required?: boolean;
  loading?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  value?: boolean;
  onChange?: (event: unknown) => void;
  onFocus?: (event: Event) => void;
  onBlur?: (event: Event) => void;
}

export interface ToggleSwitchSourceOptions {
  selector: string;
  className: string;
}

const escapeAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const escapeTemplate = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

function toggleswitchAttributes(a: ToggleSwitchArgs): string[] {
  const parts: string[] = [];

  if (a.label) parts.push(`label="${escapeAttribute(a.label)}"`);
  if (a.labelPosition && a.labelPosition !== 'right') {
    parts.push(`labelPosition="${escapeAttribute(a.labelPosition)}"`);
  }
  if (a.caption) parts.push(`caption="${escapeAttribute(a.caption)}"`);
  if (a.ariaLabel) parts.push(`ariaLabel="${escapeAttribute(a.ariaLabel)}"`);
  if (a.ariaLabelledBy) parts.push(`ariaLabelledBy="${escapeAttribute(a.ariaLabelledBy)}"`);
  if (a.autofocus) parts.push('[autofocus]="true"');
  if (a.readonly) parts.push('[readonly]="true"');
  if (a.required) parts.push('[required]="true"');
  if (a.loading) parts.push('[loading]="true"');
  if (a.tabindex != null) parts.push(`[tabindex]="${a.tabindex}"`);

  return parts;
}

/** invalid и disabled живут во FormControl, поэтому попадают в инициализацию контрола. */
function controlInitializer(a: ToggleSwitchArgs): string {
  const value = String(!!a.value);
  const initial = a.disabled ? `{ value: ${value}, disabled: true }` : value;
  return `new FormControl(${initial}${a.invalid ? ', Validators.requiredTrue' : ''})`;
}

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildToggleSwitchSource(
  args: ToggleSwitchArgs,
  { selector, className }: ToggleSwitchSourceOptions
): string {
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const attributes = [
    '[formControl]="control"',
    ...toggleswitchAttributes(args),
    '(onChange)="onChange($event)"',
    '(onFocus)="onFocus($event)"',
    '(onBlur)="onBlur($event)"'
  ].map((attribute) => '      ' + attribute);
  const template = `    <extra-toggleswitch\n${attributes.join('\n')}\n    ></extra-toggleswitch>`;

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import {
  ExtraToggleSwitchComponent,
  ExtraToggleSwitchChangeEvent
} from '@cdek-it/angular-ui-kit/components/toggleswitch';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraToggleSwitchComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = ${controlInitializer(args)};

  onChange(event: ExtraToggleSwitchChangeEvent): void {}

  onFocus(event: Event): void {}

  onBlur(event: Event): void {}
}
`;
}

export const toggleSwitchSourceTransform =
  (options: ToggleSwitchSourceOptions) =>
  (_code: string, context: { args: ToggleSwitchArgs }): string =>
    buildToggleSwitchSource(context.args, options);
