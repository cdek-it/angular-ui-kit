import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraInputTextComponent } from '../../../../lib/components/inputtext/inputtext.component';
import {
  ExtraTooltipDirective,
  ExtraTooltipEvent,
  ExtraTooltipPosition
} from '../../../../lib/components/tooltip/tooltip.directive';
import { buildTooltipSource, TooltipSourceArgs } from './tooltip-source';

const template = `
<span
  class="inline-block"
  [extra-tooltip]="tooltip"
  [position]="position"
  [event]="event"
  [showDelay]="showDelay"
  [hideDelay]="hideDelay"
  [tooltipDisabled]="tooltipDisabled"
>
  <extra-input-text [placeholder]="label || ''"></extra-input-text>
</span>
`;
const styles = '';

@Component({
  selector: 'app-tooltip-event',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTooltipDirective, ExtraInputTextComponent],
  template,
  styles
})
export class TooltipEventComponent {
  @Input() tooltip: string | undefined;
  @Input() label: string | undefined;
  @Input() position: ExtraTooltipPosition = 'right';
  @Input() event: ExtraTooltipEvent = 'hover';
  @Input() showDelay: number | undefined;
  @Input() hideDelay: number | undefined;
  @Input() tooltipDisabled = false;
}

export const EventFocus: StoryObj<TooltipSourceArgs> = {
  name: 'Event',
  render: (args) => ({
    props: args,
    template: `<app-tooltip-event
  [tooltip]="tooltip"
  [label]="label"
  [position]="position"
  [event]="event"
  [showDelay]="showDelay"
  [hideDelay]="hideDelay"
  [tooltipDisabled]="tooltipDisabled"
></app-tooltip-event>`
  }),
  args: {
    tooltip: 'Введите ваше имя',
    event: 'focus',
    label: 'Кликни для фокуса'
  },
  parameters: {
    docs: {
      description: { story: 'Подсказка может реагировать на фокус элемента вместо наведения.' },
      source: {
        language: 'ts',
        transform: (_code: string, context: { args: TooltipSourceArgs }) =>
          buildTooltipSource(context.args, {
            selector: 'app-tooltip-event',
            className: 'TooltipEventComponent',
            host: 'input'
          })
      }
    }
  }
};
