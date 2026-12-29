import { StoryObj } from '@storybook/angular';
import { menuRender, menuSource } from './menu-default.component';
import { MenuArgs } from './menu-source';

const items = [{ label: 'Новый заказ' }, { label: 'Поиск отправления' }, { separator: true }, { label: 'Экспорт' }];

export const Basic: StoryObj<MenuArgs> = {
  args: { items },
  render: (args) => menuRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Базовый вариант inline-меню без иконок.'
      },
      source: menuSource({ selector: 'app-menu-basic', className: 'MenuBasicComponent' })
    }
  }
};
