import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraCheckboxComponent,
  ExtraCheckboxLabelPosition
} from '../../../../lib/components/checkbox/checkbox.component';
import { checkboxSource } from './checkbox-source';

const template = `
<extra-checkbox
  [formControl]="control"
  [label]="label"
  [labelPosition]="labelPosition"
  [caption]="caption"
  [indeterminate]="indeterminate"
  [readonly]="readonly"
  [required]="required"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
></extra-checkbox>
`;

@Component({
  selector: 'app-checkbox-states',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template
})
export class CheckboxStatesComponent implements OnChanges {
  @Input() label = 'Согласен с условиями';
  @Input() labelPosition: ExtraCheckboxLabelPosition = 'right';
  @Input() caption = 'Управляется через FormControl';
  @Input() indeterminate = false;
  @Input() readonly = false;
  @Input() required = false;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  @Input() disabled = false;
  @Input() invalid = false;
  @Input() checked = false;

  readonly control = new FormControl(false);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['checked']) this.control.setValue(this.checked);
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
    if (changes['invalid'] || changes['checked']) {
      this.control.setValidators(this.invalid ? [() => ({ storyInvalid: true })] : []);
      this.control.updateValueAndValidity({ emitEvent: false });
      if (this.invalid) this.control.markAsTouched();
      else this.control.markAsUntouched();
    }
  }
}

const render = (args: any) => ({
  props: args,
  template: `<app-checkbox-states
  [label]="label"
  [labelPosition]="labelPosition"
  [caption]="caption"
  [indeterminate]="indeterminate"
  [readonly]="readonly"
  [required]="required"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  [disabled]="disabled"
  [invalid]="invalid"
  [checked]="checked"
></app-checkbox-states>`
});

export const Disabled: StoryObj = {
  name: 'Disabled',
  args: {
    label: 'Согласен с условиями',
    caption: 'Управляется через FormControl',
    disabled: true
  },
  render,
  parameters: {
    docs: {
      source: checkboxSource
    }
  }
};

export const Error: StoryObj = {
  name: 'Error',
  args: {
    label: 'Согласен с условиями',
    caption: 'Управляется через FormControl',
    invalid: true
  },
  render,
  parameters: {
    docs: {
      source: checkboxSource
    }
  }
};
