import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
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

  it('clamp min/max при blur возвращает ограниченное значение во внешнюю форму', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    fixture.componentInstance.min = 5;
    fixture.componentInstance.max = 10;
    await fixture.whenStable();
    const input = field(fixture.nativeElement);
    enter(input, '20');
    input.blur();
    await fixture.whenStable();
    expect(input.value).toBe('10');
    expect(fixture.componentInstance.control.value).toBe(10);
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
