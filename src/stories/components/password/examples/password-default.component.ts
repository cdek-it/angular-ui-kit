import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraPasswordComponent,
  ExtraPasswordFooterDirective,
  ExtraPasswordHeaderDirective
} from '../../../../lib/components/password/password.component';
import {
  PasswordArgs,
  passwordRuleIcon,
  passwordRuleMet,
  passwordSourceTransform,
  passwordTemplateContent
} from './password-source';

const template = `
<extra-password
  [formControl]="control"
  [showFeedback]="showFeedback"
  [showMaskToggle]="showMaskToggle"
  [placeholder]="placeholder"
  [size]="size"
  [variant]="variant"
  [fluid]="fluid"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [requiredMark]="requiredMark"
  [clearable]="clearable"
  [info]="info"
  [promptLabel]="promptLabel"
  [weakLabel]="weakLabel"
  [mediumLabel]="mediumLabel"
  [strongLabel]="strongLabel"
  [inputStyleClass]="inputStyleClass"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [appendTo]="appendTo"
  [autofocus]="autofocus"
  [required]="required"
  [name]="name"
  [autocomplete]="autocomplete"
  [maxLength]="maxLength"
  [tabindex]="tabindex"
  [readonly]="readonly"
  (onFocus)="onFocus.emit($event)"
  (onBlur)="onBlur.emit($event)"
  (onClear)="onClear.emit()"
>
  <ng-content></ng-content>
</extra-password>
`;
const styles = '';

const passwordInputNames = [
  'showFeedback',
  'showMaskToggle',
  'placeholder',
  'size',
  'variant',
  'fluid',
  'label',
  'labelPosition',
  'floatLabel',
  'caption',
  'captionSeverity',
  'requiredMark',
  'clearable',
  'info',
  'promptLabel',
  'weakLabel',
  'mediumLabel',
  'strongLabel',
  'inputStyleClass',
  'ariaLabel',
  'ariaLabelledBy',
  'appendTo',
  'autofocus',
  'required',
  'name',
  'autocomplete',
  'maxLength',
  'tabindex',
  'readonly'
] as const;

@Component({
  selector: 'app-password-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraPasswordComponent, ExtraPasswordHeaderDirective, ExtraPasswordFooterDirective, ReactiveFormsModule],
  template,
  styles
})
export class PasswordDefaultComponent {
  /** invalid/disabled/value читаются из NgControl, поэтому контрол приходит извне через render. */
  @Input() control = new FormControl<string | null>('');
  @Input() showFeedback = true;
  @Input() showMaskToggle = false;
  @Input() placeholder: string | undefined;
  @Input() size: ExtraPasswordComponent['size'] = 'base';
  @Input() variant: ExtraPasswordComponent['variant'] = 'outlined';
  @Input() fluid = false;
  @Input() label = '';
  @Input() labelPosition: ExtraPasswordComponent['labelPosition'] = 'top';
  @Input() floatLabel = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraPasswordComponent['captionSeverity'] = 'base';
  @Input() requiredMark = false;
  @Input() clearable = false;
  @Input() info = '';
  @Input() promptLabel = 'Введите пароль';
  @Input() weakLabel = 'Слабый';
  @Input() mediumLabel = 'Средний';
  @Input() strongLabel = 'Надёжный';
  @Input() inputStyleClass: string | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() appendTo: ExtraPasswordComponent['appendTo'] = 'body';
  @Input() autofocus = false;
  @Input() required = false;
  @Input() name: string | undefined;
  @Input() autocomplete: string | undefined;
  @Input() maxLength: number | undefined;
  @Input() tabindex: number | undefined;
  @Input() readonly = false;

  @Output() onFocus = new EventEmitter<Event>();
  @Output() onBlur = new EventEmitter<Event>();
  @Output() onClear = new EventEmitter<void>();
}

/** invalid и disabled управляются через FormControl, как в публичном API компонента. */
export const createPasswordControl = (args: PasswordArgs): FormControl<string | null> => {
  const control = new FormControl<string | null>(
    { value: args.invalid ? '' : (args.value ?? ''), disabled: !!args.disabled },
    args.invalid ? Validators.required : []
  );
  if (args.invalid) control.markAsTouched();
  return control;
};

export const passwordRender = (args: PasswordArgs) => ({
  props: {
    ...args,
    control: createPasswordControl(args),
    ruleMet: passwordRuleMet,
    ruleIcon: passwordRuleIcon
  },
  template: `<app-password-default
  [control]="control"
${passwordInputNames.map((name) => `  [${name}]="${name}"`).join('\n')}
  (onFocus)="onFocus($event)"
  (onBlur)="onBlur($event)"
  (onClear)="onClear()"
>${passwordTemplateContent(args.templateMode)}</app-password-default>`
});

export const passwordSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: passwordSourceTransform({ selector, className })
});

export const Default: StoryObj<PasswordArgs> = {
  render: (args) => passwordRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
      },
      source: passwordSource('app-password-default', 'PasswordDefaultComponent')
    }
  }
};
