import { Component, ViewChild } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraMenuComponent, ExtraMenuItem } from '../../../../lib/components/menu/menu.component';
import { ExtraButtonComponent } from '../../../../lib/components/button/button.component';

const template = `
<div>
  <extra-button label="Действия с заказом" variant="secondary" (click)="toggle($event)"></extra-button>
  <extra-menu #menuRef [items]="items" [popup]="true"></extra-menu>
</div>
`;

@Component({
  selector: 'app-menu-popup',
  standalone: true,
  imports: [ExtraMenuComponent, ExtraButtonComponent],
  template
})
export class MenuPopupComponent {
  @ViewChild('menuRef') menuRef!: ExtraMenuComponent;

  items: ExtraMenuItem[] = [
    { label: 'Создать отправление', icon: 'ti ti-file-plus' },
    { label: 'Найти по трек-номеру', icon: 'ti ti-search' },
    { separator: true },
    { label: 'Экспорт данных', icon: 'ti ti-download' }
  ];

  toggle(event: Event): void {
    this.menuRef.toggle(event);
  }
}

export const Popup: StoryObj = {
  name: 'Popup',
  render: () => ({ template: `<app-menu-popup></app-menu-popup>` }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Меню вызывается по нажатию на кнопку. Используйте метод toggle() для показа/скрытия.'
      },
      source: {
        language: 'ts',
        code: `import { Component, ViewChild } from '@angular/core';
import { ExtraButtonComponent, ExtraMenuComponent, ExtraMenuItem } from '@cdek-it/angular-ui-kit';

@Component({
  selector: 'app-menu-popup',
  standalone: true,
  imports: [ExtraMenuComponent, ExtraButtonComponent],
  template: \`
    <div>
      <extra-button label="Действия с заказом" variant="secondary" (click)="toggle($event)"></extra-button>
      <extra-menu #menuRef [items]="items" [popup]="true"></extra-menu>
    </div>
  \`
})
export class MenuPopupComponent {
  @ViewChild('menuRef') menuRef!: ExtraMenuComponent;

  items: ExtraMenuItem[] = [
    { label: 'Создать отправление', icon: 'ti ti-file-plus' },
    { label: 'Найти по трек-номеру', icon: 'ti ti-search' },
    { separator: true },
    { label: 'Экспорт данных', icon: 'ti ti-download' }
  ];

  toggle(event: Event): void {
    this.menuRef.toggle(event);
  }
}`
      }
    }
  }
};
