import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideExtraThemes } from '../../providers/theme-preset';
import { ExtraToggleSwitchComponent } from './toggleswitch.component';

@Component({
  imports: [ReactiveFormsModule, ExtraToggleSwitchComponent],
  template: `<extra-toggleswitch
    [formControl]="control"
    [label]="label"
    [caption]="caption"
    [labelPosition]="labelPosition"
    [readonly]="readonly"
    [required]="required"
    [tabindex]="tabindex"
    [loading]="loading"
  />`
})
class Host {
  control = new FormControl(false);
  label = '';
  caption = '';
  labelPosition: 'right' | 'left' = 'right';
  readonly = false;
  required = false;
  loading = false;
  tabindex: number | undefined = undefined;
}

const make = async (configure?: (host: Host) => void) => {
  const fixture = TestBed.createComponent(Host);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture;
};

const switchEl = (el: HTMLElement): HTMLElement => el.querySelector('.p-toggleswitch') as HTMLElement;

describe('ExtraToggleSwitchComponent: формы и подписи', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideExtraThemes()] })
  );

  it('клик меняет модель и помечает контрол touched', async () => {
    const fixture = await make();
    switchEl(fixture.nativeElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBeTrue();
    expect(fixture.componentInstance.control.touched).toBeTrue();
  });

  it('внешняя запись включает свитч без событий пользователя', async () => {
    const fixture = await make();
    fixture.componentInstance.control.setValue(true);
    await fixture.whenStable();
    expect(switchEl(fixture.nativeElement).classList.contains('p-toggleswitch-checked')).toBeTrue();
  });

  it('disable блокирует переключение и включает disabled-стили', async () => {
    const fixture = await make((host) => host.control.disable());
    expect(switchEl(fixture.nativeElement).classList.contains('p-disabled')).toBeTrue();
    switchEl(fixture.nativeElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBeFalse();
  });

  it('readonly блокирует переключение без disabled-класса', async () => {
    const fixture = await make((host) => (host.readonly = true));
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    switchEl(fixture.nativeElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBeFalse();
    expect(switchEl(fixture.nativeElement).classList.contains('p-disabled')).toBeFalse();

    input.click();
    await fixture.whenStable();
    expect(input.checked).toBeFalse();
    expect(input.getAttribute('aria-checked')).toBe('false');
    expect(fixture.componentInstance.control.value).toBeFalse();
  });

  it('required делает контрол невалидным, пока свитч выключен', async () => {
    const fixture = await make((host) => (host.required = true));
    fixture.componentInstance.control.setValidators(Validators.requiredTrue);
    fixture.componentInstance.control.updateValueAndValidity();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.invalid).toBeTrue();
    expect(switchEl(fixture.nativeElement).classList.contains('p-invalid')).toBeTrue();
  });

  it('label и caption связаны с полем, labelPosition=left меняет порядок', async () => {
    const fixture = await make((host) => {
      host.label = 'Тема';
      host.caption = 'Пояснение';
      host.labelPosition = 'left';
    });
    const label = fixture.nativeElement.querySelector('.toggleswitch-label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(label.textContent?.trim()).toBe('Тема');
    expect(label.getAttribute('for')).toBe(input.id);
    expect(fixture.nativeElement.querySelector('.toggleswitch-caption')?.textContent?.trim()).toBe('Пояснение');
    expect(
      (fixture.nativeElement.querySelector('.extra-toggleswitch') as HTMLElement).classList.contains(
        'extra-toggleswitch--left'
      )
    ).toBeTrue();
  });

  it('loading блокирует переключение, помечает хост и input как busy', async () => {
    const fixture = await make((host) => (host.loading = true));
    const hostEl = fixture.nativeElement.querySelector('extra-toggleswitch') as HTMLElement;
    const sw = switchEl(fixture.nativeElement);
    expect(hostEl.classList.contains('extra-toggleswitch-loading')).toBeTrue();
    expect(sw.getAttribute('aria-busy')).toBe('true');
    expect(sw.classList.contains('p-disabled')).toBeFalse();
    expect(fixture.nativeElement.querySelector('.extra-toggleswitch-spinner')).toBeTruthy();
    sw.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBeFalse();
  });

  for (const checked of [false, true]) {
    it(`loading сохраняет нативное состояние ${checked} и восстанавливает взаимодействие`, async () => {
      const fixture = await make((host) => {
        host.control.setValue(checked);
        host.loading = true;
        host.label = 'Переключатель';
      });
      const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
      const label: HTMLLabelElement = fixture.nativeElement.querySelector('label');
      const control = fixture.componentInstance.control;

      input.click();
      await fixture.whenStable();
      expect(input.checked).toBe(checked);
      expect(input.getAttribute('aria-checked')).toBe(String(checked));
      expect(control.value).toBe(checked);

      label.click();
      await fixture.whenStable();
      expect(input.checked).toBe(checked);
      expect(control.value).toBe(checked);

      fixture.componentInstance.loading = false;
      fixture.changeDetectorRef.markForCheck();
      await fixture.whenStable();

      input.click();
      await fixture.whenStable();
      expect(input.checked).toBe(!checked);
      expect(input.getAttribute('aria-checked')).toBe(String(!checked));
      expect(control.value).toBe(!checked);
    });
  }

  it('tabindex без значения не превращается в NaN', async () => {
    const fixture = await make();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('tabindex')).toBe('0');
  });
});
