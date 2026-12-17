export interface PasswordArgs {
  showFeedback?: boolean;
  showMaskToggle?: boolean;
  placeholder?: string;
  size?: string;
  variant?: string;
  fluid?: boolean;
  label?: string;
  labelPosition?: string;
  floatLabel?: boolean;
  caption?: string;
  captionSeverity?: string;
  requiredMark?: boolean;
  clearable?: boolean;
  info?: string;
  promptLabel?: string;
  weakLabel?: string;
  mediumLabel?: string;
  strongLabel?: string;
  inputStyleClass?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  appendTo?: string;
  autofocus?: boolean;
  required?: boolean;
  name?: string;
  autocomplete?: string;
  maxLength?: number;
  tabindex?: number;
  readonly?: boolean;
  value?: string | null;
  disabled?: boolean;
  invalid?: boolean;
  templateMode?: 'none' | 'rules' | 'header';
  onFocus?: (event: Event) => void;
  onBlur?: (event: Event) => void;
  onClear?: () => void;
}

export interface PasswordSourceOptions {
  selector: string;
  className: string;
}

const escapeAttribute = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const escapeString = (value: string): string =>
  "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";

const escapeTemplate = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

export const PASSWORD_RULE_LABELS = [
  'Минимум одна строчная буква',
  'Минимум одна заглавная буква',
  'Минимум одна цифра',
  'Не менее 8 символов'
] as const;

export const passwordRuleMet = (value: string | null, index: number): boolean =>
  [/[a-z]/.test(value ?? ''), /[A-Z]/.test(value ?? ''), /\d/.test(value ?? ''), (value ?? '').length >= 8][index];

export const passwordRuleIcon = (value: string | null, index: number): string =>
  'ti ' + (passwordRuleMet(value, index) ? 'ti-circle-check' : value ? 'ti-circle-x' : 'ti-point');

/** Контент между тегами extra-password для режимов rules/header. Общий для render и Source. */
export function passwordTemplateContent(mode: PasswordArgs['templateMode']): string {
  if (mode === 'header') {
    return '\n  <ng-template extraPasswordHeader><div class="font-semibold mb-2">Требования к паролю</div></ng-template>\n  <ng-template extraPasswordFooter><small>Не используйте пароль от других сервисов.</small></ng-template>\n';
  }
  if (mode === 'rules') {
    const items = PASSWORD_RULE_LABELS.map(
      (label, i) =>
        `      <li class="p-password-rule" [class.p-password-rule--success]="ruleMet(control.value, ${i})" [class.p-password-rule--danger]="!!control.value && !ruleMet(control.value, ${i})"><i [class]="ruleIcon(control.value, ${i})" aria-hidden="true"></i><span>${label}</span></li>`
    ).join('\n');
    return `\n  <ng-template extraPasswordFooter>\n    <div class="p-password-rules-divider" role="separator"></div>\n    <ul class="p-password-rules">\n${items}\n    </ul>\n  </ng-template>\n`;
  }
  return '';
}

