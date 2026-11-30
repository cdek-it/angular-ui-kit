import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { ExtraBreadcrumbComponent as BreadcrumbComponent } from '../../../lib/components/breadcrumb/breadcrumb.component';
import { Basic as BasicStory, BreadcrumbBasicComponent } from './examples/breadcrumb-basic.component';
import { BreadcrumbIconsOnlyComponent, IconsOnly as IconsOnlyStory } from './examples/breadcrumb-icons-only.component';
import { commonHome, commonItems, iconOnlyItems } from './breadcrumb.data';

type BreadcrumbArgs = BreadcrumbComponent;

const meta: Meta<BreadcrumbArgs> = {
  title: 'Components/Menu/Breadcrumb',
  component: BreadcrumbComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [BreadcrumbComponent, BreadcrumbBasicComponent, BreadcrumbIconsOnlyComponent]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-breadcrumb' },
    docs: {
      description: {
        component: `Компонент навигации, показывающий путь к текущей странице.

\`\`\`typescript
import { ExtraBreadcrumbComponent } from '@cdek-it/angular-ui-kit';
\`\`\``
      },
      source: {
        language: 'html',
        type: 'code',
        transform: () => '<extra-breadcrumb [model]="model" [home]="home"></extra-breadcrumb>'
      }
    }
  },
  argTypes: {
    // ── Props ────────────────────────────────────────────────
    model: {
      control: 'object',
      description: 'Массив элементов меню',
      table: {
        category: 'Props',
        defaultValue: { summary: '[]' },
        type: { summary: 'ExtraMenuItem[]' }
      }
    },
    home: {
      control: 'object',
      description: 'Элемент для иконки «Домой»',
      table: {
        category: 'Props',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'ExtraMenuItem' }
      }
    }
  },
  args: {
    model: commonItems,
    home: commonHome
  }
};

export default meta;
type Story = StoryObj<BreadcrumbArgs>;

const sourceFromArgs = (args: BreadcrumbArgs): string =>
  `<extra-breadcrumb [model]="model"${args.home ? ' [home]="home"' : ''}></extra-breadcrumb>`;

// ── Default ──────────────────────────────────────────────────────────────────
export const Default: Story = {
  name: 'Default',
  render: (args) => ({
    props: args,
    template: `<extra-breadcrumb [model]="model" [home]="home"></extra-breadcrumb>`
  }),
  parameters: {
    docs: {
      description: {
        story: 'Базовый пример компонента.'
      },
      source: {
        language: 'html',
        type: 'code',
        transform: (_code: string, context: { args: BreadcrumbArgs }) => sourceFromArgs(context.args ?? {})
      }
    }
  }
};

// ── Re-exports from example components ────────────────────────────────────
export const Basic: Story = {
  ...BasicStory,
  args: { model: commonItems, home: commonHome },
  parameters: {
    ...BasicStory.parameters,
    controls: { disable: true },
    docs: {
      ...(BasicStory.parameters?.['docs'] ?? {}),
      description: { story: 'Хлебные крошки с текстом и иконками.' },
      source: {
        language: 'html',
        type: 'code',
        code: '<extra-breadcrumb [model]="model" [home]="home"></extra-breadcrumb>'
      }
    }
  }
};

export const IconsOnly: Story = {
  ...IconsOnlyStory,
  args: { model: iconOnlyItems, home: commonHome },
  parameters: {
    ...IconsOnlyStory.parameters,
    controls: { disable: true },
    docs: {
      ...(IconsOnlyStory.parameters?.['docs'] ?? {}),
      description: { story: 'Хлебные крошки только с иконками, без текста.' },
      source: {
        language: 'html',
        type: 'code',
        code: '<extra-breadcrumb [model]="model" [home]="home"></extra-breadcrumb>'
      }
    }
  }
};
