import { Meta, moduleMetadata } from '@storybook/angular';
import { ExtraTagComponent } from '../../../lib/components/tag/tag.component';
import { Severity, TagSeverityComponent } from './examples/tag-severity.component';
import { Rounded, TagRoundedComponent } from './examples/tag-rounded.component';
import { Icon, TagIconComponent } from './examples/tag-icon.component';

type TagArgs = ExtraTagComponent;

const meta: Meta<TagArgs> = {
  title: 'Components/Misc/Tag',
  component: ExtraTagComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [ExtraTagComponent, TagSeverityComponent, TagRoundedComponent, TagIconComponent]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-tag' },
    docs: {
      source: { language: 'html', type: 'code', transform: () => '<extra-tag value="Tag"></extra-tag>' },
      description: {
        component: `Маркер для элементов интерфейса.

\`\`\`typescript
import { ExtraTagComponent } from '@cdek-it/angular-ui-kit/components/tag';
\`\`\``
      }
    }
  },
  argTypes: {
    // ── Свойства (docs/components-api/tag.md) ─────────────────
    severity: {
      control: 'select',
      options: ['primary', 'secondary', 'info', 'success', 'warning', 'danger'],
      description: 'Вариант стиля',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'primary'" },
        type: { summary: "'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'danger'" }
      }
    },
    value: {
      control: 'text',
      description: 'Текст тега',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    },
    rounded: {
      control: 'boolean',
      description: 'Полное скругление углов',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    icon: {
      control: 'text',
      description: 'Класс иконки tabler icon',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "''" },
        type: { summary: 'string' }
      }
    }
  },
  args: {
    severity: 'primary',
    value: 'Tag',
    rounded: false,
    icon: ''
  }
};

export default meta;

export { Severity, Rounded, Icon };
