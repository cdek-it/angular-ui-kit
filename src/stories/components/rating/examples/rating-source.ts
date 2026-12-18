import type { ExtraRatingComponent, ExtraRatingRateEvent } from '../../../../lib/components/rating/rating.component';

export type RatingArgs = Omit<Partial<ExtraRatingComponent>, 'onRate' | 'onClear' | 'onFocus' | 'onBlur'> & {
  disabled: boolean;
  value: number | null;
  onRate: (event: ExtraRatingRateEvent) => void;
  onClear: () => void;
  onFocus: (event: FocusEvent) => void;
  onBlur: (event: FocusEvent) => void;
};

export interface RatingSourceOptions {
  selector: string;
  className: string;
}

const DEFAULTS: Partial<Record<keyof RatingArgs, unknown>> = {
  stars: 5,
  size: 'small',
  variant: 'interactive',
  labelMin: 'Неудобно',
  labelMax: 'Очень удобно',
  ariaLabel: 'Оценка'
};

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildRatingSource(args: RatingArgs, { selector, className }: RatingSourceOptions): string {
  const attributes = ['[formControl]="control"'];
  if (args.stars != null && args.stars !== DEFAULTS.stars) attributes.push(`[stars]="${args.stars}"`);
  for (const name of ['readonly', 'autofocus', 'showLabels'] as const) {
    if (args[name]) attributes.push(`[${name}]="true"`);
  }
  for (const name of ['size', 'variant', 'labelMin', 'labelMax', 'ariaLabel', 'ariaLabelledBy'] as const) {
    const value = args[name];
    if (value != null && value !== '' && value !== DEFAULTS[name]) {
      attributes.push(`${name}="${escapeAttribute(value)}"`);
    }
  }
  attributes.push(
    '(onRate)="onRate($event)"',
    '(onClear)="onClear()"',
    '(onFocus)="onFocus($event)"',
    '(onBlur)="onBlur($event)"'
  );
  const template =
    '    <extra-rating\n' + attributes.map((attribute) => '      ' + attribute).join('\n') + '\n    ></extra-rating>';
  const value = args.value ?? null;
  const initial = args.disabled ? `{ value: ${value}, disabled: true }` : String(value);

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraRatingComponent, ExtraRatingRateEvent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraRatingComponent, ReactiveFormsModule],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  control = new FormControl<number | null>(${initial});

  onRate(event: ExtraRatingRateEvent): void {}

  onClear(): void {}

  onFocus(event: FocusEvent): void {}

  onBlur(event: FocusEvent): void {}
}
`;
}

export const ratingSourceTransform =
  (options: RatingSourceOptions) =>
  (_code: string, context: { args: RatingArgs }): string =>
    buildRatingSource(context.args, options);
