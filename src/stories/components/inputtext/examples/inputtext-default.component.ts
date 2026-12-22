import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraInputTextComponent,
  ExtraInputTextLabelPosition,
  ExtraInputTextSize,
  ExtraInputTextType
} from '../../../../lib/components/inputtext/inputtext.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import { InputTextArgs, inputTextSourceTransform } from './inputtext-source';

const template = `
<extra-input-text
  [formControl]="control"
  [placeholder]="placeholder"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [requiredMark]="requiredMark"
  [clearable]="clearable"
  [readonly]="readonly"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [size]="size"
  [fluid]="fluid"
  [type]="type"
  [required]="required"
  [name]="name"
  [autocomplete]="autocomplete"
  [maxLength]="maxLength"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
></extra-input-text>
`;

@Component({
  selector: 'app-inputtext-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template
})
export class InputTextDefaultComponent implements OnChanges {
  @Input() placeholder = '';
  @Input() label = '';
  @Input() labelPosition: ExtraInputTextLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() requiredMark = false;
  @Input() clearable = false;
  @Input() readonly = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() size: ExtraInputTextSize = 'base';
  @Input() fluid = false;
  @Input() type: ExtraInputTextType = 'text';
  @Input() required = false;
  @Input() name: string | undefined;
  @Input() autocomplete: string | undefined;
  @Input() maxLength: number | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  /** invalid и disabled у ExtraInputTextComponent читаются из NgControl, поэтому управляем ими через FormControl. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value = '';

  readonly control = new FormControl<string | null>('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['invalid'] || changes['value']) {
      this.control.setValidators(this.invalid ? Validators.required : null);
      this.control.setValue(this.invalid ? '' : this.value);
      if (this.invalid) this.control.markAsTouched();
    }
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
  }
}

const NAMES = [
  'placeholder',
  'label',
  'labelPosition',
  'floatLabel',
  'requiredMark',
  'clearable',
  'readonly',
  'caption',
  'captionSeverity',
  'info',
  'size',
  'fluid',
  'type',
  'required',
  'name',
  'autocomplete',
  'maxLength',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'invalid',
  'disabled',
  'value'
];

export const inputTextRender = (args: Record<string, unknown>) => ({
  props: args,
  template: `<app-inputtext-default
${NAMES.map((name) => `  [${name}]="${name}"`).join('\n')}
></app-inputtext-default>`
});

export const inputTextSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: inputTextSourceTransform({ selector, className })
});

export const Default: StoryObj<InputTextArgs> = {
  name: 'Default',
  render: (args) => inputTextRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивное поле со всеми свойствами спецификации. Используйте Controls для изменения пропсов; disabled и invalid управляются через FormControl.'
      },
      source: inputTextSource('app-inputtext-default', 'InputTextDefaultComponent')
    }
  }
};
