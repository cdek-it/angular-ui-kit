import { Component } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraButtonComponent } from '../../../../lib/components/button/button.component';
import { ExtraToastComponent } from '../../../../lib/components/toast/toast.component';
import { ExtraToastService } from '../../../../lib/components/toast/toast.service';

const template = `
<extra-toast key="fixed-timer"></extra-toast>

<p>Тост не исчезает сам, линия таймера зафиксирована.</p>

<extra-button label="Показать с фиксированным таймером" (click)="show()"></extra-button>
`;

@Component({
  selector: 'app-toast-fixed-timer',
  standalone: true,
  imports: [ExtraToastComponent, ExtraButtonComponent],
  template
})
export class ToastFixedTimerComponent {
  constructor(private readonly toastService: ExtraToastService) {}

  show(): void {
    this.toastService.add({
      key: 'fixed-timer',
      severity: 'info',
      message: 'Груз принят',
      caption: 'Таймер зафиксирован',
      timer: false,
      showTimer: true,
      timerFixed: true,
      showClose: true
    });
  }
}

export const FixedTimer: StoryObj = {
  name: 'Фиксированный таймер',
  render: () => ({
    template: `<app-toast-fixed-timer></app-toast-fixed-timer>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'ts',
        code: `
import { Component } from '@angular/core';
import { ExtraButtonComponent, ExtraToastComponent, ExtraToastService } from '@cdek-it/angular-ui-kit';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ExtraToastComponent, ExtraButtonComponent],
  template: \`
    <extra-toast key="fixed-timer"></extra-toast>
    <extra-button label="Показать с фиксированным таймером" (click)="show()"></extra-button>
  \`,
})
export class ExampleComponent {
  constructor(private toastService: ExtraToastService) {}

  show(): void {
    this.toastService.add({
      key: 'fixed-timer',
      severity: 'info',
      message: 'Груз принят',
      caption: 'Таймер зафиксирован',
      timer: false,
      showTimer: true,
      timerFixed: true,
      showClose: true,
    });
  }
}
        `
      }
    }
  }
};
