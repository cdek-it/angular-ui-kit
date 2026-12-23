import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { ExtraBadgeComponent } from '../../../lib/components/badge/badge.component';

const badgeTemplate = (args: Partial<ExtraBadgeComponent>): string => {
  const parts: string[] = [];
  if (args.severity && args.severity !== 'primary') parts.push(`severity="${args.severity}"`);
  if (args.dot) parts.push('[dot]="true"');
  else if (args.value !== undefined && args.value !== '') parts.push(`value="${args.value}"`);
  if (args.size && args.size !== 'base') parts.push(`size="${args.size}"`);
  return parts.length ? `<extra-badge\n  ${parts.join('\n  ')}\n></extra-badge>` : '<extra-badge></extra-badge>';
};

const meta: Meta<ExtraBadgeComponent> = {
  title: 'Components/Misc/Badge',
  component: ExtraBadgeComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [ExtraBadgeComponent]
    })
  ],
  parameters: {
    docs: {
      source: {
        language: 'html',
        type: 'code',
        transform: (_source: string, context: { args: Partial<ExtraBadgeComponent> }) => badgeTemplate(context.args)
      },
      description: {
        component: `Компактный индикатор статуса или числового значения. Используется для отображения счётчиков, меток и статусов.

\`\`\`typescript
import { ExtraBadgeComponent } from '@cdek-it/angular-ui-kit/components/badge';
\`\`\``
      }
    },
    designTokens: { prefix: '--p-badge' }
  },
  argTypes: {
    // ── Props ────────────────────────────────────────────────
    severity: {
      control: 'select',
      options: ['primary', 'info', 'success', 'warning', 'danger'],
      description: 'Цветовая схема бейджа',
      table: {
        category: 'Props',
        defaultValue: { summary: "'primary'" },
        type: { summary: "'primary' | 'info' | 'success' | 'warning' | 'danger'" }
      }
    },
    value: {
      control: 'text',
      description: 'Отображаемое значение бейджа',
      table: {
        category: 'Props',
        defaultValue: { summary: "''" },
        type: { summary: 'string | number' }
      }
    },
    dot: {
      control: 'boolean',
      description: 'Режим точки-индикатора без значения; приоритетнее value',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    size: {
      control: 'select',
      options: ['small', 'base', 'large'],
      description: 'Размер бейджа',
      table: {
        category: 'Props',
        defaultValue: { summary: "'base'" },
        type: { summary: "'small' | 'base' | 'large'" }
      }
    }
  },
  args: {
    severity: 'primary',
    value: '8',
    dot: false,
    size: 'base'
  }
};

export default meta;
type Story = StoryObj<ExtraBadgeComponent>;

// ── Default ──────────────────────────────────────────────────────────────────

export const Default: Story = {
  name: 'Default',
  render: (args) => ({ props: args, template: badgeTemplate(args) }),
  args: {
    severity: 'primary',
    value: '8',
    dot: false,
    size: 'base'
  },
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
      }
    }
  }
};

// ── Dot ──────────────────────────────────────────────────────────────────────

export const Dot: Story = {
  name: 'Dot',
  render: (args) => ({ props: args, template: badgeTemplate(args) }),
  args: {
    severity: 'primary',
    value: '',
    dot: true,
    size: 'base'
  }
};
