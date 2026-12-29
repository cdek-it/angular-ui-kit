import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraButtonComponent } from '../../../../lib/components/button/button.component';
import {
  ExtraTooltipDirective,
  ExtraTooltipEvent,
  ExtraTooltipPosition
} from '../../../../lib/components/tooltip/tooltip.directive';
import { buildTooltipSource, TooltipSourceArgs } from './tooltip-source';

const template = `
<extra-button
  [extra-tooltip]="tooltip"
  [position]="position"
  [event]="event"
  [showDelay]="showDelay"
  [hideDelay]="hideDelay"
  [tooltipDisabled]="tooltipDisabled"
  [label]="label || ''"
></extra-button>
`;
const styles = '';

@Component({
  selector: 'app-tooltip-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTooltipDirective, ExtraButtonComponent],
  template,
  styles
})
export class TooltipDefaultComponent {
  @Input() tooltip: string | undefined;
  @Input() label: string | undefined;
  @Input() position: ExtraTooltipPosition = 'right';
  @Input() event: ExtraTooltipEvent = 'hover';
  @Input() showDelay: number | undefined;
  @Input() hideDelay: number | undefined;
  @Input() tooltipDisabled = false;
}

export const tooltipDefaultRender = (args: TooltipSourceArgs, selector = 'app-tooltip-default') => ({
  props: args,
  template: `<${selector}
  [tooltip]="tooltip"
  [label]="label"
  [position]="position"
  [event]="event"
  [showDelay]="showDelay"
  [hideDelay]="hideDelay"
  [tooltipDisabled]="tooltipDisabled"
></${selector}>`
});

export const Default: StoryObj<TooltipSourceArgs> = {
  name: 'Default',
  render: (args) => tooltipDefaultRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
      },
      source: {
        language: 'ts',
        transform: (_code: string, context: { args: TooltipSourceArgs }) =>
          buildTooltipSource(context.args, {
            selector: 'app-tooltip-default',
            className: 'TooltipDefaultComponent',
            host: 'button'
          })
      }
    }
  }
};
