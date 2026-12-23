import type { ExtraRatingComponent, ExtraRatingRateEvent } from '../../../../lib/components/rating/rating.component';

export type RatingArgs = Omit<Partial<ExtraRatingComponent>, 'onRate' | 'onClear' | 'onFocus' | 'onBlur'> & {
  disabled: boolean;
  value: number | null;
  onRate: (event: ExtraRatingRateEvent) => void;
  onClear: () => void;
  onFocus: (event: FocusEvent) => void;
  onBlur: (event: FocusEvent) => void;
};

const DEFAULTS: Partial<Record<keyof RatingArgs, unknown>> = {
  stars: 5,
  size: 'small',
  area: 'compact'
};

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

/** Собирает HTML-сниппет компонента из текущих значений Controls. */
export function buildRatingSource(args: RatingArgs): string {
  const attributes = ['[formControl]="control"'];
  if (args.stars != null && args.stars !== DEFAULTS.stars) attributes.push(`[stars]="${args.stars}"`);
  for (const name of ['autofocus', 'showLabels'] as const) {
    if (args[name]) attributes.push(`[${name}]="true"`);
  }
  for (const name of ['size', 'area', 'labelMin', 'labelMax', 'ariaLabel', 'ariaLabelledBy'] as const) {
    const value = args[name];
    if (value != null && value !== DEFAULTS[name]) {
      attributes.push(`${name}="${escapeAttribute(value)}"`);
    }
  }
  attributes.push(
    '(onRate)="onRate($event)"',
    '(onClear)="onClear()"',
    '(onFocus)="onFocus($event)"',
    '(onBlur)="onBlur($event)"'
  );
  return `<extra-rating\n${attributes.map((attribute) => `  ${attribute}`).join('\n')}\n></extra-rating>`;
}

export const ratingSource = () => ({
  language: 'html',
  transform: (_code: string, context: { args: RatingArgs }): string => buildRatingSource(context.args)
});
