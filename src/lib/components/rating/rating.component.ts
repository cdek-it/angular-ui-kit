import {
  AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  forwardRef,
  HostListener,
  inject,
  Injector,
  Input,
  OnChanges,
  Output,
  PLATFORM_ID,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, NgControl, NgModel } from '@angular/forms';
import type { Translation } from 'primeng/api';
import { PrimeNG } from 'primeng/config';
import { Rating } from 'primeng/rating';
import { RU_TRANSLATION } from '@cdek-it/angular-ui-kit/providers';

export type ExtraRatingValue = number | null;
export type ExtraRatingSize = 'small' | 'base' | 'large';
export type ExtraRatingArea = 'compact' | 'extended';

export interface ExtraRatingRateEvent {
  value: number;
  originalEvent: Event;
}

@Component({
  selector: 'extra-rating',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Rating, FormsModule],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => ExtraRatingComponent), multi: true }],
  template: `
    <div
      class="extra-rating"
      [class]="'extra-rating--' + size"
      [class.extra-rating--extended]="area === 'extended'"
      [class.extra-rating--keyboard-focus]="keyboardFocus"
    >
      <div class="extra-rating-row">
        @for (count of [stars]; track count) {
          <p-rating
            [ngModel]="modelValue"
            [ngModelOptions]="{ standalone: true }"
            (ngModelChange)="handleChange($event)"
            [stars]="count"
            [disabled]="disabled"
            [autofocus]="false"
            [pt]="ratingPt"
            (onRate)="handleRate($event)"
            (onFocus)="onFocus.emit($event)"
            (onBlur)="handleBlur($event)"
            (keydown)="handleKeydown($event)"
            (pointerover)="handleHover($event)"
            (pointerleave)="hoverValue = 0"
          >
            <ng-template #onicon let-index let-iconClass="class">
              <i
                [class]="iconClass + ' ti ti-star-filled'"
                [class.extra-rating-preview]="hoverValue >= index"
                aria-hidden="true"
              ></i>
            </ng-template>
            <ng-template #officon let-index let-iconClass="class">
              <i
                [class]="iconClass + ' ti ti-star'"
                [class.extra-rating-preview]="hoverValue >= index"
                aria-hidden="true"
              ></i>
            </ng-template>
          </p-rating>
        }
      </div>
      @if (showLabels) {
        <div class="extra-rating-labels">
          <span>{{ resolvedLabelMin }}</span>
          <span>{{ resolvedLabelMax }}</span>
        </div>
      }
    </div>
  `
})
export class ExtraRatingComponent implements ControlValueAccessor, OnChanges, AfterViewInit {
  @Input() stars = 5;
  @Input({ transform: booleanAttribute }) autofocus = false;
  @Input() size: ExtraRatingSize = 'small';
  @Input() area: ExtraRatingArea = 'compact';
  @Input({ transform: booleanAttribute }) showLabels = false;
  @Input() labelMin: string | undefined = undefined;
  @Input() labelMax: string | undefined = undefined;
  @Input() ariaLabel: string | undefined = undefined;
  @Input() ariaLabelledBy: string | undefined = undefined;

  @Output() onRate = new EventEmitter<ExtraRatingRateEvent>();
  @Output() onClear = new EventEmitter<void>();
  @Output() onFocus = new EventEmitter<FocusEvent>();
  @Output() onBlur = new EventEmitter<FocusEvent>();

  @ViewChild(Rating, { read: ElementRef }) private rating?: ElementRef<HTMLElement>;
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly injector = inject(Injector);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly primeng = inject(PrimeNG);
  private readonly translation = toSignal<Translation, Translation>(this.primeng.translationObserver, {
    initialValue: this.primeng.translation
  });
  disabled = false;
  modelValue: ExtraRatingValue = null;
  protected hoverValue = 0;
  protected keyboardFocus = false;
  private hoverOrigin: { x: number; y: number } | null = null;
  private hoverLocked = false;
  private onChange: (value: ExtraRatingValue) => void = () => {};
  private onTouched: () => void = () => {};

