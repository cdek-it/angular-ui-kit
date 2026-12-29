import { FormControl, ValidationErrors } from '@angular/forms';

export const TEXTAREA_TEMPLATE = `<extra-textarea
  [formControl]="control"
  [placeholder]="placeholder"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [caption]="caption"
  [info]="info"
  [clearable]="clearable"
  [resizable]="resizable"
  [size]="size"
  [readonly]="readonly"
  [fluid]="fluid"
  [autoResize]="autoResize"
  [rows]="rows"
  [cols]="cols"
  [autofocus]="autofocus"
  [required]="required"
  [name]="name"
  [autocomplete]="autocomplete"
  [maxLength]="maxLength"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [tabindex]="tabindex"
></extra-textarea>`;

const alwaysInvalid = (): ValidationErrors => ({ storyInvalid: true });

export function textareaExampleRender(args: Record<string, any>, initialValue = '', template = TEXTAREA_TEMPLATE) {
  const control = new FormControl(
    { value: initialValue, disabled: !!args['disabled'] },
    args['invalid'] ? [alwaysInvalid] : []
  );
  if (args['invalid']) control.markAsTouched();
  const { invalid, ...rest } = args;
  return {
    props: { ...rest, control },
    template
  };
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

export function textareaSnippet(args: Record<string, unknown>): string {
  const parts = ['[formControl]="control"'];
  if (args['placeholder']) parts.push(`placeholder="${escapeAttribute(args['placeholder'])}"`);
  if (args['label']) parts.push(`label="${escapeAttribute(args['label'])}"`);
  if (args['labelPosition'] && args['labelPosition'] !== 'top') parts.push(`labelPosition="${args['labelPosition']}"`);
  if (args['floatLabel']) parts.push('[floatLabel]="true"');
  if (args['caption']) parts.push(`caption="${escapeAttribute(args['caption'])}"`);
  if (args['info']) parts.push(`info="${escapeAttribute(args['info'])}"`);
  if (args['clearable']) parts.push('[clearable]="true"');
  if (args['resizable'] === false) parts.push('[resizable]="false"');
  if (args['size'] && args['size'] !== 'base') parts.push(`size="${args['size']}"`);
  if (args['readonly']) parts.push('[readonly]="true"');
  if (args['fluid']) parts.push('[fluid]="true"');
  if (args['autoResize']) parts.push('[autoResize]="true"');
  if (args['rows'] != null && args['rows'] !== 3) parts.push(`[rows]="${args['rows']}"`);
  if (args['cols'] != null) parts.push(`[cols]="${args['cols']}"`);
  if (args['autofocus']) parts.push('[autofocus]="true"');
  if (args['required']) parts.push('[required]="true"');
  for (const name of ['name', 'autocomplete', 'ariaLabel', 'ariaLabelledBy']) {
    if (args[name]) parts.push(`${name}="${escapeAttribute(args[name])}"`);
  }
  if (args['maxLength'] != null) parts.push(`[maxLength]="${args['maxLength']}"`);
  if (args['tabindex'] != null) parts.push(`[tabindex]="${args['tabindex']}"`);
  return '<extra-textarea\n  ' + parts.join('\n  ') + '\n></extra-textarea>';
}

export const textareaSource = {
  language: 'html',
  transform: (_code: string, context: { args: Record<string, unknown> }) => textareaSnippet(context.args)
};
