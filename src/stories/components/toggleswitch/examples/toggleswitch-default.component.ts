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
  ExtraToggleSwitchChangeEvent,
  ExtraToggleSwitchComponent,
  ExtraToggleSwitchLabelPosition
} from '../../../../lib/components/toggleswitch/toggleswitch.component';
import { ToggleSwitchArgs, toggleSwitchSourceTransform } from './toggleswitch-source';

const template = `
<extra-toggleswitch
  [formControl]="control"
  [label]="label"
  [labelPosition]="labelPosition"
  [caption]="caption"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  [readonly]="readonly"
  [required]="required"
  [loading]="loading"
  (onChange)="onChange.emit($event)"
  (onFocus)="onFocus.emit($event)"
  (onBlur)="onBlur.emit($event)"
></extra-toggleswitch>
`;
const styles = '';

const inputNames = [
  'label',
  'labelPosition',
  'caption',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'readonly',
  'required',
  'loading',
  'invalid',
  'disabled',
  'value'
] as const;

@Component({
  selector: 'app-toggleswitch-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraToggleSwitchComponent, ReactiveFormsModule],
  template,
  styles
})
export class ToggleSwitchDefaultComponent implements OnChanges {
  @Input() label = '';
  @Input() labelPosition: ExtraToggleSwitchLabelPosition = 'right';
  @Input() caption = '';
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  @Input() readonly = false;
  @Input() required = false;
  @Input() loading = false;
  /** invalid и disabled у ExtraToggleSwitchComponent читаются из NgControl, поэтому управляем ими через FormControl. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value = false;

  @Output() onChange = new EventEmitter<ExtraToggleSwitchChangeEvent>();
  @Output() onFocus = new EventEmitter<Event>();
  @Output() onBlur = new EventEmitter<Event>();

  readonly control = new FormControl<boolean | null>(false);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['invalid']) {
      this.control.setValidators(this.invalid ? Validators.requiredTrue : null);
      this.control.updateValueAndValidity();
    }
    if (changes['value']) {
      this.control.setValue(this.value);
    }
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
  }
}

export const toggleSwitchRender = (args: ToggleSwitchArgs, selector = 'app-toggleswitch-default') => ({
  props: args,
  template: `<${selector}\n${inputNames
    .map((name) => `  [${name}]="${name}"`)
    .join(
      '\n'
    )}\n  (onChange)="onChange($event)"\n  (onFocus)="onFocus($event)"\n  (onBlur)="onBlur($event)"\n></${selector}>`
});

export const toggleSwitchSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: toggleSwitchSourceTransform({ selector, className })
});

export const Default: StoryObj<ToggleSwitchArgs> = {
  args: {},
  render: (args) => toggleSwitchRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный переключатель со всеми свойствами спецификации. Используйте Controls для изменения пропсов; disabled и invalid управляются через FormControl.'
      },
      source: toggleSwitchSource('app-toggleswitch-default', 'ToggleSwitchDefaultComponent')
    }
  }
};
