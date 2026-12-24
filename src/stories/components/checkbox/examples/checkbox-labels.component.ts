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
  selector: 'app-checkbox-labels',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template
})
export class CheckboxLabelsComponent implements OnChanges {
  @Input() label = 'Согласен с условиями';
  @Input() labelPosition: ExtraCheckboxLabelPosition = 'right';
  @Input() caption = '';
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

export const Labels: StoryObj = {
  name: 'Labels',
  args: {
    label: 'Согласен с условиями',
    labelPosition: 'right',
    caption: 'Пояснение под лейблом'
  },
  render: (args: any) => ({
    props: args,
    template: `<app-checkbox-labels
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
></app-checkbox-labels>`
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Положения лейбла (label-position): right (по умолчанию) — справа от чекбокса, left — слева. Caption — пояснение под лейблом. Без label и caption чекбокс не оборачивается.'
      },
      source: checkboxSource
    }
  }
};

export const LabelLeft: StoryObj = {
  name: 'LabelLeft',
  args: {
    label: 'Согласен с условиями',
    labelPosition: 'left',
    caption: ''
  },
  render: (args: any) => ({
    props: args,
    template: `<app-checkbox-labels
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
></app-checkbox-labels>`
  }),
  parameters: {
    docs: {
      source: checkboxSource
    }
  }
};
