import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Checkbox } from 'primeng/checkbox';
import { ExtraThemesConfig, provideExtraThemes } from '../../providers/theme-preset';
import { ExtraCheckboxComponent } from './checkbox.component';

@Component({
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template: `<extra-checkbox [formControl]="control()" [indeterminate]="indeterminate()" />`
})
class CheckboxHost {
  readonly control = signal(new FormControl(false, { nonNullable: true }));
  readonly indeterminate = signal(false);
}

@Component({
  imports: [Checkbox, FormsModule],
  template: `
    <p-checkbox [binary]="true" [ngModel]="true">
      <ng-template #icon let-checked="checked" let-klass="class">
        @if (checked) {
          <svg [class]="klass" viewBox="0 0 16 16" width="16" height="16">
            <path d="M2 2h12v12H2z" />
          </svg>
          <svg data-p-icon="check" viewBox="0 0 16 16" width="16" height="16">
            <path d="M8 2L14 14H2z" />
          </svg>
          <svg [class]="klass" data-p-icon="check" viewBox="0 0 16 16" width="16" height="16">
            <path d="M2 8h12v2H2z" />
          </svg>
        }
      </ng-template>
    </p-checkbox>
  `
})
class CustomIconCheckbox {}

interface CheckboxState {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
}

const configure = (themeConfig?: ExtraThemesConfig): void => {
  TestBed.configureTestingModule({
    imports: [CheckboxHost, CustomIconCheckbox, NgModelHost, ReactiveHost],
    providers: [provideZonelessChangeDetection(), provideExtraThemes(themeConfig)]
  });
};

/** Рендерит чекбокс через реактивную форму в заданном состоянии и возвращает его бокс */
const renderBox = async (state: CheckboxState = {}): Promise<HTMLElement> => {
  const fixture = TestBed.createComponent(CheckboxHost);
  fixture.componentInstance.control.set(
    new FormControl({ value: !!state.checked, disabled: !!state.disabled }, { nonNullable: true })
  );
  fixture.componentInstance.indeterminate.set(!!state.indeterminate);
  await fixture.whenStable();
  return fixture.nativeElement.querySelector('.p-checkbox-box');
};

const renderIcon = async (state: CheckboxState): Promise<SVGSVGElement> =>
  (await renderBox(state)).querySelector<SVGSVGElement>('svg.p-checkbox-icon')!;

const iconStyle = async (state: CheckboxState): Promise<CSSStyleDeclaration> =>
  getComputedStyle(await renderIcon(state));

