import { afterNextRender, Component } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraToastComponent } from '../../../../lib/components/toast/toast.component';
import { ExtraToastService } from '../../../../lib/components/toast/toast.service';

const template = `
<extra-toast key="fixed-timer"></extra-toast>
`;

@Component({
  selector: 'app-toast-fixed-timer',
  standalone: true,
  imports: [ExtraToastComponent],
  template
})
export class ToastFixedTimerComponent {
  constructor(private readonly toastService: ExtraToastService) {
    afterNextRender(() => this.show());
  }

  private show(): void {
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
import { afterNextRender, Component } from '@angular/core';
import { ExtraToastComponent, ExtraToastService } from '@cdek-it/angular-ui-kit';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ExtraToastComponent],
  template: \`<extra-toast key="fixed-timer"></extra-toast>\`,
})
export class ExampleComponent {
  constructor(private toastService: ExtraToastService) {
    afterNextRender(() => this.show());
  }

  private show(): void {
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