  ngAfterViewInit(): void {
    if (!this.isBrowser || !this.autofocus || this.disabled) return;
    const control = this.injector.get(NgControl, null, { self: true });
    if (control instanceof NgModel && booleanAttribute(control.isDisabled)) return;

    // NgModel может ещё не передать исходное значение в writeValue.
    const value = control instanceof NgModel ? control.model : this.modelValue;
    const inputs = this.rating?.nativeElement.querySelectorAll<HTMLInputElement>('input[type="radio"]');
    (inputs?.[(value ?? 1) - 1] ?? inputs?.[0])?.focus();
  }

  protected get resolvedLabelMin(): string {
    return this.labelMin ?? this.translation().ratingLabelMin ?? RU_TRANSLATION.ratingLabelMin;
  }

  protected get resolvedLabelMax(): string {
    return this.labelMax ?? this.translation().ratingLabelMax ?? RU_TRANSLATION.ratingLabelMax;
  }

  get ratingPt() {
    const translation = this.translation();
    const ariaLabel =
      this.ariaLabel ?? (this.ariaLabelledBy ? undefined : (translation.aria?.rating ?? RU_TRANSLATION.aria.rating));
    return {
      root: {
        role: 'radiogroup',
        'aria-label': ariaLabel || undefined,
        'aria-labelledby': this.ariaLabelledBy || undefined,
        'aria-disabled': this.disabled || undefined
      },
      hiddenOptionInput: { tabindex: this.disabled ? -1 : undefined }
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['stars'] || changes['area']) {
      this.hoverValue = 0;
    }
  }

  handleChange(value: ExtraRatingValue): void {
    if (this.disabled) return;
    this.modelValue = value;
    this.onChange(value);
  }

  handleRate(event: { value: ExtraRatingValue; originalEvent: Event }): void {
    if (this.disabled) return;
    if (event.value === null) this.onClear.emit();
    else this.onRate.emit({ value: event.value, originalEvent: event.originalEvent });
  }

  handleBlur(event: FocusEvent): void {
    this.onTouched();
    this.onBlur.emit(event);
  }

  @HostListener('document:keydown', ['$event'])
  protected handleDocumentKeydown(event: KeyboardEvent): void {
    if (event.key === 'Tab' && !event.altKey && !event.ctrlKey && !event.metaKey) {
      this.keyboardFocus = true;
    }
  }

  @HostListener('document:pointerdown')
  protected handleDocumentPointerdown(): void {
    this.keyboardFocus = false;
  }

  handleHover(event: PointerEvent): void {
    if (this.disabled || !(event.target instanceof Element)) return;
    // Браузер повторно присылает pointerover, когда разметка под неподвижным курсором
    // меняется после выбора с клавиатуры. Такой повтор не должен возвращать предпросмотр,
    // поэтому hover включается только при реальном смещении указателя.
    const moved =
      this.hoverOrigin === null || this.hoverOrigin.x !== event.clientX || this.hoverOrigin.y !== event.clientY;
    this.hoverOrigin = { x: event.clientX, y: event.clientY };
    if (this.hoverLocked && !moved) return;
    this.hoverLocked = false;
    const option = event.target.closest('.p-rating-option');
    if (option)
      this.hoverValue =
        Array.from(this.rating?.nativeElement.querySelectorAll('.p-rating-option') ?? []).indexOf(option) + 1;
  }

  handleKeydown(event: KeyboardEvent): void {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', ' ', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    if (this.disabled) return;
    this.hoverValue = 0;
    this.hoverLocked = true;
    const inputs = Array.from(
      this.rating?.nativeElement.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? []
    );
    if (!inputs.length) return;
    const current = Math.max(0, inputs.indexOf(event.target as HTMLInputElement));
    let next = current;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = inputs.length - 1;
    else if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (current + 1) % inputs.length;
    else if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = (current + inputs.length - 1) % inputs.length;
    const toggle = [' ', 'Enter'].includes(event.key) && this.modelValue === next + 1;
    const value = toggle ? null : next + 1;
    inputs[next].focus();
    this.handleChange(value);
    this.handleRate({ value, originalEvent: event });
  }

  writeValue(value: ExtraRatingValue): void {
    this.modelValue = value;
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: ExtraRatingValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.hoverValue = 0;
    this.keyboardFocus = false;
    this.cdr.markForCheck();
  }
}
