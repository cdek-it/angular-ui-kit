import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraInputNumberComponent,
  ExtraInputNumberInputEvent
} from '../../../../lib/components/inputnumber/inputnumber.component';
import { InputNumberArgs, inputNumberSourceTransform } from './inputnumber-source';

const template = `
<extra-input-number
  [formControl]="control"
  [placeholder]="placeholder"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [clearable]="clearable"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [size]="size"
  [showButtons]="showButtons"
  [buttonLayout]="buttonLayout"
  [mode]="mode"
  [currency]="currency"
  [locale]="locale"
  [readonly]="readonly"
  [fluid]="fluid"
  [min]="min"
  [max]="max"
  [step]="step"
  [prefix]="prefix"
  [suffix]="suffix"
  [minFractionDigits]="minFractionDigits"
  [maxFractionDigits]="maxFractionDigits"
  [useGrouping]="useGrouping"
  [incrementButtonIcon]="incrementButtonIcon"
  [decrementButtonIcon]="decrementButtonIcon"
  [required]="required"
  [name]="name"
  [autocomplete]="autocomplete"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  (onInput)="onInput.emit($event)"
  (onClear)="onClear.emit()"
></extra-input-number>
`;

const inputNames = [
  'placeholder',
  'label',
  'labelPosition',
  'floatLabel',
  'clearable',
  'caption',
  'captionSeverity',
  'info',
  'size',
  'showButtons',
  'buttonLayout',
  'mode',
  'currency',
  'locale',
  'readonly',
  'fluid',
  'min',
  'max',
  'step',
  'prefix',
  'suffix',
  'minFractionDigits',
  'maxFractionDigits',
  'useGrouping',
  'incrementButtonIcon',
  'decrementButtonIcon',
  'required',
  'name',
  'autocomplete',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'invalid',
  'disabled',
  'value'
] as const;

@Component({
  selector: 'app-inputnumber-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputNumberComponent, ReactiveFormsModule],
  template
})
export class InputNumberDefaultComponent implements OnChanges {
  @Input() placeholder = '';
  @Input() label = '';
  @Input() labelPosition: ExtraInputNumberComponent['labelPosition'] = 'top';
  @Input() floatLabel = false;
  @Input() clearable = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraInputNumberComponent['captionSeverity'] = 'base';
  @Input() info = '';
  @Input() size: ExtraInputNumberComponent['size'] = 'base';
  @Input() showButtons = false;
  @Input() buttonLayout: ExtraInputNumberComponent['buttonLayout'] = 'stacked';
  @Input() mode: ExtraInputNumberComponent['mode'] = 'decimal';
  @Input() currency: string | undefined;
  @Input() locale: string | undefined;
  @Input() readonly = false;
  @Input() fluid = false;
  @Input() min: number | undefined;
  @Input() max: number | undefined;
  @Input() step = 1;
  @Input() prefix: string | undefined;
  @Input() suffix: string | undefined;
  @Input() minFractionDigits: number | undefined;
  @Input() maxFractionDigits: number | undefined;
  @Input() useGrouping = true;
  @Input() incrementButtonIcon: string | undefined;
  @Input() decrementButtonIcon: string | undefined;
  @Input() required = false;
  @Input() name: string | undefined;
  @Input() autocomplete: string | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  /** invalid и disabled у ExtraInputNumberComponent читаются из NgControl, поэтому управляем ими через FormControl. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value: number | null = null;

  @Output() onInput = new EventEmitter<ExtraInputNumberInputEvent>();
  @Output() onClear = new EventEmitter<void>();

  readonly control = new FormControl<number | null>(null);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['invalid'] || changes['value']) {
      this.control.setValidators(this.invalid ? Validators.required : null);
      this.control.setValue(this.invalid ? null : this.value);
      // Компонент показывает ошибку только у touched-контрола.
      if (this.invalid) this.control.markAsTouched();
    }
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
  }
}

export const inputNumberRender = (args: InputNumberArgs, selector = 'app-inputnumber-default') => ({
  props: args,
  template: `<${selector}\n${inputNames.map((name) => `  [${name}]="${name}"`).join('\n')}\n  (onInput)="onInput($event)"\n  (onClear)="onClear()"\n></${selector}>`
});

export const inputNumberSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: inputNumberSourceTransform({ selector, className })
});

export const Default: StoryObj<InputNumberArgs> = {
  name: 'Default',
  render: (args) => inputNumberRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
      },
      source: inputNumberSource('app-inputnumber-default', 'InputNumberDefaultComponent')
    }
  }
};
