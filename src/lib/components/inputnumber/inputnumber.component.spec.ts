import { Component, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideExtraThemes } from '../../providers/theme-preset';
import { ExtraInputNumberButtonLayout, ExtraInputNumberComponent } from './inputnumber.component';

@Component({
  imports: [ReactiveFormsModule, ExtraInputNumberComponent],
  template: `<extra-input-number
    [formControl]="control"
    label="Amount"
    [clearable]="true"
    [showButtons]="true"
    [buttonLayout]="buttonLayout"
    [floatLabel]="floatLabel"
    [min]="min"
    [max]="max"
    [tabindex]="tabindex"
  />`
})
class ReactiveHost {
  control = new FormControl<number | null>(null);
  min: number | undefined;
  max: number | undefined;
  tabindex: number | undefined;
  buttonLayout: ExtraInputNumberButtonLayout = 'horizontal';
  floatLabel = false;
}

@Component({
  imports: [FormsModule, ExtraInputNumberComponent],
  template: `<extra-input-number [(ngModel)]="value" label="Amount" />`
})
class NgModelHost {
  value: number | null = null;
}

const field = (element: HTMLElement): HTMLInputElement => element.querySelector('input')!;
const enter = (input: HTMLInputElement, value: string): void => {
  input.focus();
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

describe('ExtraInputNumberComponent: формы и очистка', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideExtraThemes()] })
  );

  it('внешние значения и disabled обновляют OnPush-представление', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    const control = fixture.componentInstance.control;
    const input = field(fixture.nativeElement);
    expect(input.getAttribute('tabindex')).toBe('0');
    for (const value of [42, 0, null]) {
      control.setValue(value);
      await fixture.whenStable();
      expect(input.value).toBe(value === null ? '' : String(value));
    }
    control.disable();
    await fixture.whenStable();
    expect(input.disabled).toBeTrue();
    expect(input.getAttribute('tabindex')).toBe('-1');
    control.enable();
    await fixture.whenStable();
    expect(input.disabled).toBeFalse();
    expect(input.getAttribute('tabindex')).toBe('0');
    fixture.componentInstance.tabindex = 3;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(input.getAttribute('tabindex')).toBe('3');
  });

  it('отклоняет значение выше max и приводит значение ниже min к границе при blur', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    fixture.componentInstance.min = 5;
    fixture.componentInstance.max = 10;
    await fixture.whenStable();
    const input = field(fixture.nativeElement);
    fixture.componentInstance.control.setValue(9);
    await fixture.whenStable();
    enter(input, '20');
    input.blur();
    await fixture.whenStable();
    expect(input.value).toBe('9');
    expect(fixture.componentInstance.control.value).toBe(9);
    enter(input, '1');
    input.blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(5);
    expect(fixture.componentInstance.control.touched).toBeTrue();
  });

  it('нулевое значение очищается мышью и клавиатурой с возвратом фокуса', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    for (const key of [null, 'Enter', ' ']) {
      fixture.componentInstance.control.setValue(0);
      await fixture.whenStable();
      const clear: HTMLElement = fixture.nativeElement.querySelector('p-inputicon.extra-inputnumber-clear');
      expect(clear.getAttribute('aria-label')).toBe('Очистить поле');
      expect(clear.getAttribute('role')).toBe('button');
      expect(clear.tabIndex).toBe(0);
      clear.focus();
      if (key === null) {
        clear.click();
      } else {
        const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
        clear.dispatchEvent(event);
        if (key === ' ') expect(event.defaultPrevented).toBeTrue();
      }
      await fixture.whenStable();
      expect(fixture.componentInstance.control.value).toBeNull();
      expect(field(fixture.nativeElement).value).toBe('');
      expect(fixture.nativeElement.querySelector('.extra-inputnumber-clear')).toBeNull();
      expect(document.activeElement).toBe(field(fixture.nativeElement));
    }
  });

  it('FloatLabel поднимается при фокусе пустого поля и возвращается после очистки и blur', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    const host = fixture.componentInstance;
    host.floatLabel = true;
    await fixture.whenStable();
    const input = field(fixture.nativeElement);
    const label: HTMLLabelElement = fixture.nativeElement.querySelector('label');
    label.style.transition = 'none';
    const position = () => label.getBoundingClientRect().top - input.getBoundingClientRect().top;
    const fontSize = () => getComputedStyle(label).fontSize;

    const restingPosition = position();
    expect(fontSize()).toBe('14px');

    input.focus();
    await fixture.whenStable();
    const raisedPosition = position();
    expect(raisedPosition).toBeLessThan(restingPosition);
    expect(fontSize()).toBe('12px');

    host.control.setValue(42);
    await fixture.whenStable();
    input.blur();
    await fixture.whenStable();
    expect(position()).toBeCloseTo(raisedPosition, 1);
    expect(fontSize()).toBe('12px');

    input.focus();
    host.control.reset();
    await fixture.whenStable();
    expect(position()).toBeCloseTo(raisedPosition, 1);
    expect(fontSize()).toBe('12px');

    input.blur();
    await fixture.whenStable();
    expect(position()).toBeCloseTo(restingPosition, 1);
    expect(fontSize()).toBe('14px');
  });

  it('FloatLabel остаётся внутри поля при вертикальном расположении кнопок', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    const host = fixture.componentInstance;
    host.floatLabel = true;
    await fixture.whenStable();
    const input = field(fixture.nativeElement);
    const label: HTMLLabelElement = fixture.nativeElement.querySelector('label');
    label.style.transition = 'none';

    for (const value of [null, 42]) {
      host.buttonLayout = 'horizontal';
      host.control.setValue(value);
      fixture.changeDetectorRef.markForCheck();
      await fixture.whenStable();
      const offset = label.getBoundingClientRect().top - input.getBoundingClientRect().top;

      host.buttonLayout = 'vertical';
      fixture.changeDetectorRef.markForCheck();
      await fixture.whenStable();
      const inputRect = input.getBoundingClientRect();
      const labelRect = label.getBoundingClientRect();
      expect(labelRect.top - inputRect.top).toBeCloseTo(offset, 1);
      expect(labelRect.top).toBeGreaterThanOrEqual(inputRect.top);
      expect(labelRect.bottom).toBeLessThanOrEqual(inputRect.bottom);

      if (value !== null) {
        const clear: HTMLElement = fixture.nativeElement.querySelector('.extra-inputnumber-clear');
        const clearRect = clear.getBoundingClientRect();
        expect(clearRect.top).toBeGreaterThanOrEqual(inputRect.top);
        expect(clearRect.bottom).toBeLessThanOrEqual(inputRect.bottom);
      }
    }
  });

  it('иконка очистки располагается внутри поля при любом расположении кнопок', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    const host = fixture.componentInstance;
    host.control.setValue(42);
    for (const layout of ['stacked', 'horizontal', 'vertical'] as const) {
      host.buttonLayout = layout;
      fixture.changeDetectorRef.markForCheck();
      await fixture.whenStable();

      const input = field(fixture.nativeElement);
      const clear: HTMLElement = fixture.nativeElement.querySelector('p-inputicon.extra-inputnumber-clear');
      const inputRect = input.getBoundingClientRect();
      const clearRect = clear.getBoundingClientRect();
      expect(clearRect.left).toBeGreaterThanOrEqual(inputRect.left);
      expect(clearRect.right).toBeLessThanOrEqual(inputRect.right);
      expect(clearRect.top + clearRect.height / 2).toBeCloseTo(inputRect.top + inputRect.height / 2, 1);
      expect(clearRect.left).toBeGreaterThanOrEqual(inputRect.right - parseFloat(getComputedStyle(input).paddingRight));
    }
  });

  it('ngModel поддерживает ввод и внешнее обновление', async () => {
    const fixture = TestBed.createComponent(NgModelHost);
    await fixture.whenStable();
    const input = field(fixture.nativeElement);
    enter(input, '23');
    input.blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.value).toBe(23);
    fixture.componentInstance.value = 42;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(input.value).toBe('42');
  });

  it('модель не получает повторное изменение при совпадающих native/input событиях', async () => {
    const fixture = TestBed.createComponent(ExtraInputNumberComponent);
    const changes: Array<number | null> = [];
    fixture.componentInstance.registerOnChange((value) => changes.push(value));
    await fixture.whenStable();
    const event = { value: 42, formattedValue: '42', originalEvent: new Event('input') };
    fixture.componentInstance.handleModelChange(42);
    fixture.componentInstance.handleInput(event);
    expect(changes).toEqual([42]);
    fixture.componentInstance.handleClear();
    expect(changes).toEqual([42, null]);
  });
});

