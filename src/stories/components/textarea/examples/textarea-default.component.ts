import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import { ExtraTextareaComponent } from '../../../../lib/components/textarea/textarea.component';
import { TextareaArgs, textareaSourceTransform } from './textarea-source';

const template = `
<extra-textarea
  [formControl]="control"
  [label]="label"
  [requiredMark]="requiredMark"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [placeholder]="placeholder"
  [size]="size"
  [clearable]="clearable"
  [resizable]="resizable"
  [readonly]="readonly"
  [fluid]="fluid"
  [autoResize]="autoResize"
  [rows]="rows"
  [cols]="cols"
  [autofocus]="autofocus"
  [required]="required"
  [name]="name"
  [autocomplete]="autocomplete"
  [maxLength]="maxLength"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [tabindex]="tabindex"
></extra-textarea>
`;
const styles = '';

const inputNames = [
  'label',
  'requiredMark',
  'labelPosition',
  'floatLabel',
  'caption',
  'captionSeverity',
  'info',
  'placeholder',
  'size',
  'clearable',
  'resizable',
  'readonly',
  'fluid',
  'autoResize',
  'rows',
  'cols',
  'autofocus',
  'required',
  'name',
  'autocomplete',
  'maxLength',
  'ariaLabel',
  'ariaLabelledBy',
  'tabindex',
  'invalid',
  'disabled',
  'value'
] as const;

@Component({
  selector: 'app-textarea-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTextareaComponent, ReactiveFormsModule],
  template,
  styles
})
export class TextareaDefaultComponent implements OnChanges {
  @Input() label = '';
  @Input() requiredMark = false;
  @Input() labelPosition: ExtraTextareaComponent['labelPosition'] = 'top';
  @Input() floatLabel = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraTextareaComponent['captionSeverity'] = 'base';
  @Input() info = '';
  @Input() placeholder = '';
  @Input() size: ExtraTextareaComponent['size'] = 'base';
  @Input() clearable = false;
  @Input() resizable = true;
  @Input() readonly = false;
  @Input() fluid = false;
  @Input() autoResize = false;
  @Input() rows = 3;
  @Input() cols: number | undefined;
  @Input() autofocus = false;
  @Input() required = false;
  @Input() name: string | undefined;
  @Input() autocomplete: string | undefined;
  @Input() maxLength: number | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() tabindex: number | undefined;
  /** invalid и disabled у ExtraTextareaComponent читаются из NgControl, поэтому управляем ими через FormControl. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value = '';

  readonly control = new FormControl<string | null>('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['invalid'] || changes['value']) {
      this.control.setValidators(this.invalid ? Validators.required : null);
      this.control.setValue(this.invalid ? '' : this.value);
    }
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
  }
}

export const textareaRender = (args: TextareaArgs, selector = 'app-textarea-default') => ({
  props: args,
  template: `<${selector}\n${inputNames.map((name) => `  [${name}]="${name}"`).join('\n')}\n></${selector}>`
});

export const textareaSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: textareaSourceTransform({ selector, className })
});

export const Default: StoryObj<TextareaArgs> = {
  name: 'Default',
  render: (args) => textareaRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивное поле со всеми свойствами спецификации. Используйте Controls для изменения пропсов; disabled и invalid управляются через FormControl.'
      },
      source: textareaSource('app-textarea-default', 'TextareaDefaultComponent')
    }
  }
};
