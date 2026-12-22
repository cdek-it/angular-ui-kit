import { ExtraButtonComponent } from '../../../../lib/components/button/button.component';

export type ButtonArgs = ExtraButtonComponent & {
  onClick?: (event: MouseEvent) => void;
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
};

export const BUTTON_INPUTS = [
  'label',
  'severity',
  'variant',
  'size',
  'icon',
  'iconPosition',
  'iconOnly',
  'rounded',
  'fluid',
  'disabled',
  'loading',
  'showBadge',
  'badge',
  'badgeSeverity',
  'ariaLabel',
  'autofocus',
  'tabindex'
] as const;
export type ButtonRenderArgs = Partial<
  Pick<ButtonArgs, (typeof BUTTON_INPUTS)[number] | 'onClick' | 'onFocus' | 'onBlur'>
>;
export const BUTTON_DEFAULTS: ButtonRenderArgs = {
  label: '',
  severity: 'base',
  variant: 'primary',
  size: 'base',
  icon: '',
  iconPosition: 'left',
  iconOnly: false,
  rounded: false,
  fluid: false,
  disabled: false,
  loading: false,
  showBadge: false,
  badge: '',
  badgeSeverity: null,
  autofocus: false
};

export const buttonSource = (args: ButtonRenderArgs): string => {
  const parts: string[] = [];
  for (const key of BUTTON_INPUTS) {
    const value = args[key] ?? BUTTON_DEFAULTS[key];
    if (value === undefined || value === BUTTON_DEFAULTS[key]) continue;
    if (typeof value === 'boolean' || typeof value === 'number') parts.push('[' + key + ']="' + value + '"');
    else
      parts.push(
        key + '="' + String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;') + '"'
      );
  }
  return '<extra-button' + (parts.length ? '\n  ' + parts.join('\n  ') : '') + '\n></extra-button>';
};

export const renderButton = (args: ButtonRenderArgs) => {
  const events = [
    args.onClick ? '(click)="onClick($event)"' : '',
    args.onFocus ? '(focus)="onFocus($event)"' : '',
    args.onBlur ? '(blur)="onBlur($event)"' : ''
  ].filter(Boolean);
  return {
    props: { ...args, ...Object.fromEntries(BUTTON_INPUTS.map((key) => [key, args[key] ?? BUTTON_DEFAULTS[key]])) },
    template:
      '<extra-button ' +
      BUTTON_INPUTS.map((key) => '[' + key + ']="' + key + '"').join(' ') +
      (events.length ? ' ' + events.join(' ') : '') +
      '></extra-button>'
  };
};
