import { Directive, inject, Injectable, Input, OnChanges, signal } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { InputNumber } from 'primeng/inputnumber';

/** Состояние подсказки о выходе за min/max; читается обёрткой компонента. */
@Injectable()
export class InputNumberRangeState {
  readonly hint = signal<string | null>(null);
  readonly invalid = signal(false);

  set(hint: string | null): void {
    this.hint.set(hint);
    this.invalid.set(hint != null);
  }
}

@Directive({
  selector: 'p-inputNumber[extraInputNumberBounds][formControl]',
  host: {
    '(beforeinput)': 'onBeforeInput($event)',
    '(input)': 'onNativeInput()'
  }
})
export class InputNumberBoundsDirective implements ControlValueAccessor, OnChanges {
  @Input() min?: number;
  @Input() max?: number;

  private readonly inputNumber = inject(InputNumber);
  private readonly rangeState = inject(InputNumberRangeState);
  private textBeforeInput?: string;
  private pendingNumber?: number;
  private rangeError = false;
  private onChange: (value: number | null) => void = () => {};

  constructor() {
    // Внутренний контрол получает значения PrimeNG через проверку границ.
    inject(NgControl, { self: true }).valueAccessor = this;

    // PrimeNG передаёт в updateValue уже готовый текст после правки.
    const updateValue = this.inputNumber.updateValue.bind(this.inputNumber);
    this.inputNumber.updateValue = (event, text, insertedText, operation) => {
      if (this.exceedsMax(text)) {
        this.showHint();
        return;
      }
      // Вставка ниже min отклоняется целиком: набранный префикс мог бы стать валидным.
      if (this.isPaste(event, insertedText) && this.exceedsMin(text)) {
        this.showHint();
        return;
      }
      this.clearHint();
      updateValue(event, text, insertedText, operation);
    };
  }

  ngOnChanges(): void {
    // Новые границы могут разрешить уже набранное число.
    if (this.pendingNumber !== undefined) this.propagateValue(this.pendingNumber);
    if (this.rangeError) this.showHint();
  }

  writeValue(value: number | null): void {
    const hadDraft = this.pendingNumber !== undefined;
    this.pendingNumber = undefined;
    this.clearHint();
    this.inputNumber.writeValue(value);
    if (hadDraft && this.inputNumber.input) {
      // Программная запись может вернуть прежнее значение до следующего рендера.
      this.inputNumber.input.nativeElement.value = this.inputNumber.formattedValue();
    }
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
    this.inputNumber.registerOnChange((value: number | '-' | null) => this.propagateValue(value));
  }

  registerOnTouched(fn: () => void): void {
    this.inputNumber.registerOnTouched(fn);
  }

  setDisabledState(disabled: boolean): void {
    // После блокировки PrimeNG уже не останавливает автоповтор по mouseup/keyup.
    if (disabled) this.inputNumber.clearTimer();
    this.inputNumber.setDisabledState(disabled);
  }

  private propagateValue(value: number | '-' | null): void {
    if (typeof value === 'number' && this.max != null && value > this.max) {
      this.pendingNumber = value;
      this.showHint();
      return;
    }
    if (typeof value === 'number' && this.min != null && value < this.min) {
      this.pendingNumber = value;
      this.clearHint();
      return;
    }

    this.pendingNumber = undefined;
    this.clearHint();
    if (value !== '-') this.onChange(value);
  }

  protected onBeforeInput(event: InputEvent): void {
    const input = this.inputNumber.input.nativeElement;
    const next = textAfterInsertion(input, event);
    if (event.cancelable && next != null) {
      const value = this.inputNumber.parseValue(next);
      if (typeof value === 'number' && this.max != null && value > this.max) {
        event.preventDefault();
        this.showHint();
      } else if (typeof value === 'number' && this.isPasteInput(event) && this.min != null && value < this.min) {
        event.preventDefault();
        this.showHint();
      } else {
        this.clearHint();
      }
    }
    this.textBeforeInput = event.defaultPrevented ? undefined : input.value;
  }

  protected onNativeInput(): void {
    const input = this.inputNumber.input.nativeElement;
    if (this.exceedsMax(input.value)) {
      // При автозаполнении браузер может пропустить beforeinput.
      input.value = this.textBeforeInput ?? this.inputNumber.formattedValue();
      this.showHint();
    } else {
      this.clearHint();
    }
    this.textBeforeInput = undefined;
  }

  private exceedsMax(text: string | null | undefined): boolean {
    if (this.max == null || text == null) return false;
    const value = this.inputNumber.parseValue(text);
    return typeof value === 'number' && value > this.max;
  }

  private exceedsMin(text: string | null | undefined): boolean {
    if (this.min == null || text == null) return false;
    const value = this.inputNumber.parseValue(text);
    return typeof value === 'number' && value < this.min;
  }

  private isPaste(event: unknown, insertedText?: string | null): boolean {
    return (event as Event | undefined)?.type === 'paste' || this.isPasteInput(insertedText);
  }

  private isPasteInput(value: InputEvent | string | null | undefined): boolean {
    return typeof value === 'string'
      ? value.length > 1
      : !!value?.inputType && ['insertFromPaste', 'insertFromDrop'].includes(value.inputType);
  }

  private showHint(): void {
    this.rangeError = true;
    const hint =
      this.min != null && this.max != null
        ? `Введите значение от ${this.min} до ${this.max}`
        : this.max != null
          ? `Максимальное значение ${this.max}`
          : this.min != null
            ? `Минимальное значение ${this.min}`
            : null;
    this.rangeState.set(hint);
  }

  private clearHint(): void {
    if (!this.rangeError) return;
    this.rangeError = false;
    this.rangeState.set(null);
  }
}

function textAfterInsertion(input: HTMLInputElement, event: InputEvent): string | null {
  const insertedText = event.data ?? event.dataTransfer?.getData('text/plain');
  if (insertedText == null) return null;

  // Введённый текст заменяет текущее выделение.
  const { value, selectionStart, selectionEnd } = input;
  const before = value.slice(0, selectionStart ?? value.length);
  const after = value.slice(selectionEnd ?? value.length);
  return before + insertedText + after;
}
