import {
  booleanAttribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  forwardRef,
  inject,
  Injector,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  ControlValueAccessor,
  FormControl,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validator,
  Validators
} from '@angular/forms';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { InputNumber } from 'primeng/inputnumber';
import { FloatLabel } from 'primeng/floatlabel';
import { SharedModule } from 'primeng/api';
import { ExtraTooltipDirective } from '@cdek-it/angular-ui-kit/components/tooltip';
import { ExtraCaptionComponent, ExtraCaptionSeverity } from '@cdek-it/angular-ui-kit/components/caption';
import { InputNumberBoundsDirective, InputNumberRangeState } from './inputnumber-bounds.directive';

export type ExtraInputNumberSize = 'small' | 'base' | 'large' | 'xlarge';
export type ExtraInputNumberButtonLayout = 'stacked' | 'horizontal' | 'vertical';
export type ExtraInputNumberLabelPosition = 'top' | 'left';
export type ExtraInputNumberMode = 'decimal' | 'currency';

export interface ExtraInputNumberInputEvent {
  value: number | null;
  formattedValue: string;
  originalEvent: Event;
}

let nextInputId = 0;

@Component({
  selector: 'extra-input-number',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    InputNumber,
    InputNumberBoundsDirective,
    SharedModule,
    ReactiveFormsModule,
    NgClass,
    NgTemplateOutlet,
    FloatLabel,
    ExtraCaptionComponent,
    ExtraTooltipDirective
  ],
  host: { style: 'display: contents' },
  providers: [
    InputNumberRangeState,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ExtraInputNumberComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => ExtraInputNumberComponent),
      multi: true
    }
  ],
  template: `
    <!-- Без label/caption поле не оборачиваем — сохраняем прежнюю DOM-структуру
         (важно для p-inputgroup, где input обязан быть прямым flex-элементом). -->
    @if (label || caption) {
      <div class="extra-inputnumber" [class.extra-inputnumber--left]="labelPosition === 'left'">
        @if (label && labelPosition === 'left' && !floatLabel) {
          <ng-container [ngTemplateOutlet]="labelTpl" />
        }
        <div class="extra-inputnumber-body">
          @if (label && labelPosition === 'top' && !floatLabel) {
            <ng-container [ngTemplateOutlet]="labelTpl" />
          }
          @if (floatLabel) {
            <p-floatlabel variant="in">
              <ng-container [ngTemplateOutlet]="fieldTpl" />
              @if (label) {
                <ng-container [ngTemplateOutlet]="labelTpl" />
              }
            </p-floatlabel>
          } @else {
            <ng-container [ngTemplateOutlet]="fieldTpl" />
          }
          @if (rangeState.hint()) {
            <div class="extra-inputnumber-hint" role="alert">{{ rangeState.hint() }}</div>
          }
          @if (caption) {
            <extra-caption [id]="captionId" [severity]="captionSeverity">{{ caption }}</extra-caption>
          }
        </div>
      </div>
    } @else {
      <ng-container [ngTemplateOutlet]="fieldTpl" />
    }

    <ng-template #labelTpl>
      <label class="extra-inputnumber-label" [for]="inputId">
        @if (required) {
          <span class="extra-inputnumber-required" aria-hidden="true">*</span>
        }
        {{ label }}
        @if (info) {
          <i class="extra-inputnumber-label-icon ti ti-info-circle" [extra-tooltip]="info"></i>
        }
      </label>
    </ng-template>

    <ng-template #fieldTpl>
      <p-inputNumber
        extraInputNumberBounds
        [attr.title]="rangeState.hint()"
        [ngClass]="sizeClass"
        [inputStyleClass]="inputSizeClass"
        [inputId]="inputId"
        [showButtons]="showButtons && !floatLabel"
        [buttonLayout]="buttonLayout"
        [mode]="mode"
        [currency]="currency"
        [locale]="locale"
        [placeholder]="placeholder || null"
        [invalid]="rangeInvalid"
        [readonly]="readonly"
        [name]="name ?? ''"
        [autocomplete]="autocomplete"
        [ariaLabel]="ariaLabel"
        [ariaLabelledBy]="ariaLabelledBy"
        [ariaDescribedBy]="caption ? captionId : null"
        [autofocus]="autofocus"
        [tabindex]="tabindex ?? (disabled ? -1 : 0)"
        [fluid]="fluid"
        [min]="min"
        [max]="max"
        [step]="step"
        [prefix]="prefix"
        [suffix]="suffix"
        [showClear]="clearable && !readonly"
        [minFractionDigits]="minFractionDigits"
        [maxFractionDigits]="maxFractionDigits"
        [useGrouping]="useGrouping"
        [incrementButtonIcon]="incrementButtonIcon"
        [decrementButtonIcon]="decrementButtonIcon"
        [formControl]="innerControl"
        (onInput)="emitInput($event)"
        (onClear)="onClear.emit()"
        (onBlur)="onTouched()"
      >
        @if (!incrementButtonIcon) {
          <ng-template pTemplate="incrementbuttonicon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </ng-template>
        }
        @if (!decrementButtonIcon) {
          <ng-template pTemplate="decrementbuttonicon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 12h14" />
            </svg>
          </ng-template>
        }
      </p-inputNumber>
    </ng-template>
  `
})
export class ExtraInputNumberComponent implements ControlValueAccessor, OnInit, OnChanges, Validator {
  private readonly _injector = inject(Injector);
  private readonly _cdr = inject(ChangeDetectorRef);
  readonly rangeState = inject(InputNumberRangeState);
  private _ngControl: NgControl | null = null;
  protected readonly innerControl = new FormControl<number | null>(null);

