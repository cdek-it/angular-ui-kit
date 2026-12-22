import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraInputTextComponent,
  ExtraInputTextLabelPosition
} from '../../../../lib/components/inputtext/inputtext.component';

const template = `
<extra-input-text
  [formControl]="control"
  [labelPosition]="labelPosition"
  label="Лейбл"
  placeholder="Введите текст..."
  info="Дополнительная информация в тултипе"
  caption="Пояснение под полем"
></extra-input-text>
`;

@Component({
  selector: 'app-inputtext-labels',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template
})
export class InputTextLabelsComponent {
  @Input() labelPosition: ExtraInputTextLabelPosition = 'top';
  control = new FormControl('');
}

export const Labels: StoryObj = {
  render: () => ({
    props: { labelPosition: 'top' },
    template: `<app-inputtext-labels [labelPosition]="labelPosition"></app-inputtext-labels>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Положение лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля. Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: {
        language: 'ts',
        code: `
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraInputTextComponent } from '@cdek-it/angular-ui-kit';

@Component({
  standalone: true,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template: \`
    <extra-input-text
      [formControl]="control"
      label="Лейбл"
      placeholder="Введите текст..."
      info="Дополнительная информация в тултипе"
      caption="Пояснение под полем"
    ></extra-input-text>
  \`,
})
export class InputTextLabelsExample {
  control = new FormControl('');
}
        `
      }
    }
  }
};

export const LabelLeft: StoryObj = {
  render: () => ({
    props: { labelPosition: 'left' },
    template: `<app-inputtext-labels [labelPosition]="labelPosition"></app-inputtext-labels>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'ts',
        code: `
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraInputTextComponent } from '@cdek-it/angular-ui-kit';

@Component({
  standalone: true,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template: \`
    <extra-input-text
      [formControl]="control"
      labelPosition="left"
      label="Лейбл"
      placeholder="Введите текст..."
      info="Дополнительная информация в тултипе"
      caption="Пояснение под полем"
    ></extra-input-text>
  \`,
})
export class InputTextLabelLeftExample {
  control = new FormControl('');
}
        `
      }
    }
  }
};
