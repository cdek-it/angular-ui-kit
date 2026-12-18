import { StoryObj } from '@storybook/angular';
import { menuRender, menuSource } from './menu-default.component';
import { MenuArgs } from './menu-source';

const items = [
  { label: 'Файл', items: [{ label: 'Создать' }, { label: 'Открыть' }] },
  { label: 'Правка', items: [{ label: 'Копировать' }, { label: 'Вставить' }] }
];

export const Grouped: StoryObj<MenuArgs> = {
  args: { items },
  render: (args) => menuRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Группировка пунктов меню через label у родительского элемента.'
      },
      source: menuSource({ selector: 'app-menu-grouped', className: 'MenuGroupedComponent' })
    }
  }
};