  constructor() {
    this.innerControl.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => this._onChange(value));
  }

  ngOnInit(): void {
    this._ngControl = this._injector.get(NgControl, null, { self: true, optional: true });
  }

  @Input() placeholder = '';
  @Input() label = '';
  @Input() labelPosition: ExtraInputNumberLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() clearable = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() size: ExtraInputNumberSize = 'base';
  @Input() showButtons = false;
  @Input() buttonLayout: ExtraInputNumberButtonLayout = 'stacked';
  @Input() mode: ExtraInputNumberMode = 'decimal';
  @Input() currency: string | undefined;
  @Input() locale: string | undefined;
  @Input() readonly = false;
  @Input() fluid = false;
  @Input() min: number | undefined;
  @Input() max: number | undefined;
  @Input() step = 1;
  @Input() prefix: string | undefined;
  @Input() suffix: string | undefined;
  @Input() minFractionDigits: number | undefined;
  @Input() maxFractionDigits: number | undefined;
  @Input() useGrouping = true;
  @Input() incrementButtonIcon: string | undefined;
  @Input() decrementButtonIcon: string | undefined;
  /** Поле обязательно для заполнения; в Angular работает как NG_VALIDATORS-валидатор. */
  @Input({ transform: booleanAttribute }) required = false;
  @Input() name: string | undefined = undefined;
  @Input() autocomplete: string | undefined = undefined;
  @Input() ariaLabel: string | undefined = undefined;
  @Input() ariaLabelledBy: string | undefined = undefined;
  @Input({ transform: booleanAttribute }) autofocus = false;
  @Input() tabindex: number | undefined = undefined;

  private _onValidatorChange: () => void = () => {};

  /** NG_VALIDATORS: `[required]="true"` делает контрол невалидным при пустом значении. */
  validate(control: AbstractControl): ValidationErrors | null {
    return this.required ? Validators.required(control) : null;
  }

  registerOnValidatorChange(fn: () => void): void {
    this._onValidatorChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['required']) this._onValidatorChange();
  }

  /** Уникальный id поля для связи label ↔ input. */
  readonly inputId = `extra-input-number-${nextInputId++}`;
  readonly captionId = `${this.inputId}-caption`;

  get disabled(): boolean {
    return this.innerControl.disabled;
  }

  get invalid(): boolean {
    return this._ngControl?.invalid ?? false;
  }

  /** Выход за min/max подсвечивает поле и показывает подсказку. */
  get rangeInvalid(): boolean {
    return this.invalid || this.rangeState.invalid();
  }

  get inputSizeClass(): string {
    if (this.size === 'small') return 'p-inputtext-sm';
    if (this.size === 'large' || this.size === 'xlarge') return 'p-inputtext-lg';
    return '';
  }

  get sizeClass(): Record<string, boolean> {
    return { 'p-inputnumber-xlg': this.size === 'xlarge' };
  }

  @Output() onInput = new EventEmitter<ExtraInputNumberInputEvent>();

  /** PrimeNG отдаёт formattedValue предыдущего шага — берём текст из самого поля. */
  emitInput(event: ExtraInputNumberInputEvent): void {
    const input = event.originalEvent?.target as HTMLInputElement | null;
    this.onInput.emit({ ...event, formattedValue: input?.value ?? event.formattedValue });
  }
  @Output() onClear = new EventEmitter<void>();

  private _onChange: (value: number | null) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: number | null): void {
    this.innerControl.setValue(value ?? null, { emitEvent: false });
    this._cdr.markForCheck();
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this._onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    if (isDisabled) this.innerControl.disable({ emitEvent: false });
    else this.innerControl.enable({ emitEvent: false });
    this._cdr.markForCheck();
  }
}
