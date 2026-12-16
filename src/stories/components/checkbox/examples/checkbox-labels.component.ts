import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraCheckboxComponent,
  ExtraCheckboxLabelPosition
} from '../../../../lib/components/checkbox/checkbox.component';

const template = `
<extra-checkbox
  [formControl]="control"
  [labelPosition]="labelPosition"
  label="Согласен с условиями"
  [caption]="caption"
></extra-checkbox>
`;

@Component({
  selector: 'app-checkbox-labels',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraCheckboxComponent, ReactiveFormsModule],
  template
})
export class CheckboxLabelsComponent {
  @Input() labelPosition: ExtraCheckboxLabelPosition = 'right';
  @Input() caption = '';
  control = new FormControl(false);
}

export const Labels: StoryObj = {
  render: () => ({
    props: { labelPosition: 'right', caption: 'Пояснение под лейблом' },
    template: `<app-checkbox-labels [labelPosition]="labelPosition" [caption]="caption"></app-checkbox-labels>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Положения лейбла (label-position): right (по умолчанию) — справа от чекбокса, left — слева. Caption — пояснение под лейблом. Без label и caption чекбокс не оборачивается.'
      },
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
    <extra-checkbox
      [formControl]="control"
      label="Согласен с условиями"
      caption="Пояснение под лейблом"
    ></extra-checkbox>
  \`,
})
export class CheckboxLabelsExample {
  control = new FormControl(false);
}
        `
      }
    }
  }
};

export const LabelLeft: StoryObj = {
  render: () => ({
    props: { labelPosition: 'left' },
    template: `<app-checkbox-labels [labelPosition]="labelPosition"></app-checkbox-labels>`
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
    <extra-checkbox
      [formControl]="control"
      labelPosition="left"
      label="Согласен с условиями"
    ></extra-checkbox>
  \`,
})
export class CheckboxLabelsLeftExample {
  control = new FormControl(false);
}
        `
      }
    }
  }
};
