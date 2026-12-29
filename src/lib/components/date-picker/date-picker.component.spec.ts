import { Component, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { PrimeNG, providePrimeNG } from 'primeng/config';
import { RU_TRANSLATION } from '../../providers/prime-preset/locale/ru';
import { ExtraDatePickerComponent } from './date-picker.component';

const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const baseProviders = [provideZonelessChangeDetection(), provideNoopAnimations()];

@Component({
  imports: [ExtraDatePickerComponent, ReactiveFormsModule],
  template: '<extra-date-picker [formControl]="control" [required]="required" />'
})
class DatePickerFormHost {
  control = new FormControl<Date | null>(null);
  required = false;
}

@Component({
  imports: [ExtraDatePickerComponent, ReactiveFormsModule],
  template: '<form [formGroup]="form"><extra-date-picker formControlName="date" /></form>'
})
class DatePickerNamedFormHost {
  form = new FormGroup({ date: new FormControl<Date | null>(null) });
}

describe('ExtraDatePickerComponent: валидация формы', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: baseProviders }));

  it('проверяет обязательность через валидатор Angular', async () => {
    const fixture = TestBed.createComponent(DatePickerFormHost);
    fixture.componentInstance.required = true;
    await fixture.whenStable();
    const control = fixture.componentInstance.control;

    expect(control.hasError('required')).toBeTrue();
    control.setValue(new Date(2026, 11, 21));
    await fixture.whenStable();
    expect(control.valid).toBeTrue();
  });

  it('обновляет aria-invalid при изменении ошибок и состояния touched внешнего контрола', async () => {
    const fixture = TestBed.createComponent(DatePickerFormHost);
    await fixture.whenStable();
    const control = fixture.componentInstance.control;
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input.p-datepicker-input');

    control.setErrors({ custom: true });
    await fixture.whenStable();
    expect(input.hasAttribute('aria-invalid')).toBeFalse();

    control.markAsTouched();
    await fixture.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');

    control.setErrors(null);
    await fixture.whenStable();
    expect(input.hasAttribute('aria-invalid')).toBeFalse();

    control.setErrors({ custom: true });
    await fixture.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });

  it('обновляет невалидность поля с formControlName', async () => {
    const fixture = TestBed.createComponent(DatePickerNamedFormHost);
    await fixture.whenStable();
    const control = fixture.componentInstance.form.controls.date;
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input.p-datepicker-input');

    control.markAsTouched();
    control.setErrors({ custom: true });
    await fixture.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');

    control.setErrors(null);
    await fixture.whenStable();
    expect(input.hasAttribute('aria-invalid')).toBeFalse();
  });

  it('учитывает ошибки нового FormControl при замене контрола', async () => {
    const fixture = TestBed.createComponent(DatePickerFormHost);
    await fixture.whenStable();
    const original = fixture.componentInstance.control;
    fixture.componentInstance.control = new FormControl<Date | null>(null);
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();

    const control = fixture.componentInstance.control;
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input.p-datepicker-input');
    original.markAsTouched();
    original.setErrors({ custom: true });
    await fixture.whenStable();
    expect(input.hasAttribute('aria-invalid')).toBeFalse();

    control.markAsTouched();
    control.setErrors({ custom: true });
    await fixture.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });
});

