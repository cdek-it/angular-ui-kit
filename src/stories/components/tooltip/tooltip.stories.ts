import { Meta, moduleMetadata } from '@storybook/angular';
import { ExtraTooltipDirective as TooltipDirective } from '../../../lib/components/tooltip/tooltip.directive';
import { Default, TooltipDefaultComponent } from './examples/tooltip-default.component';
import { Delay } from './examples/tooltip-delay.component';
import { EventFocus, TooltipEventComponent } from './examples/tooltip-event.component';
import { Positions, TooltipPositionsComponent } from './examples/tooltip-positions.component';

type TooltipArgs = TooltipDirective & { label?: string };

const meta: Meta<TooltipArgs> = {
  title: 'Components/Overlay/Tooltip',
  // @ts-ignore — component ожидает компонент, а тут атрибутная директива
  component: TooltipDirective,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [TooltipDirective, TooltipDefaultComponent, TooltipEventComponent, TooltipPositionsComponent]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-tooltip' },
    docs: {
      description: {
        component: `Компонент для отображения информационного текста при наведении на элемент.

\`\`\`typescript
import { ExtraTooltipDirective as TooltipDirective } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    }
  },
  argTypes: {
    // ── Props ────────────────────────────────────────────────
    tooltip: {
      control: 'text',
      description: 'Текст внутри подсказки.',
      table: { category: 'Props', type: { summary: 'string' } }
    },
    label: {
      control: 'text',
      description: 'Текст кнопки-примера (не является свойством директивы).',
      table: { category: 'Props', type: { summary: 'string' } }
    },
    position: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Позиция подсказки относительно элемента.',
      table: {
        category: 'Props',
        defaultValue: { summary: 'right' },
        type: { summary: "'top' | 'bottom' | 'left' | 'right'" }
      }
    },
    event: {
      control: 'select',
      options: ['hover', 'focus', 'both'],
      description: 'Событие, по которому показывается подсказка.',
      table: {
        category: 'Props',
        defaultValue: { summary: 'hover' },
        type: { summary: "'hover' | 'focus' | 'both'" }
      }
    },
    showDelay: {
      control: 'number',
      description: 'Задержка перед появлением в миллисекундах.',
      table: { category: 'Props', type: { summary: 'number' } }
    },
    hideDelay: {
      control: 'number',
      description: 'Задержка перед скрытием в миллисекундах.',
      table: { category: 'Props', type: { summary: 'number' } }
    },
    tooltipDisabled: {
      control: 'boolean',
      description: 'Отключает подсказку. Названо не `disabled`, чтобы не конфликтовать с одноимённым свойством хост-компонента.',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    }
  },
  args: {
    tooltip: 'Это текст подсказки',
    label: 'Наведи на меня',
    position: 'right',
    event: 'hover',
    tooltipDisabled: false
  }
};

export default meta;

export { Default, Positions, Delay, EventFocus };