@Component({
  imports: [ExtraInputNumberComponent, ReactiveFormsModule],
  template: `
    <extra-input-number
      [formControl]="control"
      [label]="label"
      [showButtons]="true"
      [min]="min"
      [max]="max"
      [locale]="locale"
      [maxFractionDigits]="2"
      [suffix]="suffix"
      (onInput)="onInput($event.value)"
    />
  `
})
class NumberHost {
  control = new FormControl<number | null>(null);
  label = '';
  min?: number;
  max?: number;
  locale = 'en-US';
  suffix?: string;
  onInput = jasmine.createSpy('onInput');
}

describe('ExtraInputNumberComponent bounds', () => {
  let fixture: ComponentFixture<NumberHost>;
  let host: NumberHost;
  let input: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [NumberHost], providers: [provideZonelessChangeDetection()] });
    fixture = TestBed.createComponent(NumberHost);
    host = fixture.componentInstance;
  });

  async function render(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    input = fixture.nativeElement.querySelector('input');
  }

  function type(char: string): void {
    input.dispatchEvent(
      new KeyboardEvent('keypress', { key: char, keyCode: char.charCodeAt(0), bubbles: true, cancelable: true })
    );
  }

  function paste(text: string): void {
    const clipboardData = new DataTransfer();
    clipboardData.setData('text/plain', text);
    input.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
  }

  it('accepts max and ignores a further digit without changing the DOM, form or selection', async () => {
    host.max = 12;
    await render();
    const changes = jasmine.createSpy('valueChanges');
    host.control.valueChanges.subscribe(changes);
    type('1');
    type('2');
    type('3');

    expect(input.value).toBe('12');
    expect(input.selectionStart).toBe(2);
    expect(input.getAttribute('aria-valuenow')).toBe('12');
    expect(host.control.value).toBe(12);
    expect(changes.calls.allArgs()).toEqual([[1], [12]]);
    expect(host.onInput.calls.allArgs()).toEqual([[1], [12]]);
  });

  it('shows a hint when a max is exceeded, keeps the form value and clears the hint', async () => {
    host.max = 12;
    host.label = 'Number';
    await render();
    type('1');
    type('2');
    type('3');
    fixture.detectChanges();

    expect(input.value).toBe('12');
    expect(host.control.value).toBe(12);
    expect(fixture.nativeElement.querySelector('.extra-inputnumber-hint')?.textContent.trim()).toBe(
      'Максимальное значение 12'
    );

    host.control.setValue(5);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.extra-inputnumber-hint')).toBeNull();
  });

  it('rejects a pasted value below min and shows a hint', async () => {
    host.min = 10;
    host.label = 'Number';
    await render();
    paste('5');
    fixture.detectChanges();

    expect(input.value).toBe('');
    expect(host.control.value).toBeNull();
    expect(fixture.nativeElement.querySelector('.extra-inputnumber-hint')?.textContent.trim()).toBe(
      'Минимальное значение 10'
    );
  });

  it('checks a localized paste and preserves the selection for the next replacement', async () => {
    host.max = 1500.5;
    host.locale = 'ru-RU';
    host.suffix = ' кг';
    await render();
    paste('1 200,2 кг');
    expect(host.control.value).toBe(1200.2);
    host.onInput.calls.reset();
    input.select();
    const initial = input.value;
    paste('1 500,51 кг');

    expect(input.value).toBe(initial);
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(initial.length);
    expect(host.onInput).not.toHaveBeenCalled();
    paste('1 500,50 кг');
    expect(host.control.value).toBe(1500.5);
    expect(host.onInput).toHaveBeenCalledOnceWith(1500.5);
  });

  it('uses the current max, including zero, and allows clearing the input', async () => {
    host.max = 0;
    await render();
    type('1');
    expect(input.value).toBe('');
    expect(host.control.value).toBeNull();
    type('0');
    expect(host.control.value).toBe(0);
    host.max = undefined;
    await render();
    input.select();
    type('8');
    expect(host.control.value).toBe(8);
    input.select();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true }));
    expect(host.control.value).toBeNull();
  });

  it('keeps the first digit in the field and sends only the completed in-range value to the form', async () => {
    host.min = 10;
    host.max = 15;
    await render();
    const changes: (number | null)[] = [];
    host.control.valueChanges.subscribe((value) => changes.push(value));

    input.focus();
    type('1');
    await render();
    expect(input.value).toBe('1');
    expect(host.control.value).toBeNull();
    expect(changes).toEqual([]);

    type('1');
    expect(host.control.value).toBe(11);
    input.blur();
    expect(input.value).toBe('11');
    expect(changes).toEqual([11]);
  });

  for (const finish of ['blur', 'Enter', 'Tab']) {
    it(`commits min once on ${finish} when the draft is below min`, async () => {
      host.min = 10;
      host.max = 15;
      host.control.setValue(13);
      await render();
      const changes: (number | null)[] = [];
      host.control.valueChanges.subscribe((value) => changes.push(value));

      input.focus();
      input.select();
      type('1');
      await render();
      expect(input.value).toBe('1');
      expect(host.control.value).toBe(13);
      expect(changes).toEqual([]);

      if (finish === 'blur') input.blur();
      else input.dispatchEvent(new KeyboardEvent('keydown', { key: finish, bubbles: true }));
      expect(input.value).toBe('10');
      expect(host.control.value).toBe(10);
      input.blur();
      expect(host.control.touched).toBeTrue();
      expect(changes).toEqual([10]);
    });
  }

  it('accepts a user draft when min is lowered during editing', async () => {
    host.min = 10;
    await render();
    input.focus();
    type('1');
    expect(host.control.value).toBeNull();

    host.min = 1;
    await render();
    input.blur();
    expect(input.value).toBe('1');
    expect(host.control.value).toBe(1);
  });

  it('discards a draft when the form writes its previous value back', async () => {
    host.min = 10;
    host.control.setValue(12);
    await render();
    input.focus();
    input.select();
    type('1');
    expect(input.value).toBe('1');

    host.control.setValue(12, { emitEvent: false });
    host.min = 1;
    await render();
    input.blur();
    expect(input.value).toBe('12');
    expect(host.control.value).toBe(12);
  });

  it('stops button repeat when the form disables the input during a decrement', async () => {
    host.control.setValue(1);
    host.min = 0;
    await render();
    const decrement: HTMLButtonElement = fixture.nativeElement.querySelector('.p-inputnumber-decrement-button');
    host.control.valueChanges.subscribe((value) => {
      if (value === 0) host.control.disable({ emitEvent: false });
    });

    jasmine.clock().install();
    try {
      decrement.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      expect(host.control.disabled).toBeTrue();
      decrement.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
      host.control.enable({ emitEvent: false });
      host.control.setValue(5);
      fixture.detectChanges();
      jasmine.clock().tick(1000);
      expect(host.control.value).toBe(5);
      expect(input.value).toBe('5');
    } finally {
      jasmine.clock().uninstall();
    }
  });

  it('reflects the disabled state of the outer form control', async () => {
    host.control.disable();
    await render();
    expect(input.disabled).toBeTrue();
    host.control.enable();
    await render();
    expect(input.disabled).toBeFalse();
  });

  it('keeps a cleared draft empty with updateOn blur', async () => {
    host.min = 10;
    host.control = new FormControl<number | null>(12, { updateOn: 'blur' });
    await render();
    const changes: (number | null)[] = [];
    host.control.valueChanges.subscribe((value) => changes.push(value));

    input.focus();
    input.select();
    type('1');
    input.select();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true }));
    expect(host.control.value).toBe(12);
    input.blur();
    expect(input.value).toBe('');
    expect(changes).toEqual([null]);
  });

  it('checks the result of a partial replacement and of deleting a minus sign', async () => {
    host.max = 20;
    await render();
    paste('-25');
    input.setSelectionRange(0, 1);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
    expect(input.value).toBe('-25');
    expect(host.control.value).toBe(-25);
    input.setSelectionRange(1, 2);
    type('1');
    expect(host.control.value).toBe(-15);
    input.setSelectionRange(0, 1);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true, cancelable: true }));
    expect(host.control.value).toBe(15);
    input.setSelectionRange(0, 1);
    paste('2');
    expect(input.value).toBe('15');
    expect(host.control.value).toBe(15);
  });

  it('blocks native beforeinput and restores the accepted value for non-cancelable input', async () => {
    host.max = 10;
    await render();
    type('9');
    host.onInput.calls.reset();
    input.setSelectionRange(1, 1);
    const edit = new InputEvent('beforeinput', { inputType: 'insertText', data: '1', bubbles: true, cancelable: true });
    input.dispatchEvent(edit);
    expect(edit.defaultPrevented).toBeTrue();

    input.dispatchEvent(new InputEvent('beforeinput', { inputType: 'insertReplacementText', bubbles: true }));
    input.value = '91';
    input.dispatchEvent(new InputEvent('input', { inputType: 'insertReplacementText', bubbles: true }));
    expect(input.value).toBe('9');
    expect(host.control.value).toBe(9);
    expect(host.onInput).not.toHaveBeenCalled();
  });
});
