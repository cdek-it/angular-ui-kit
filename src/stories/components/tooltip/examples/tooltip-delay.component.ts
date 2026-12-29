import { StoryObj } from '@storybook/angular';
import { tooltipDefaultRender } from './tooltip-default.component';
import { buildTooltipSource, TooltipSourceArgs } from './tooltip-source';

export const Delay: StoryObj<TooltipSourceArgs> = {
  render: (args) => tooltipDefaultRender(args),
  args: {
    tooltip: 'Подсказка с задержкой 1с',
    showDelay: 1000,
    label: 'Задержка появления (1с)'
  },
  parameters: {
    docs: {
      description: { story: 'Подсказка может появляться или скрываться с задержкой в миллисекундах.' },
      source: {
        language: 'ts',
        transform: (_code: string, context: { args: TooltipSourceArgs }) =>
          buildTooltipSource(context.args, {
            selector: 'app-tooltip-delay',
            className: 'TooltipDelayComponent',
            host: 'button'
          })
      }
    }
  }
};