function passwordAttributes(a: PasswordArgs): string[] {
  const parts: string[] = [];

  if (a.showFeedback === false) parts.push('[showFeedback]="false"');
  if (a.showMaskToggle) parts.push('[showMaskToggle]="true"');
  if (a.placeholder) parts.push(`placeholder="${escapeAttribute(a.placeholder)}"`);
  if (a.size && a.size !== 'base') parts.push(`size="${escapeAttribute(a.size)}"`);
  if (a.variant && a.variant !== 'outlined') parts.push(`variant="${escapeAttribute(a.variant)}"`);
  if (a.fluid) parts.push('[fluid]="true"');
  if (a.label) parts.push(`label="${escapeAttribute(a.label)}"`);
  if (a.labelPosition && a.labelPosition !== 'top') {
    parts.push(`labelPosition="${escapeAttribute(a.labelPosition)}"`);
  }
  if (a.floatLabel) parts.push('[floatLabel]="true"');
  if (a.caption) parts.push(`caption="${escapeAttribute(a.caption)}"`);
  if (a.captionSeverity && a.captionSeverity !== 'base') {
    parts.push(`captionSeverity="${escapeAttribute(a.captionSeverity)}"`);
  }
  if (a.requiredMark) parts.push('[requiredMark]="true"');
  if (a.clearable) parts.push('[clearable]="true"');
  if (a.info) parts.push(`info="${escapeAttribute(a.info)}"`);
  if (a.promptLabel && a.promptLabel !== 'Введите пароль') {
    parts.push(`promptLabel="${escapeAttribute(a.promptLabel)}"`);
  }
  if (a.weakLabel && a.weakLabel !== 'Слабый') parts.push(`weakLabel="${escapeAttribute(a.weakLabel)}"`);
  if (a.mediumLabel && a.mediumLabel !== 'Средний') parts.push(`mediumLabel="${escapeAttribute(a.mediumLabel)}"`);
  if (a.strongLabel && a.strongLabel !== 'Надёжный') parts.push(`strongLabel="${escapeAttribute(a.strongLabel)}"`);
  if (a.inputStyleClass) parts.push(`inputStyleClass="${escapeAttribute(a.inputStyleClass)}"`);
  if (a.ariaLabel) parts.push(`ariaLabel="${escapeAttribute(a.ariaLabel)}"`);
  if (a.ariaLabelledBy) parts.push(`ariaLabelledBy="${escapeAttribute(a.ariaLabelledBy)}"`);
  if (a.appendTo && a.appendTo !== 'body') parts.push(`appendTo="${escapeAttribute(a.appendTo)}"`);
  if (a.autofocus) parts.push('[autofocus]="true"');
  // У компонента required по умолчанию true, поэтому отключение нужно выписывать явно.
  parts.push(`[required]="${!!a.required}"`);
  if (a.name) parts.push(`name="${escapeAttribute(a.name)}"`);
  if (a.autocomplete) parts.push(`autocomplete="${escapeAttribute(a.autocomplete)}"`);
  if (a.maxLength != null) parts.push(`[maxLength]="${a.maxLength}"`);
  if (a.tabindex != null) parts.push(`[tabindex]="${a.tabindex}"`);
  if (a.readonly) parts.push('[readonly]="true"');

  return parts;
}

/** invalid и disabled живут во FormControl, поэтому попадают в инициализацию контрола. */
function controlInitializer(a: PasswordArgs): string {
  const value = escapeString(a.invalid ? '' : (a.value ?? ''));
  const initial = a.disabled ? `{ value: ${value}, disabled: true }` : value;
  return `new FormControl(${initial}${a.invalid ? ', Validators.required' : ''})`;
}

const RULES_METHODS = [
  '',
  '  ruleMet(value: string | null, index: number): boolean {',
  "    return [/[a-z]/.test(value ?? ''), /[A-Z]/.test(value ?? ''), /\\d/.test(value ?? ''), (value ?? '').length >= 8][index];",
  '  }',
  '',
  '  ruleIcon(value: string | null, index: number): string {',
  "    return 'ti ' + (this.ruleMet(value, index) ? 'ti-circle-check' : value ? 'ti-circle-x' : 'ti-point');",
  '  }'
].join('\n');

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildPasswordSource(args: PasswordArgs, { selector, className }: PasswordSourceOptions): string {
  const mode = args.templateMode ?? 'none';
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const kitImports =
    mode === 'header'
      ? 'ExtraPasswordComponent, ExtraPasswordHeaderDirective, ExtraPasswordFooterDirective'
      : mode === 'rules'
        ? 'ExtraPasswordComponent, ExtraPasswordFooterDirective'
        : 'ExtraPasswordComponent';
  const attributes = [
    '[formControl]="control"',
    ...passwordAttributes(args),
    '(onFocus)="onFocus($event)"',
    '(onBlur)="onBlur($event)"',
    '(onClear)="onClear()"'
  ].map((attribute) => '      ' + attribute);
  const template = `    <extra-password\n${attributes.join('\n')}\n    >${passwordTemplateContent(mode)}</extra-password>`;
  const touchedBlock = args.invalid ? `\n\n  constructor() {\n    this.control.markAsTouched();\n  }` : '';
  const rulesBlock = mode === 'rules' ? `\n${RULES_METHODS}` : '';

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import { ${kitImports} } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [${kitImports}, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = ${controlInitializer(args)};${touchedBlock}

  onFocus(event: Event): void {}

  onBlur(event: Event): void {}

  onClear(): void {}
${rulesBlock}
`;
}

export const passwordSourceTransform =
  (options: PasswordSourceOptions) =>
  (_code: string, context: { args: PasswordArgs }): string =>
    buildPasswordSource(context.args, options);
