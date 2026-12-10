import { Directive, inject, Input, OnChanges } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { InputNumber } from 'primeng/inputnumber';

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
  private textBeforeInput?: string;
  private pendingNumber?: number;
  private onChange: (value: number | null) => void = () => {};

  constructor() {
    // Внутренний контрол получает значения PrimeNG через проверку границ.
    inject(NgControl, { self: true }).valueAccessor = this;

    // PrimeNG передаёт в updateValue уже готовый текст после правки.
    const updateValue = this.inputNumber.updateValue.bind(this.inputNumber);
    this.inputNumber.updateValue = (event, text, insertedText, operation) => {
      if (!this.exceedsMax(text)) {
        updateValue(event, text, insertedText, operation);
      }
    };
  }

  ngOnChanges(): void {
    // Новые границы могут разрешить уже набранное число.
    if (this.pendingNumber !== undefined) this.propagateValue(this.pendingNumber);
  }

  writeValue(value: number | null): void {
    const hadDraft = this.pendingNumber !== undefined;
    this.pendingNumber = undefined;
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
    if (
      typeof value === 'number' &&
      ((this.min != null && value < this.min) || (this.max != null && value > this.max))
    ) {
      this.pendingNumber = value;
      return;
    }

    this.pendingNumber = undefined;
    if (value !== '-') this.onChange(value);
  }

  protected onBeforeInput(event: InputEvent): void {
    if (this.max == null) return;

    const input = this.inputNumber.input.nativeElement;
    if (event.cancelable && this.exceedsMax(textAfterInsertion(input, event))) {
      event.preventDefault();
    }
    this.textBeforeInput = event.defaultPrevented ? undefined : input.value;
  }

  protected onNativeInput(): void {
    const input = this.inputNumber.input.nativeElement;
    if (this.exceedsMax(input.value)) {
      // При автозаполнении браузер может пропустить beforeinput.
      input.value = this.textBeforeInput ?? this.inputNumber.formattedValue();
    }
    this.textBeforeInput = undefined;
  }

  private exceedsMax(text: string | null | undefined): boolean {
    if (this.max == null || text == null) return false;

    // Парсер PrimeNG учитывает локаль, префикс и суффикс.
    const value = this.inputNumber.parseValue(text);
    return typeof value === 'number' && value > this.max;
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
