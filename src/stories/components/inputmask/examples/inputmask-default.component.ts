import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraInputMaskComponent,
  ExtraInputMaskLabelPosition,
  ExtraInputMaskSize
} from '../../../../lib/components/inputmask/inputmask.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import { InputMaskArgs, inputmaskSourceTransform } from './inputmask-source';

const template = `
<extra-input-mask
  [formControl]="control"
  [mask]="mask"
  [slotChar]="slotChar"
  [autoClear]="autoClear"
  [unmask]="unmask"
  [characterPattern]="characterPattern"
  [keepBuffer]="keepBuffer"
  [placeholder]="placeholder"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [size]="size"
  [clearable]="clearable"
  [fluid]="fluid"
  [readonly]="readonly"
  [required]="required"
  [name]="name"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  (onComplete)="onComplete.emit()"
  (onInput)="onInput.emit($event)"
  (onClear)="onClear.emit()"
  (onFocus)="onFocus.emit($event)"
  (onBlur)="onBlur.emit($event)"
></extra-input-mask>
`;

const inputNames = [
  'mask',
  'slotChar',
  'autoClear',
  'unmask',
  'characterPattern',
  'keepBuffer',
  'placeholder',
  'label',
  'labelPosition',
  'floatLabel',
  'caption',
  'captionSeverity',
  'info',
  'size',
  'clearable',
  'fluid',
  'readonly',
  'required',
  'name',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'invalid',
  'disabled',
  'value'
] as const;

@Component({
  selector: 'app-inputmask-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputMaskComponent, ReactiveFormsModule],
  template
})
export class InputMaskDefaultComponent implements OnChanges {
  @Input() mask = '';
  @Input() slotChar = '_';
  @Input() autoClear = true;
  @Input() unmask = false;
  @Input() characterPattern = '[A-Za-z]';
  @Input() keepBuffer = false;
  @Input() placeholder = '';
  @Input() label = '';
  @Input() labelPosition: ExtraInputMaskLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() size: ExtraInputMaskSize = 'base';
  @Input() clearable = false;
  @Input() fluid = false;
  @Input() readonly = false;
  @Input() required = false;
  @Input() name: string | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  /** invalid и disabled у ExtraInputMaskComponent читаются из NgControl, поэтому управляем ими через FormControl. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value = '';

  @Output() onComplete = new EventEmitter<void>();
  @Output() onInput = new EventEmitter<Event>();
  @Output() onClear = new EventEmitter<void>();
  @Output() onFocus = new EventEmitter<Event>();
  @Output() onBlur = new EventEmitter<Event>();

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

export const inputmaskRender = (args: InputMaskArgs, selector = 'app-inputmask-default') => ({
  props: args,
  template: `<${selector}
${inputNames.map((name) => `  [${name}]="${name}"`).join('\n')}
  (onComplete)="onComplete()"
  (onInput)="onInput($event)"
  (onClear)="onClear()"
  (onFocus)="onFocus($event)"
  (onBlur)="onBlur($event)"
></${selector}>`
});

export const inputmaskSource = (selector: string, className: string, withContainer = false) => ({
  language: 'ts',
  transform: inputmaskSourceTransform({ selector, className, withContainer })
});

export const Default: StoryObj<InputMaskArgs> = {
  name: 'Default',
  args: {},
  render: (args) => inputmaskRender(args),
  parameters: {
    controls: { exclude: ['characterPattern', 'keepBuffer', 'autocomplete'] },
    docs: {
      description: {
        story:
          'Интерактивное поле со всеми свойствами спецификации. Используйте Controls для изменения пропсов; disabled и invalid управляются через FormControl.'
      },
      source: inputmaskSource('app-inputmask-default', 'InputMaskDefaultComponent')
    }
  }
};
