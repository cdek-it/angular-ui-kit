import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PrimeNG } from 'primeng/config';
import { RU_TRANSLATION } from '../../providers/prime-preset/locale/ru';
import { provideExtraThemes } from '../../providers/theme-preset';
import { ExtraRatingArea, ExtraRatingComponent, ExtraRatingRateEvent } from './rating.component';

@Component({
  imports: [ReactiveFormsModule, ExtraRatingComponent],
  template: `<extra-rating
    [formControl]="control"
    [stars]="stars"
    [area]="area"
    [autofocus]="autofocus"
    (onRate)="rates.push($event)"
    (onClear)="clears = clears + 1"
  />`
})
class ReactiveHost {
  control = new FormControl<number | null>(null);
  stars = 5;
  autofocus = false;
  area: ExtraRatingArea = 'compact';
  rates: ExtraRatingRateEvent[] = [];
  clears = 0;
}

@Component({
  imports: [FormsModule, ExtraRatingComponent],
  template: `<extra-rating [(ngModel)]="value" [autofocus]="autofocus" [disabled]="disabled" />`
})
class NgModelHost {
  value: number | null = 2;
  autofocus = false;
  disabled = false;
}

@Component({
  imports: [ReactiveFormsModule, ExtraRatingComponent],
  template: `<form [formGroup]="form"><extra-rating formControlName="rating" /></form>`
})
class NamedHost {
  form = new FormGroup({ rating: new FormControl<number | null>(null, Validators.required) });
}

const options = (el: HTMLElement): HTMLElement[] => [...el.querySelectorAll<HTMLElement>('.p-rating-option')];
const inputs = (el: HTMLElement): HTMLInputElement[] => [...el.querySelectorAll<HTMLInputElement>('input')];
const key = (el: HTMLElement, value: string): void => {
  el.dispatchEvent(new KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true }));
};

