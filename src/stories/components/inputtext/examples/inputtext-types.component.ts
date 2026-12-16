import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import { ExtraInputTextComponent } from '../../../../lib/components/inputtext/inputtext.component';

const template = `
<extra-input-text
  [formControl]="control"
  type="password"
  label="Password"
  placeholder="Пароль"
></extra-input-text>
`;

@Component({
  selector: 'app-inputtext-types',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputTextComponent, ReactiveFormsModule],
  template
})
export class InputTextTypesComponent {
  control = new FormControl('');
}

export const TypePassword: StoryObj = {
  name: 'Type password',
  render: () => ({
    template: `<app-inputtext-types></app-inputtext-types>`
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
    <extra-input-text [formControl]="control" type="password" label="Password" placeholder="Пароль"></extra-input-text>
  \`,
})
export class InputTextPasswordExample {
  control = new FormControl('');
}
        `
      }
    }
  }
};
