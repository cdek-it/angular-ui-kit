import { Component, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideExtraThemes } from '../../providers/theme-preset';
import { ExtraInputMaskComponent } from '../inputmask/inputmask.component';
import { ExtraInputNumberComponent } from '../inputnumber/inputnumber.component';
import { ExtraPasswordComponent } from '../password/password.component';

import { ExtraInputTextComponent } from './inputtext.component';

@Component({
  standalone: true,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template: `<extra-input-text [formControl]="control" [clearable]="true"></extra-input-text>`
})
class HostComponent {
  control = new FormControl('текст');
}

describe('ExtraInputTextComponent', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('возвращает фокус в поле после очистки', () => {
    const component = fixture.debugElement.query(By.directive(ExtraInputTextComponent))
      .componentInstance as ExtraInputTextComponent;
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');

    input.focus();
    component.clearValue();
    fixture.detectChanges();

    expect(document.activeElement).toBe(input);
  });
});

@Component({
  standalone: true,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template: `<extra-input-text [formControl]="control" label="Label"></extra-input-text>`
})
class RequiredHostComponent {
  control = new FormControl('', Validators.required);
}

describe('ExtraInputTextComponent — invalid до touched', () => {
  let fixture: ComponentFixture<RequiredHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequiredHostComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
    fixture = TestBed.createComponent(RequiredHostComponent);
    fixture.detectChanges();
  });

  it('не показывает ошибку, пока поле не тронуто', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');

    expect(input.classList.contains('p-invalid')).toBe(false);
    expect(input.getAttribute('aria-invalid')).toBeNull();
  });

  it('показывает ошибку после touched', () => {
    fixture.componentInstance.control.markAsTouched();
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');

    expect(input.classList.contains('p-invalid')).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });
});

@Component({
  standalone: true,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template: `<extra-input-text
    [formControl]="control"
    label="Label"
    labelPosition="left"
    [floatLabel]="true"
  ></extra-input-text>`
})
class FloatLabelHostComponent {
  control = new FormControl('');
}

describe('ExtraInputTextComponent — канонический API лейбла', () => {
  let fixture: ComponentFixture<FloatLabelHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FloatLabelHostComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
    fixture = TestBed.createComponent(FloatLabelHostComponent);
    fixture.detectChanges();
  });

  it('floatLabel перекрывает labelPosition="left"', () => {
    expect(fixture.nativeElement.querySelector('.p-floatlabel')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.extra-inputtext--left')).toBeNull();
  });
});

@Component({
  imports: [
    ExtraInputTextComponent,
    ExtraInputNumberComponent,
    ExtraInputMaskComponent,
    ExtraPasswordComponent,
    ReactiveFormsModule
  ],
  template: `
    <extra-input-text [formControl]="text" label="Текст" [floatLabel]="true" />
    <extra-input-number [formControl]="number" label="Число" [floatLabel]="true" />
    <extra-input-mask [formControl]="mask" label="Маска" [floatLabel]="true" mask="999-999" />
    <extra-password [formControl]="password" label="Пароль" [floatLabel]="true" />
  `
})
class FilledFloatLabelHostComponent {
  readonly text = new FormControl('Текст');
  readonly number = new FormControl(123);
  readonly mask = new FormControl('123-456');
  readonly password = new FormControl('Пароль');
}

describe('FloatLabel — типографика заполненных полей', () => {
  it('использует межстрочный интервал 14 px для поднятого лейбла', async () => {
    TestBed.configureTestingModule({
      imports: [FilledFloatLabelHostComponent],
      providers: [provideZonelessChangeDetection(), provideNoopAnimations(), provideExtraThemes()]
    });
    const fixture = TestBed.createComponent(FilledFloatLabelHostComponent);
    await fixture.whenStable();

    const labels: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.p-floatlabel > label');
    expect(labels.length).toBe(4);
    for (const label of labels) {
      label.style.transition = 'none';
      const input = label.parentElement!.querySelector('input')!;
      expect(input.value)
        .withContext(label.textContent ?? '')
        .toBeTruthy();
      expect(getComputedStyle(label).fontSize)
        .withContext(label.textContent ?? '')
        .toBe('12px');
      expect(getComputedStyle(label).lineHeight)
        .withContext(label.textContent ?? '')
        .toBe('14px');

      const inputStyle = getComputedStyle(input);
      const inputRect = input.getBoundingClientRect();
      const topInset = parseFloat(inputStyle.borderTopWidth) + parseFloat(inputStyle.paddingTop);
      const bottomInset = parseFloat(inputStyle.borderBottomWidth) + parseFloat(inputStyle.paddingBottom);
      const contentHeight = inputRect.height - topInset - bottomInset;
      const valueLineTop = inputRect.top + topInset + (contentHeight - parseFloat(inputStyle.lineHeight)) / 2;
      expect(label.getBoundingClientRect().bottom)
        .withContext(label.textContent ?? '')
        .toBeLessThanOrEqual(valueLineTop);
    }
  });
});
