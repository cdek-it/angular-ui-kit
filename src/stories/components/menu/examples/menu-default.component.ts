import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import {
  ExtraMenuAppendTo,
  ExtraMenuComponent,
  ExtraMenuItem,
  ExtraMenuItemSelectEvent
} from '../../../../lib/components/menu/menu.component';
import { ExtraMenuTemplateDirective } from '../../../../lib/components/menu/menu-template.directive';
import { MenuArgs, MenuSourceOptions, menuSourceTransform } from './menu-source';

@Component({
  selector: 'app-menu-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraMenuComponent, ExtraMenuTemplateDirective],
  template: `
    @if (itemEnd) {
      <extra-menu [items]="items" [popup]="popup" [open]="open" [appendTo]="appendTo" [ariaLabel]="ariaLabel">
        <ng-template extraMenuTemplate="itemEnd" let-item>{{ item.caption }}</ng-template>
      </extra-menu>
    } @else {
      <extra-menu [items]="items" [popup]="popup" [open]="open" [appendTo]="appendTo" [ariaLabel]="ariaLabel" />
    }
  `
})
export class MenuDefaultComponent {
  @Input() items: ExtraMenuItem[] = [];
  @Input() popup = false;
  @Input() open = false;
  @Input() appendTo: ExtraMenuAppendTo = 'body';
  @Input() ariaLabel: string | undefined;
  @Input() itemEnd = false;
}

export type { ExtraMenuItemSelectEvent };

/** Биндит только заданные Controls: незаданные входы остаются со значениями по умолчанию компонента. */
export const menuRender = (args: Record<string, unknown>, itemEnd = false) => {
  const names = ['items', 'popup', 'open', 'appendTo', 'ariaLabel'].filter((name) => args[name] !== undefined);
  const binding = itemEnd ? ' [itemEnd]="true"' : '';
  return {
    props: args,
    template: `<app-menu-default ${names.map((name) => `[${name}]="${name}"`).join(' ')}${binding}></app-menu-default>`
  };
};

export const menuSource = (options: MenuSourceOptions) => ({
  language: 'ts',
  transform: menuSourceTransform(options)
});

export const Default: StoryObj<MenuArgs> = {
  render: (args) => menuRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивный пример inline-меню: пункты и `ariaLabel` меняются через Controls. Всплывающий режим — в истории Popup: ему нужен триггер.'
      },
      source: menuSource({ selector: 'app-menu-default', className: 'MenuDefaultComponent' })
    }
  }
};