describe('ExtraDatePickerComponent: локализация', () => {
  let fixture: ComponentFixture<ExtraDatePickerComponent>;
  let component: ExtraDatePickerComponent;

  const createInline = async (inputs: Record<string, unknown> = {}): Promise<void> => {
    fixture = TestBed.createComponent(ExtraDatePickerComponent);
    component = fixture.componentInstance;
    Object.entries({ inline: true, ...inputs }).forEach(([name, value]) => fixture.componentRef.setInput(name, value));
    await fixture.whenStable();
  };

  const timeInputs = (of: ComponentFixture<ExtraDatePickerComponent> = fixture): HTMLInputElement[] =>
    Array.from<HTMLInputElement>(of.nativeElement.querySelectorAll('.p-datepicker-time-input'));

  const headerMonth = (): string =>
    fixture.nativeElement.querySelector('.p-datepicker-month-select .p-select-label')?.textContent?.trim() ?? '';

  const navLabels = (): (string | null)[] =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.p-datepicker-custom-header button')).map((el) =>
      el.getAttribute('aria-label')
    );

  const timeLabels = (): string[] =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.p-datepicker-time-label')).map(
      (el) => el.textContent?.trim() ?? ''
    );

  describe('с RU_TRANSLATION', () => {
    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [ExtraDatePickerComponent],
        providers: [...baseProviders, providePrimeNG({ translation: RU_TRANSLATION })]
      });
    });

    it('показывает в шапке месяц из перевода PrimeNG', async () => {
      await createInline();

      // value — индекс месяца: его ждёт DatePicker.createMonths, и он не должен зависеть от языка
      expect(component.months).toEqual(RU_TRANSLATION.monthNames!.map((name, value) => ({ name, value })));
      expect(headerMonth()).toBe(RU_TRANSLATION.monthNames![component.dpCurrentMonth]);
    });

    it('перерисовывает месяц в шапке при смене перевода в рантайме', async () => {
      await createInline();

      TestBed.inject(PrimeNG).setTranslation({ monthNames: EN_MONTHS });
      await fixture.whenStable();

      expect(headerMonth()).toBe(EN_MONTHS[component.dpCurrentMonth]);
    });

    it('подписывает кнопки навигации для скринридера из перевода PrimeNG', async () => {
      await createInline();

      expect(navLabels()).toEqual([RU_TRANSLATION.prevMonth, RU_TRANSLATION.nextMonth]);
    });

    it('обновляет подписи кнопок навигации при смене перевода в рантайме', async () => {
      await createInline();

      TestBed.inject(PrimeNG).setTranslation({ prevMonth: 'Previous Month', nextMonth: 'Next Month' });
      await fixture.whenStable();

      expect(navLabels()).toEqual(['Previous Month', 'Next Month']);
    });

    it('в режиме выбора месяца кнопки навигации листают год — и подписаны так же', async () => {
      await createInline({ view: 'month' });

      expect(navLabels()).toEqual([RU_TRANSLATION.prevYear, RU_TRANSLATION.nextYear]);
    });
  });

  it('без настроенного перевода берёт английские месяцы PrimeNG, а не зашитые русские', async () => {
    TestBed.configureTestingModule({
      imports: [ExtraDatePickerComponent],
      providers: baseProviders
    });
    await createInline();

    expect(headerMonth()).toBe(EN_MONTHS[component.dpCurrentMonth]);
  });

  describe('подписи блока времени', () => {
    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [ExtraDatePickerComponent],
        providers: baseProviders
      });
    });

    it('по умолчанию русские', async () => {
      await createInline({ showTime: true });

      expect(timeLabels()).toEqual(['Часы', 'Минуты']);
    });

    it('заменяются через hourLabel и minuteLabel', async () => {
      await createInline({ showTime: true });

      fixture.componentRef.setInput('hourLabel', 'Hours');
      fixture.componentRef.setInput('minuteLabel', 'Minutes');
      await fixture.whenStable();

      expect(timeLabels()).toEqual(['Hours', 'Minutes']);
    });

    it('связаны с полями ввода, чтобы скринридер называл поле', async () => {
      await createInline({ showTime: true });

      expect(timeInputs().map((input) => input.labels?.[0]?.textContent?.trim())).toEqual(['Часы', 'Минуты']);
    });

    it('не пересекаются по id между экземплярами на одной странице', async () => {
      await createInline({ showTime: true });
      const first = fixture;
      await createInline({ showTime: true });

      const ids = [first, fixture].flatMap((f) => timeInputs(f).map((input) => input.id));

      expect(new Set(ids).size).toBe(4);
    });
  });
});
