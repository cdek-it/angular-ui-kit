import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraPasswordComponent,
  ExtraPasswordFooterDirective
} from '../../../../lib/components/password/password.component';
import { ExtraDividerComponent } from '../../../../lib/components/divider/divider.component';

@Component({
  selector: 'app-password-template',
  standalone: true,
  imports: [ExtraPasswordComponent, ExtraPasswordFooterDirective, ExtraDividerComponent, FormsModule],
  template: `
    <div style="width: 280px">
      <extra-password
        [(ngModel)]="value"
        [showMaskToggle]="true"
        [showFeedback]="true"
        promptLabel="Введите пароль"
        weakLabel="Слабый"
        mediumLabel="Средний"
        strongLabel="Надёжный"
      >
        <ng-template extraPasswordFooter>
          <extra-divider />
          <div class="p-password-rules">
            <div class="p-password-rule">
              <i class="ti" [class.ti-circle]="!hasLowercase" [class.ti-check]="hasLowercase"></i>
              <span>Минимум одна строчная буква</span>
            </div>
            <div class="p-password-rule">
              <i class="ti" [class.ti-circle]="!hasUppercase" [class.ti-check]="hasUppercase"></i>
              <span>Минимум одна заглавная буква</span>
            </div>
            <div class="p-password-rule">
              <i class="ti" [class.ti-circle]="!hasDigit" [class.ti-check]="hasDigit"></i>
              <span>Минимум одна цифра</span>
            </div>
            <div class="p-password-rule">
              <i class="ti" [class.ti-circle]="!hasMinLength" [class.ti-check]="hasMinLength"></i>
              <span>Не менее 8 символов</span>
            </div>
          </div>
        </ng-template>
      </extra-password>
    </div>
  `
})
export class PasswordTemplateComponent {
  value: string | null = null;

  get hasLowercase(): boolean {
    return /[a-z]/.test(this.value ?? '');
  }

  get hasUppercase(): boolean {
    return /[A-Z]/.test(this.value ?? '');
  }

  get hasDigit(): boolean {
    return /\d/.test(this.value ?? '');
  }

  get hasMinLength(): boolean {
    return (this.value ?? '').length >= 8;
  }
}

export const Template: StoryObj = {
  name: 'Template',
  render: () => ({
    template: `<app-password-template></app-password-template>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Кастомный контент через `ng-template`: разделитель и список требований к паролю с tabler-иконками.'
      },
      source: {
        language: 'ts',
        code: `
import { ExtraDividerComponent } from '@cdek-it/angular-ui-kit/components/divider';
import { ExtraPasswordComponent, ExtraPasswordFooterDirective } from '@cdek-it/angular-ui-kit/components/password';

@Component({
  standalone: true,
  imports: [ExtraPasswordComponent, ExtraPasswordFooterDirective, ExtraDividerComponent, FormsModule],
  template: \`
    <extra-password
      [(ngModel)]="value"
      [showMaskToggle]="true"
      [showFeedback]="true"
      promptLabel="Введите пароль"
      weakLabel="Слабый"
      mediumLabel="Средний"
      strongLabel="Надёжный"
    >
      <ng-template extraPasswordFooter>
        <extra-divider />
        <div class="p-password-rules">
          <div class="p-password-rule">
            <i class="ti" [class.ti-circle]="!hasLowercase" [class.ti-check]="hasLowercase"></i>
            <span>Минимум одна строчная буква</span>
          </div>
          <div class="p-password-rule">
            <i class="ti" [class.ti-circle]="!hasUppercase" [class.ti-check]="hasUppercase"></i>
            <span>Минимум одна заглавная буква</span>
          </div>
          <div class="p-password-rule">
            <i class="ti" [class.ti-circle]="!hasDigit" [class.ti-check]="hasDigit"></i>
            <span>Минимум одна цифра</span>
          </div>
          <div class="p-password-rule">
            <i class="ti" [class.ti-circle]="!hasMinLength" [class.ti-check]="hasMinLength"></i>
            <span>Не менее 8 символов</span>
          </div>
        </div>
      </ng-template>
    </extra-password>
  \`,
})
export class PasswordTemplateExample {
  value: string | null = null;

  get hasLowercase(): boolean {
    return /[a-z]/.test(this.value ?? '');
  }

  get hasUppercase(): boolean {
    return /[A-Z]/.test(this.value ?? '');
  }

  get hasDigit(): boolean {
    return /\\d/.test(this.value ?? '');
  }

  get hasMinLength(): boolean {
    return (this.value ?? '').length >= 8;
  }
}
        `
      }
    }
  }
};
