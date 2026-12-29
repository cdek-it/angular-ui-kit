import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraButtonComponent } from '../../../../lib/components/button/button.component';
import { ExtraTooltipDirective } from '../../../../lib/components/tooltip/tooltip.directive';

const template = `
<div class="grid grid-cols-2 gap-4 p-24">
  <div class="flex items-center justify-center min-h-30">
    <extra-button extra-tooltip="Подсказка сверху" position="top" label="Top"></extra-button>
  </div>
  <div class="flex items-center justify-center min-h-30">
    <extra-button extra-tooltip="Подсказка справа" position="right" label="Right"></extra-button>
  </div>
  <div class="flex items-center justify-center min-h-30">
    <extra-button extra-tooltip="Подсказка снизу" position="bottom" label="Bottom"></extra-button>
  </div>
  <div class="flex items-center justify-center min-h-30">
    <extra-button extra-tooltip="Подсказка слева" position="left" label="Left"></extra-button>
  </div>
</div>
`;
const styles = '';

@Component({
  selector: 'app-tooltip-positions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTooltipDirective, ExtraButtonComponent],
  template,
  styles
})
export class TooltipPositionsComponent {}

export const Positions: StoryObj = {
  render: () => ({
    template: `<app-tooltip-positions></app-tooltip-positions>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Подсказка позиционируется относительно хост-элемента (top/right/bottom/left). ' +
          'Если в выбранной позиции не хватает места, PrimeNG автоматически переключается на ближайшую подходящую.'
      },
      source: {
        language: 'ts',
        code: `
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ExtraButtonComponent, ExtraTooltipDirective } from '@cdek-it/angular-ui-kit';

@Component({
  selector: 'app-tooltip-positions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTooltipDirective, ExtraButtonComponent],
  template: \`${template}\`
})
export class TooltipPositionsComponent {}
        `
      }
    }
  }
};
