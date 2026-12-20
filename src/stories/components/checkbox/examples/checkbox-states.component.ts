import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import { ExtraCheckboxComponent } from '../../../../lib/components/checkbox/checkbox.component';

const template = `
<extra-checkbox
  [formControl]="control"
  label="Согласен с условиями"
  caption="Управляется через FormControl"
></extra-checkbox>
`;

@Component({
  selector: 'app-checkbox-states',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template
})
export class CheckboxStatesComponent {
  @Input() mode: 'disabled' | 'invalid' = 'disabled';
  readonly disabled = new FormControl({ value: false, disabled: true });
  readonly invalid = (() => {
    const control = new FormControl(false, Validators.requiredTrue);
    control.markAsTouched();
    return control;
  })();

  get control(): FormControl<boolean | null> {
    return this.mode === 'disabled' ? this.disabled : this.invalid;
  }
}

export const Disabled: StoryObj = {
  name: 'Disabled',
  render: () => ({
    props: { mode: 'disabled' },
    template: `<app-checkbox-states [mode]="mode"></app-checkbox-states>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'ts',
        code: `
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraCheckboxComponent } from '@cdek-it/angular-ui-kit';

@Component({
  standalone: true,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template: \`
    <extra-checkbox [formControl]="control" label="Согласен с условиями"></extra-checkbox>
  \`,
})
export class CheckboxDisabledExample {
  control = new FormControl({ value: false, disabled: true });
}
        `
      }
    }
  }
};

export const Error: StoryObj = {
  name: 'Error',
  render: () => ({
    props: { mode: 'invalid' },
    template: `<app-checkbox-states [mode]="mode"></app-checkbox-states>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'ts',
        code: `
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExtraCheckboxComponent } from '@cdek-it/angular-ui-kit';

@Component({
  standalone: true,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template: \`
    <extra-checkbox [formControl]="control" label="Согласен с условиями"></extra-checkbox>
  \`,
})
export class CheckboxInvalidExample {
  control = new FormControl(false, Validators.requiredTrue);

  constructor() {
    this.control.markAsTouched();
  }
}
        `
      }
    }
  }
};
