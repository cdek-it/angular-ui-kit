import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraRatingComponent,
  ExtraRatingRateEvent,
  ExtraRatingSize,
  ExtraRatingVariant
} from '../../../../lib/components/rating/rating.component';
import { RatingArgs, ratingSourceTransform } from './rating-source';

const template = `
<extra-rating
  [formControl]="control"
  [stars]="stars"
  [readonly]="readonly"
  [autofocus]="autofocus"
  [size]="size"
  [variant]="variant"
  [showLabels]="showLabels"
  [labelMin]="labelMin"
  [labelMax]="labelMax"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  (onRate)="onRate.emit($event)"
  (onClear)="onClear.emit()"
  (onFocus)="onFocus.emit($event)"
  (onBlur)="onBlur.emit($event)"
></extra-rating>
`;

@Component({
  selector: 'app-rating-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraRatingComponent, ReactiveFormsModule],
  template
})
export class RatingDefaultComponent implements OnChanges {
  @Input() stars = 5;
  @Input() readonly = false;
  @Input() autofocus = false;
  @Input() size: ExtraRatingSize = 'small';
  @Input() variant: ExtraRatingVariant = 'interactive';
  @Input() showLabels = false;
  @Input() labelMin: string | undefined;
  @Input() labelMax: string | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  /** disabled у ExtraRatingComponent не публичный @Input, он приходит через ControlValueAccessor. */
  @Input() disabled = false;
  @Input() value: number | null = null;

  @Output() onRate = new EventEmitter<ExtraRatingRateEvent>();
  @Output() onClear = new EventEmitter<void>();
  @Output() onFocus = new EventEmitter<FocusEvent>();
  @Output() onBlur = new EventEmitter<FocusEvent>();

  readonly control = new FormControl<number | null>(null);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.control.setValue(this.value);
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
  }
}

const NAMES = [
  'stars',
  'readonly',
  'autofocus',
  'size',
  'variant',
  'showLabels',
  'labelMin',
  'labelMax',
  'ariaLabel',
  'ariaLabelledBy',
  'disabled',
  'value'
];

export const ratingRender = (args: RatingArgs) => ({
  props: args,
  template: `<app-rating-default
${NAMES.map((name) => `  [${name}]="${name}"`).join('\n')}
  (onRate)="onRate($event)"
  (onClear)="onClear()"
  (onFocus)="onFocus($event)"
  (onBlur)="onBlur($event)"
></app-rating-default>`
});

export const ratingSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: ratingSourceTransform({ selector, className })
});

export const Default: StoryObj<RatingArgs> = {
  args: {},
  render: (args) => ratingRender(args),
  parameters: {
    docs: {
      description: { story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.' },
      source: ratingSource('app-rating-default', 'RatingDefaultComponent')
    }
  }
};
