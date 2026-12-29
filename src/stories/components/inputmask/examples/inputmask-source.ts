import type { ExtraInputMaskComponent } from '../../../../lib/components/inputmask/inputmask.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';

export type InputMaskArgs = Omit<
  Partial<ExtraInputMaskComponent>,
  'onComplete' | 'onInput' | 'onClear' | 'onFocus' | 'onBlur'
> & {
  disabled: boolean;
  invalid: boolean;
  value: string;
  captionSeverity: ExtraCaptionSeverity;
  onComplete: () => void;
  onInput: (event: Event) => void;
  onClear: () => void;
  onFocus: (event: Event) => void;
  onBlur: (event: Event) => void;
};

export interface InputMaskSourceOptions {
  selector: string;
  className: string;
  /** Обернуть поле в контейнер 600px (сториз Fluid). */
  withContainer?: boolean;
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

function inputmaskAttributes(a: InputMaskArgs): string[] {
  const parts = ['[formControl]="control"'];
  for (const name of [
    'mask',
    'placeholder',
    'label',
    'caption',
    'info',
    'slotChar',
    'characterPattern',
    'name',
    'ariaLabel',
    'ariaLabelledBy'
  ] as const) {
    if (a[name] != null && a[name] !== '') parts.push(`${name}="${escapeAttribute(a[name])}"`);
  }
  if (a.labelPosition && a.labelPosition !== 'top') parts.push(`labelPosition="${a.labelPosition}"`);
  if (a.captionSeverity && a.captionSeverity !== 'base') parts.push(`captionSeverity="${a.captionSeverity}"`);
  if (a.size && a.size !== 'base') parts.push(`size="${a.size}"`);
  for (const name of [
    'floatLabel',
    'clearable',
    'unmask',
    'readonly',
    'fluid',
    'required',
    'autofocus',
    'keepBuffer'
  ] as const) {
    if (a[name]) parts.push(`[${name}]="${a[name]}"`);
  }
  if (a.autoClear === false) parts.push('[autoClear]="false"');
  if (a.tabindex != null) parts.push(`[tabindex]="${a.tabindex}"`);
  parts.push(
    '(onComplete)="onComplete()"',
    '(onInput)="onInput($event)"',
    '(onClear)="onClear()"',
    '(onFocus)="onFocus($event)"',
    '(onBlur)="onBlur($event)"'
  );
  return parts;
}

/** invalid и disabled живут во FormControl, поэтому попадают в инициализацию контрола. */
function controlInitializer(a: InputMaskArgs): string {
  const value = escapeString(a.invalid ? '' : (a.value ?? ''));
  const initial = a.disabled ? `{ value: ${value}, disabled: true }` : value;
  return `new FormControl(${initial}${a.invalid ? ', Validators.required' : ''})`;
}

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildInputMaskSource(
  args: InputMaskArgs,
  { selector, className, withContainer = false }: InputMaskSourceOptions
): string {
  const formImports = args.invalid
    ? 'FormControl, ReactiveFormsModule, Validators'
    : 'FormControl, ReactiveFormsModule';
  const attributes = inputmaskAttributes(args).map((attribute) => '      ' + attribute);
  const field = `    <extra-input-mask\n${attributes.join('\n')}\n    ></extra-input-mask>`;
  const template = withContainer
    ? '    <!-- поле растягивается по ширине этого контейнера -->\n    <div style="width: 600px">\n' +
      field
        .split('\n')
        .map((line) => '  ' + line)
        .join('\n') +
      '\n    </div>'
    : field;

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${formImports} } from '@angular/forms';
import { ExtraInputMaskComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputMaskComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = ${controlInitializer(args)};

  onComplete(): void {}

  onInput(event: Event): void {}

  onClear(): void {}

  onFocus(event: Event): void {}

  onBlur(event: Event): void {}
}
`;
}

export const inputmaskSourceTransform =
  (options: InputMaskSourceOptions) =>
  (_code: string, context: { args: InputMaskArgs }): string =>
    buildInputMaskSource(context.args, options);
