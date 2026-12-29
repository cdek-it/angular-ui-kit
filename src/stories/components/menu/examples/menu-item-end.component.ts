import { StoryObj } from '@storybook/angular';
import { menuRender, menuSource } from './menu-default.component';
import { MenuArgs } from './menu-source';

const items = [
  { label: 'Открыть реестр', caption: 'Ctrl+O' },
  { label: 'Скачать', caption: 'Ctrl+S' }
];

export const ItemEnd: StoryObj<MenuArgs> = {
  args: { items },
  render: (args) => menuRender(args, true),
  parameters: {
    docs: {
      description: {
        story:
          'Слот `itemEnd` (директива `extraMenuTemplate`) добавляет содержимое в конец пункта — после текста и `caption`, перед `iconEnd`: хоткей, `Badge`, `Tag`. Текст, иконки, выбор и навигацию по-прежнему обеспечивает компонент.'
      },
      source: menuSource({ selector: 'app-menu-item-end', className: 'MenuItemEndComponent', itemEnd: true })
    }
  }
};
