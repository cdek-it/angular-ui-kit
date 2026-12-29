import { Meta, moduleMetadata } from '@storybook/angular';
import { ExtraMenuComponent } from '../../../lib/components/menu/menu.component';
import { MenuArgs } from './examples/menu-source';
import { Default, MenuDefaultComponent } from './examples/menu-default.component';
import { MenuPopupComponent, Popup } from './examples/menu-popup.component';
import { Basic } from './examples/menu-basic.component';
import { WithIcons } from './examples/menu-with-icons.component';
import { Grouped } from './examples/menu-grouped.component';
import { ItemEnd } from './examples/menu-item-end.component';

const meta: Meta<MenuArgs> = {
  title: 'Components/Menu/Menu',
  component: ExtraMenuComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MenuDefaultComponent, MenuPopupComponent] })],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component: `Панель со списком пунктов: действия или навигация. Поддерживает inline-отображение и всплывающий режим (\`popup\`) у триггера, группы пунктов (\`ExtraMenuGroup\`) и пункты с подписью (\`caption\`).

Слоты (передаются через директиву \`extraMenuTemplate\`):
- \`itemEnd\` — содержимое в конце пункта, например хоткей (контекст \`let-item\`)

\`\`\`typescript
import { ExtraMenuComponent, ExtraMenuTemplateDirective } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    },
    designTokens: { prefix: '--p-menu' }
  },
  argTypes: {
    items: {
      control: 'object',
      description: 'Пункты меню, группы и разделители.',
      table: {
        category: 'Свойства',
        defaultValue: { summary: '[]' },
        type: { summary: 'ExtraMenuItem[]' }
      }
    },
    popup: {
      control: 'boolean',
      description: 'Режим popup — меню отображается при вызове метода toggle()/show().',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    open: {
      control: 'boolean',
      description: 'Управляемая видимость popup-меню.',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    },
    appendTo: {
      control: 'text',
      description: 'Контейнер рендера overlay.',
      table: {
        category: 'Свойства',
        defaultValue: { summary: "'body'" },
        type: { summary: "'body' | 'self' | ExtraMenuElementLike" }
      }
    },
    ariaLabel: {
      control: 'text',
      description: 'Доступное имя меню.',
      table: {
        category: 'Свойства',
        type: { summary: 'string' }
      }
    },
    onItemSelect: {
      control: false,
      description: 'Выбран пункт меню.',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<ExtraMenuItemSelectEvent>' }
      }
    },
    onShow: {
      control: false,
      description: 'Срабатывает при открытии всплывающего меню.',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<void>' }
      }
    },
    onHide: {
      control: false,
      description: 'Срабатывает при закрытии всплывающего меню.',
      table: {
        category: 'События',
        type: { summary: 'EventEmitter<void>' }
      }
    }
  },
  args: {
    items: [
      { label: 'Кабинет', icon: 'ti ti-user' },
      { label: 'Скачать реестр', caption: 'Ctrl+E', icon: 'ti ti-download' },
      { separator: true },
      { label: 'Выйти', icon: 'ti ti-logout' }
    ],
    popup: false,
    open: false,
    appendTo: 'body'
  }
};

export default meta;

export { Default, Popup, Basic, WithIcons, Grouped, ItemEnd };
