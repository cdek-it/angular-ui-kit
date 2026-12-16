import { FormControl, Validators } from '@angular/forms';
import {
  ExtraInputNumberComponent,
  ExtraInputNumberInputEvent
} from '../../../lib/components/inputnumber/inputnumber.component';

export type InputNumberArgs = Omit<ExtraInputNumberComponent, 'onInput' | 'onClear'> & {
  disabled: boolean;
  invalid: boolean;
  value?: number | null;
  onInput: (event: ExtraInputNumberInputEvent) => void;
  onClear: () => void;
};

/** Разметка одного экземпляра по args — общая для render и Show code. */
export function inputNumberTemplate(args: InputNumberArgs): string {
  const parts: string[] = [];

  if (args.placeholder) parts.push('[placeholder]="placeholder"');
  if (args.label) parts.push('[label]="label"');
  if (args.labelPosition && args.labelPosition !== 'top') parts.push('[labelPosition]="labelPosition"');
  if (args.floatLabel) parts.push('[floatLabel]="floatLabel"');
  if (args.clearable) parts.push('[clearable]="clearable"');
  if (args.caption) parts.push('[caption]="caption"');
  if (args.captionSeverity && args.captionSeverity !== 'base') parts.push('[captionSeverity]="captionSeverity"');
  if (args.info) parts.push('[info]="info"');
  if (args.size && args.size !== 'base') parts.push('[size]="size"');
  if (args.showButtons) parts.push('[showButtons]="showButtons"');
  if (args.buttonLayout && args.buttonLayout !== 'stacked') parts.push('[buttonLayout]="buttonLayout"');
  if (args.mode && args.mode !== 'decimal') parts.push('[mode]="mode"');
  if (args.currency) parts.push('[currency]="currency"');
  if (args.locale) parts.push('[locale]="locale"');
  if (args.readonly) parts.push('[readonly]="readonly"');
  if (args.fluid) parts.push('[fluid]="fluid"');
  if (args.required) parts.push('[required]="required"');
  if (args.name) parts.push('[name]="name"');
  if (args.autocomplete) parts.push('[autocomplete]="autocomplete"');
  if (args.ariaLabel) parts.push('[ariaLabel]="ariaLabel"');
  if (args.ariaLabelledBy) parts.push('[ariaLabelledBy]="ariaLabelledBy"');
  if (args.autofocus) parts.push('[autofocus]="autofocus"');
  if (args.tabindex != null) parts.push('[tabindex]="tabindex"');
  if (args.min != null) parts.push('[min]="min"');
  if (args.max != null) parts.push('[max]="max"');
  if (args.step && args.step !== 1) parts.push('[step]="step"');
  if (args.prefix) parts.push('[prefix]="prefix"');
  if (args.suffix) parts.push('[suffix]="suffix"');
  if (args.minFractionDigits != null) parts.push('[minFractionDigits]="minFractionDigits"');
  if (args.maxFractionDigits != null) parts.push('[maxFractionDigits]="maxFractionDigits"');
  if (args.incrementButtonIcon) parts.push('[incrementButtonIcon]="incrementButtonIcon"');
  if (args.decrementButtonIcon) parts.push('[decrementButtonIcon]="decrementButtonIcon"');
  if (!args.useGrouping) parts.push('[useGrouping]="useGrouping"');

  const attributes = ['[formControl]="control"', ...parts, '(onInput)="onInput($event)"', '(onClear)="onClear()"'];

  return `<extra-input-number\n  ${attributes.join('\n  ')}\n></extra-input-number>`;
}

/** Story-render одного экземпляра: args управляют видом, value задаёт стартовое значение. */
export function renderInputNumber(args: InputNumberArgs, presetValue: number | null = null) {
  const validators = args.invalid ? [Validators.required] : [];
  const rawValue = args.value as unknown;
  const numericValue = Number(rawValue);
  const value =
    rawValue === undefined
      ? presetValue
      : rawValue === null || rawValue === '' || rawValue === 'null'
        ? null
        : Number.isFinite(numericValue)
          ? numericValue
          : presetValue;
  const control = new FormControl<number | null>({ value, disabled: args.disabled }, validators);
  const { disabled: _disabled, invalid: _invalid, ...inputs } = args;

  return { props: { ...inputs, control }, template: inputNumberTemplate(args) };
}

/** Show code повторяет текущие args, а не исходный код примера. */
export const inputNumberSource = {
  type: 'code',
  language: 'html',
  transform: (_code: string, context: { args: InputNumberArgs }) => inputNumberTemplate(context.args)
};