describe('ExtraCheckboxComponent: иконка в боксе', () => {
  beforeEach(() => configure());

  it('checked: рисует контур Tabler Check 16px без webfont или изображения', async () => {
    const icon = await renderIcon({ checked: true });
    icon.style.fontFamily = 'sans-serif';
    const style = getComputedStyle(icon);

    expect(style.width).toBe('16px');
    expect(style.height).toBe('16px');
    expect(style.display).not.toBe('none');
    expect(style.clipPath).toMatch(/^polygon\(/);
    expect(getComputedStyle(icon.querySelector('path')!).visibility).toBe('hidden');
  });

  it('indeterminate: рисует контур Tabler Minus', async () => {
    const icon = await renderIcon({ indeterminate: true });
    expect(getComputedStyle(icon).clipPath).toBe('inset(45.833% 16.667% round 16px)');
    expect(getComputedStyle(icon.querySelector('path')!).visibility).toBe('hidden');
  });

  it('indeterminate: минус цвета color.fg.inverse.default — белый на тёмном боксе в светлой теме', async () => {
    expect((await iconStyle({ indeterminate: true })).backgroundColor).toBe('rgb(255, 255, 255)');
  });

  it('disabled indeterminate: сохраняет отключённую заливку и минус', async () => {
    const box = await renderBox({ indeterminate: true, disabled: true });
    const icon = box.querySelector<SVGSVGElement>('svg.p-checkbox-icon')!;

    expect(getComputedStyle(box).backgroundColor).toBe('rgb(226, 226, 228)');
    expect(getComputedStyle(icon).clipPath).toBe('inset(45.833% 16.667% round 16px)');
    expect(getComputedStyle(icon).backgroundColor).toBe('rgb(133, 136, 142)');
  });

  it('пустой бокс без иконки', async () => {
    const box = await renderBox();
    expect(box.querySelector('svg')).toBeNull();
    expect(getComputedStyle(box, '::before').content).toBe('none');
  });

  it('checked: иконка цвета color.fg.inverse.default — белая на тёмном боксе в светлой теме', async () => {
    expect((await iconStyle({ checked: true })).backgroundColor).toBe('rgb(255, 255, 255)');
  });

  it('disabled: иконка цвета checkbox.icon.disabledColor (color.fg.muted)', async () => {
    const style = await iconStyle({ checked: true, disabled: true });

    expect(style.clipPath).toMatch(/^polygon\(/);
    expect(style.backgroundColor).toBe('rgb(133, 136, 142)');
  });

  it('сохраняет SVG из шаблона #icon с классом и атрибутом PrimeNG', async () => {
    const fixture = TestBed.createComponent(CustomIconCheckbox);
    await fixture.whenStable();
    const box: HTMLElement = fixture.nativeElement.querySelector('.p-checkbox-box');
    const icons = box.querySelectorAll('svg');

    expect(icons.length).toBe(3);
    expect(icons[0]?.classList.contains('p-checkbox-icon')).toBeTrue();
    expect(icons[0]?.hasAttribute('data-p-icon')).toBeFalse();
    expect(icons[1]?.classList.contains('p-checkbox-icon')).toBeFalse();
    expect(icons[1]?.getAttribute('data-p-icon')).toBe('check');
    expect(icons[2]?.classList.contains('p-checkbox-icon')).toBeTrue();
    expect(icons[2]?.getAttribute('data-p-icon')).toBe('check');
    for (const icon of icons) {
      expect(getComputedStyle(icon).display).not.toBe('none');
      expect(getComputedStyle(icon).clipPath).toBe('none');
      expect(getComputedStyle(icon.querySelector('path')!).visibility).toBe('visible');
    }
    expect(getComputedStyle(box, '::before').content).toBe('none');
  });
});

describe('ExtraCheckboxComponent: иконка в тёмной теме', () => {
  // По умолчанию provideExtraThemes выключает тёмную тему (darkModeSelector: false) —
  // включаем её так же, как Storybook: классом .dark на <html>
  beforeEach(() => {
    document.documentElement.classList.add('dark');
    configure({ options: { darkModeSelector: '.dark' } });
  });

  afterEach(() => document.documentElement.classList.remove('dark'));

  it('checked: тёмная иконка на светлом боксе (color.fg.inverse.default = #2b2e33)', async () => {
    expect((await iconStyle({ checked: true })).backgroundColor).toBe('rgb(43, 46, 51)');
  });

  it('disabled: color.fg.muted тёмной темы (#a2a5a9)', async () => {
    expect((await iconStyle({ checked: true, disabled: true })).backgroundColor).toBe('rgb(162, 165, 169)');
  });
});

@Component({
  imports: [FormsModule, ExtraCheckboxComponent],
  template: '<extra-checkbox [(ngModel)]="checked" label="Consent" />'
})
class NgModelHost {
  checked = false;
}

@Component({
  imports: [ReactiveFormsModule, ExtraCheckboxComponent],
  template: '<form [formGroup]="form"><extra-checkbox formControlName="checked" label="Consent" /></form>'
})
class ReactiveHost {
  form = new FormGroup({ checked: new FormControl(false, { nonNullable: true }) });
}

describe('ExtraCheckboxComponent: интеграция с формами', () => {
  beforeEach(() => configure());

  it('ngModel: внешнее значение обновляет OnPush, клик передаёт значение обратно', async () => {
    const fixture = TestBed.createComponent(NgModelHost);
    await fixture.whenStable();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');

    fixture.componentInstance.checked = true;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(input.checked).toBeTrue();
    input.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.checked).toBeFalse();
  });

  it('formControlName: CVA обновляет значение, disabled и touched', async () => {
    const fixture = TestBed.createComponent(ReactiveHost);
    await fixture.whenStable();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    const control = fixture.componentInstance.form.controls.checked;

    control.setValue(true);
    await fixture.whenStable();
    expect(input.checked).toBeTrue();
    control.disable();
    await fixture.whenStable();
    expect(input.disabled).toBeTrue();
    control.enable();
    await fixture.whenStable();
    expect(input.disabled).toBeFalse();
    input.focus();
    input.blur();
    await fixture.whenStable();
    expect(control.touched).toBeTrue();
    input.click();
    await fixture.whenStable();
    expect(control.value).toBeFalse();
    expect(control.dirty).toBeTrue();
  });
});
