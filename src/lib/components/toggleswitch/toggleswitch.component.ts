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
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  FormsModule,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControl,
  ValidationErrors,
  Validator,
  Validators
} from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';
import { ToggleSwitch, ToggleSwitchChangeEvent } from 'primeng/toggleswitch';
import { Subscription } from 'rxjs';

export type ExtraToggleSwitchLabelPosition = 'right' | 'left';

export interface ExtraToggleSwitchChangeEvent {
  checked: boolean;
  originalEvent: Event;
}

let nextInputId = 0;

@Component({
  selector: 'extra-toggleswitch',
  standalone: true,
  imports: [ToggleSwitch, FormsModule, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    style: 'display: contents',
    '[class.extra-toggleswitch-loading]': 'loading',
    '(focusin)': 'handleFocus($event)',
    '(focusout)': 'handleBlur($event)'
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ExtraToggleSwitchComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => ExtraToggleSwitchComponent),
      multi: true
    }
  ],
  template: `
    @if (label || caption) {
      <div class="extra-toggleswitch" [class.extra-toggleswitch--left]="labelPosition === 'left'">
        <ng-container [ngTemplateOutlet]="fieldTpl" />
        <div class="extra-toggleswitch-body">
          @if (label) {
            <label class="toggleswitch-label" [class.toggleswitch-label--disabled]="disabled" [for]="inputId">{{
              label
            }}</label>
          }
          @if (caption) {
            <div class="toggleswitch-caption" [class.toggleswitch-caption--disabled]="disabled">{{ caption }}</div>
          }
        </div>
      </div>
    } @else {
      <ng-container [ngTemplateOutlet]="fieldTpl" />
    }

    <ng-template #fieldTpl>
      <p-toggleswitch
        [(ngModel)]="modelValue"
        [disabled]="disabled"
        [readonly]="readonly || loading"
        [invalid]="invalid"
        [inputId]="inputId"
        [ariaLabel]="ariaLabel"
        [ariaLabelledBy]="ariaLabelledBy"
        [autofocus]="autofocus"
        [tabindex]="tabindex ?? 0"
        [attr.aria-busy]="loading ? 'true' : null"
        (click)="handleClick($event)"
        (onChange)="onChangeHandler($event)"
      >
        <ng-template #handle>
          @if (loading) {
            <svg class="extra-toggleswitch-spinner" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <circle cx="6" cy="6" r="5.25" pathLength="100" />
            </svg>
          }
        </ng-template>
      </p-toggleswitch>
    </ng-template>
  `
})
export class ExtraToggleSwitchComponent implements ControlValueAccessor, OnInit, OnChanges, OnDestroy, Validator {
  private readonly _injector = inject(Injector);
  private readonly _cdr = inject(ChangeDetectorRef);
  private _ngControl: NgControl | null = null;
  private _statusSub?: Subscription;

  @Input() label = '';
  @Input() labelPosition: ExtraToggleSwitchLabelPosition = 'right';
  @Input() caption = '';
  /** Доступное имя, когда свитч используется без label/caption. */
  @Input() ariaLabel: string | undefined = undefined;
  @Input() ariaLabelledBy: string | undefined = undefined;
  @Input({ transform: booleanAttribute }) autofocus = false;
  @Input() tabindex: number | undefined = undefined;
  @Input({ transform: booleanAttribute }) readonly = false;
  /** Состояние загрузки: переключение заблокировано, рядом с ручкой крутится индикатор. */
  @Input({ transform: booleanAttribute }) loading = false;
  /** Поле обязательно для заполнения (должно быть включено); в Angular работает как NG_VALIDATORS-валидатор. */
  @Input({ transform: booleanAttribute }) required = false;

  private _onValidatorChange: () => void = () => {};

  /** NG_VALIDATORS: `[required]="true"` делает контрол невалидным, пока свитч не включён. */
  validate(control: AbstractControl): ValidationErrors | null {
    return this.required ? Validators.requiredTrue(control) : null;
  }

  registerOnValidatorChange(fn: () => void): void {
    this._onValidatorChange = fn;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['required']) this._onValidatorChange();
  }

  @Output() onChange = new EventEmitter<ExtraToggleSwitchChangeEvent>();
  @Output() onFocus = new EventEmitter<Event>();
  @Output() onBlur = new EventEmitter<Event>();

  /** Уникальный id поля для связи label ↔ input. */
  readonly inputId = `extra-toggleswitch-${nextInputId++}`;

  disabled = false;
  modelValue = false;

  get invalid(): boolean {
    return this._ngControl?.invalid ?? false;
  }

  private _onChange: (value: boolean) => void = () => {};
  private _onTouched: () => void = () => {};

  ngOnInit(): void {
    this._ngControl = this._injector.get(NgControl, null, { self: true, optional: true });
    this._statusSub = this._ngControl?.statusChanges?.subscribe(() => this._cdr.markForCheck());
  }

  ngOnDestroy(): void {
    this._statusSub?.unsubscribe();
  }

  /** У p-toggleswitch нет output'ов фокуса — ловим всплывающие focusin/focusout на хосте. */
  handleFocus(event: FocusEvent): void {
    this.onFocus.emit(event);
  }

  handleBlur(event: FocusEvent): void {
    this._onTouched();
    this.onBlur.emit(event);
  }

  /** PrimeNG блокирует изменение модели, а нативный checkbox требует отмены действия браузера. */
  handleClick(event: MouseEvent): void {
    if (this.readonly || this.loading) event.preventDefault();
  }

  onChangeHandler(event: ToggleSwitchChangeEvent): void {
    const checked = !!event.checked;
    this.modelValue = checked;
    this._onChange(checked);
    this._onTouched();
    this.onChange.emit({ checked, originalEvent: event.originalEvent as Event });
  }

  writeValue(value: boolean): void {
    this.modelValue = !!value;
    this._cdr.markForCheck();
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this._onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this._onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this._cdr.markForCheck();
  }
}
