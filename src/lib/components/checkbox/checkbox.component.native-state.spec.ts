import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { ExtraCheckboxComponent } from './checkbox.component';

@Component({
  standalone: true,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template: `
    <extra-checkbox
      [formControl]="control"
      [indeterminate]="indeterminate()"
      [label]="label()"
      [required]="required()"
    ></extra-checkbox>
  `
})
class HostComponent {
  control = new FormControl(false);
  readonly indeterminate = signal(true);
  readonly label = signal('');
  readonly required = signal(false);
}

describe('ExtraCheckboxComponent: нативное состояние input', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('выставляет нативный indeterminate', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.p-checkbox-input');
    expect(input.indeterminate).toBeTrue();
  });

  it('синхронизирует нативное состояние при изменении indeterminate', async () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.p-checkbox-input');

    fixture.componentInstance.indeterminate.set(false);
    await fixture.whenStable();
    expect(input.indeterminate).toBeFalse();

    fixture.componentInstance.indeterminate.set(true);
    await fixture.whenStable();
    expect(input.indeterminate).toBeTrue();
  });

  it('восстанавливает indeterminate при пересоздании input', async () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.p-checkbox-input');

    fixture.componentInstance.label.set('Выбрать всё');
    await fixture.whenStable();

    const replacement: HTMLInputElement = fixture.nativeElement.querySelector('.p-checkbox-input');
    expect(replacement).not.toBe(input);
    expect(replacement.indeterminate).toBeTrue();
  });

  it('переходит из частичного выбора в отмеченное состояние по клику', async () => {
    await fixture.whenStable();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.p-checkbox-input');

    input.click();
    await fixture.whenStable();

    expect(input.indeterminate).toBeFalse();
    expect(input.checked).toBeTrue();
    expect(fixture.componentInstance.control.value).toBeTrue();
  });

  it('перепроверяет валидность при изменении required', async () => {
    const { control, required } = fixture.componentInstance;
    expect(control.valid).toBeTrue();

    required.set(true);
    await fixture.whenStable();
    expect(control.hasError('required')).toBeTrue();

    required.set(false);
    await fixture.whenStable();
    expect(control.valid).toBeTrue();
  });

  it('не оставляет tabindex=NaN', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.p-checkbox-input');
    expect(input.getAttribute('tabindex')).toBe('0');
  });
});