describe('ExtraRatingComponent: формы и взаимодействия', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideExtraThemes()] })
  );

  it('берёт подписи и доступное имя из локализации и обновляет их при смене перевода', async () => {
    const fixture = TestBed.createComponent(ExtraRatingComponent);
    fixture.componentRef.setInput('showLabels', true);
    await fixture.whenStable();
    const labels = () =>
      Array.from(fixture.nativeElement.querySelectorAll('.extra-rating-labels span') as NodeListOf<HTMLElement>).map(
        (label) => label.textContent
      );
    const group = () => fixture.nativeElement.querySelector('[role="radiogroup"]');

    expect(labels()).toEqual([RU_TRANSLATION.ratingLabelMin, RU_TRANSLATION.ratingLabelMax]);
    expect(group().getAttribute('aria-label')).toBe(RU_TRANSLATION.aria.rating);
    expect(inputs(fixture.nativeElement)[0].getAttribute('aria-label')).toBe(RU_TRANSLATION.aria.star);
    expect(inputs(fixture.nativeElement)[1].getAttribute('aria-label')).toBe('Звёзд: 2');

    TestBed.inject(PrimeNG).setTranslation({
      ratingLabelMin: 'Difficult',
      ratingLabelMax: 'Very easy',
      aria: { ...RU_TRANSLATION.aria, rating: 'Rating', star: '1 star', stars: '{star} stars' }
    });
    await fixture.whenStable();

    expect(labels()).toEqual(['Difficult', 'Very easy']);
    expect(group().getAttribute('aria-label')).toBe('Rating');
    expect(inputs(fixture.nativeElement)[1].getAttribute('aria-label')).toBe('2 stars');
  });

  it('сохраняет явно заданные подписи и доступное имя при смене перевода', async () => {
    const fixture = TestBed.createComponent(ExtraRatingComponent);
    fixture.componentRef.setInput('showLabels', true);
    fixture.componentRef.setInput('labelMin', 'Custom min');
    fixture.componentRef.setInput('labelMax', '');
    fixture.componentRef.setInput('ariaLabel', 'Custom rating');
    await fixture.whenStable();

    TestBed.inject(PrimeNG).setTranslation({
      ratingLabelMin: 'Min',
      ratingLabelMax: 'Max',
      aria: { ...RU_TRANSLATION.aria, rating: 'Rating', star: '1 star', stars: '{star} stars' }
    });
    await fixture.whenStable();

    const labels = fixture.nativeElement.querySelectorAll('.extra-rating-labels span');
    expect(labels[0].textContent).toBe('Custom min');
    expect(labels[1].textContent).toBe('');
    const group = fixture.nativeElement.querySelector('[role="radiogroup"]');
    expect(group.getAttribute('aria-label')).toBe('Custom rating');
    expect(inputs(fixture.nativeElement)[1].getAttribute('aria-label')).toBe('2 stars');

    fixture.componentRef.setInput('ariaLabel', undefined);
    fixture.componentRef.setInput('ariaLabelledBy', 'external-label');
    await fixture.whenStable();
    expect(group.getAttribute('aria-label')).toBeNull();
    expect(group.getAttribute('aria-labelledby')).toBe('external-label');
  });

  it('autofocus выбирает звезду по модели reactive-формы до обновления checked внутреннего ngModel', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    fixture.componentInstance.autofocus = true;
    fixture.componentInstance.control.setValue(4);
    await fixture.whenStable();
    expect(document.activeElement).toBe(inputs(fixture.nativeElement)[3]);
    expect(fixture.componentInstance.rates).toEqual([]);
  });

  it('autofocus учитывает исходное значение внешнего ngModel', async () => {
    const fixture = TestBed.createComponent(NgModelHost);
    fixture.componentInstance.autofocus = true;
    await fixture.whenStable();
    expect(document.activeElement).toBe(inputs(fixture.nativeElement)[1]);
  });

  it('autofocus не фокусирует отключённый ngModel до передачи disabled в компонент', async () => {
    const fixture = TestBed.createComponent(NgModelHost);
    fixture.componentInstance.autofocus = true;
    fixture.componentInstance.disabled = true;
    await fixture.whenStable();
    expect(inputs(fixture.nativeElement).every((input) => input.disabled)).toBeTrue();
    expect(inputs(fixture.nativeElement)).not.toContain(document.activeElement as HTMLInputElement);
  });

  it('отражает setValue/reset и disable/enable в OnPush без событий пользователя', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    fixture.componentInstance.control.setValue(4);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.ti-star-filled').length).toBe(4);
    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(inputs(fixture.nativeElement).every((input) => input.disabled && input.tabIndex === -1)).toBeTrue();
    fixture.componentInstance.control.enable();
    fixture.componentInstance.control.reset();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.ti-star-filled').length).toBe(0);
    expect(fixture.componentInstance.rates).toEqual([]);
    expect(fixture.componentInstance.clears).toBe(0);
  });

  it('клик отправляет один rate с исходным событием, blur помечает touched', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    options(fixture.nativeElement)[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(3);
    expect(fixture.componentInstance.control.dirty).toBeTrue();
    expect(fixture.componentInstance.control.touched).toBeFalse();
    expect(fixture.componentInstance.rates.length).toBe(1);
    expect(fixture.componentInstance.rates[0].value).toBe(3);
    expect(fixture.componentInstance.rates[0].originalEvent instanceof MouseEvent).toBeTrue();
    inputs(fixture.nativeElement)[2].blur();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.touched).toBeTrue();
  });

  it('повторный клик очищает через onClear, не отправляя null в числовой onRate', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    fixture.componentInstance.control.setValue(3);
    await fixture.whenStable();
    options(fixture.nativeElement)[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBeNull();
    expect(fixture.componentInstance.clears).toBe(1);
    expect(fixture.componentInstance.rates).toEqual([]);
  });

  it('area="extended" остаётся редактируемым, disabled блокирует изменение', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    fixture.componentInstance.control.setValue(2);
    fixture.componentInstance.area = 'extended';
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    options(fixture.nativeElement)[4].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(5);

    fixture.componentInstance.control.setValue(2);
    fixture.componentInstance.control.disable();
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    options(fixture.nativeElement)[4].click();
    key(inputs(fixture.nativeElement)[0], 'End');
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(2);
    expect(inputs(fixture.nativeElement).every((input) => input.tabIndex === -1)).toBeTrue();
  });

  it('area="extended" включает класс расширенной области', async () => {
    const fixture = TestBed.createComponent(ExtraRatingComponent);
    await fixture.whenStable();
    const root = () => fixture.nativeElement.querySelector('.extra-rating');
    expect(root().classList).not.toContain('extra-rating--extended');
    fixture.componentRef.setInput('area', 'extended');
    await fixture.whenStable();
    expect(root().classList).toContain('extra-rating--extended');
  });

  it('включает кольцо фокуса только после Tab, а после указателя снимает', async () => {
    const fixture = TestBed.createComponent(ExtraRatingComponent);
    await fixture.whenStable();
    const root = () => fixture.nativeElement.querySelector('.extra-rating');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(root().classList).not.toContain('extra-rating--keyboard-focus');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    await fixture.whenStable();
    expect(root().classList).toContain('extra-rating--keyboard-focus');

    document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await fixture.whenStable();
    expect(root().classList).not.toContain('extra-rating--keyboard-focus');
  });

  it('Arrow/Home/End выбирают оценку, Space сбрасывает без двойных событий', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    inputs(fixture.nativeElement)[0].focus();
    key(inputs(fixture.nativeElement)[0], 'ArrowRight');
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(2);
    key(inputs(fixture.nativeElement)[1], 'End');
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(5);
    key(inputs(fixture.nativeElement)[4], 'Home');
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(1);
    key(inputs(fixture.nativeElement)[0], ' ');
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBeNull();
    expect(fixture.componentInstance.rates.map((event) => event.value)).toEqual([2, 5, 1]);
    expect(fixture.componentInstance.rates.every((event) => event.originalEvent instanceof KeyboardEvent)).toBeTrue();
    expect(fixture.componentInstance.clears).toBe(1);
  });

  it('динамический stars перестраивает PrimeNG и сохраняет внешнюю модель', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    fixture.componentInstance.control.setValue(4);
    await fixture.whenStable();
    fixture.componentInstance.stars = 7;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(options(fixture.nativeElement).length).toBe(7);
    expect(fixture.nativeElement.querySelectorAll('.ti-star-filled').length).toBe(4);
    expect(fixture.componentInstance.rates).toEqual([]);
    options(fixture.nativeElement)[6].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(7);
  });

  it('сбрасывает предпросмотр при изменении шкалы или area', async () => {
    const fixture = TestBed.createComponent(ExtraRatingComponent);
    await fixture.whenStable();
    const previewCount = () => fixture.nativeElement.querySelectorAll('.extra-rating-preview').length;

    options(fixture.nativeElement)[4].dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
    await fixture.whenStable();
    expect(previewCount()).toBe(5);

    fixture.componentRef.setInput('labelMin', 'Другая подпись');
    await fixture.whenStable();
    expect(previewCount()).toBe(5);

    fixture.componentRef.setInput('area', 'extended');
    await fixture.whenStable();
    expect(previewCount()).toBe(0);

    options(fixture.nativeElement)[4].dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
    await fixture.whenStable();
    expect(previewCount()).toBe(5);

    fixture.componentRef.setInput('stars', 3);
    await fixture.whenStable();
    expect(previewCount()).toBe(0);
  });

  it('клавиатурная навигация снимает предпросмотр hover без лишнего изменения модели', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    options(fixture.nativeElement)[4].dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.extra-rating-preview').length).toBe(5);
    expect(fixture.componentInstance.control.value).toBeNull();
    inputs(fixture.nativeElement)[0].focus();
    key(inputs(fixture.nativeElement)[0], 'End');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.extra-rating-preview').length).toBe(0);
    expect(fixture.componentInstance.control.value).toBe(5);
    expect(fixture.componentInstance.rates.length).toBe(1);
  });

  it('повторный pointerover под неподвижным курсором не возвращает предпросмотр после выбора с клавиатуры', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    options(fixture.nativeElement)[4].dispatchEvent(
      new PointerEvent('pointerover', { bubbles: true, clientX: 10, clientY: 10 })
    );
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.extra-rating-preview').length).toBe(5);
    inputs(fixture.nativeElement)[0].focus();
    key(inputs(fixture.nativeElement)[0], 'End');
    await fixture.whenStable();
    options(fixture.nativeElement)[4].dispatchEvent(
      new PointerEvent('pointerover', { bubbles: true, clientX: 10, clientY: 10 })
    );
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.extra-rating-preview').length).toBe(0);
    options(fixture.nativeElement)[2].dispatchEvent(
      new PointerEvent('pointerover', { bubbles: true, clientX: 40, clientY: 10 })
    );
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.extra-rating-preview').length).toBe(3);
  });

  it('ngModel поддерживает внешние значения и выбор пользователем', async () => {
    const fixture = TestBed.createComponent(NgModelHost);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.ti-star-filled').length).toBe(2);
    fixture.componentInstance.value = 4;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.ti-star-filled').length).toBe(4);
    options(fixture.nativeElement)[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value).toBe(1);
  });

  it('formControlName и внешний required-валидатор работают без вложенного ngModel в форме', async () => {
    const fixture = TestBed.createComponent(NamedHost);
    await fixture.whenStable();
    expect(fixture.componentInstance.form.invalid).toBeTrue();
    options(fixture.nativeElement)[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.form.value.rating).toBe(3);
    expect(fixture.componentInstance.form.valid).toBeTrue();
    fixture.componentInstance.form.reset();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.ti-star-filled').length).toBe(0);
    expect(fixture.componentInstance.form.invalid).toBeTrue();
  });
});
