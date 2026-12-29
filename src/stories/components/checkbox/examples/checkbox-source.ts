const INPUTS = [
  'label',
  'labelPosition',
  'caption',
  'indeterminate',
  'readonly',
  'required',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex'
] as const;

const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

export function checkboxSnippet(args: Record<string, unknown>): string {
  const parts = ['[formControl]="control"'];
  for (const key of INPUTS) {
    const value = args[key];
    if (value === undefined) continue;
    if (typeof value === 'string') parts.push(key + '="' + escape(value) + '"');
    else parts.push('[' + key + ']="' + value + '"');
  }
  return '<extra-checkbox\n  ' + parts.join('\n  ') + '\n></extra-checkbox>';
}

export const checkboxSource = {
  language: 'html',
  transform: (_code: string, context: { args: Record<string, unknown> }) => checkboxSnippet(context.args)
};
