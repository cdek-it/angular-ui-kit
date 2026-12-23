import { StoryObj } from '@storybook/angular';
import { menuRender, menuSource } from './menu-default.component';
import { MenuArgs } from './menu-source';

const items = [
  { label: 'Создать отправление', icon: 'ti ti-file-plus' },
  { label: 'Открыть список заказов', icon: 'ti ti-folder-open' },
  { label: 'Сохранить черновик', icon: 'ti ti-device-floppy' }
];

export const WithIcons: StoryObj<MenuArgs> = {
  args: { items },
  render: (args) => menuRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Пункты меню с иконками.'
      },
      source: menuSource({ selector: 'app-menu-with-icons', className: 'MenuWithIconsComponent' })
    }
  }
};
