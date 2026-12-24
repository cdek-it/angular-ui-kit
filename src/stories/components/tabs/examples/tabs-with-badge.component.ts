import { Component, Input } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraTabsComponent } from '../../../../lib/components/tabs/tabs.component';
import { ExtraTabItemComponent } from '../../../../lib/components/tabs/tab-item.component';

@Component({
  selector: 'app-tabs-with-badge',
  standalone: true,
  imports: [ExtraTabsComponent, ExtraTabItemComponent],
  template: `
    <extra-tabs [value]="value" [scrollable]="scrollable" [lazy]="lazy">
      <extra-tab-item name="Входящие" icon="ti ti-user" badge="99+" badgeSeverity="danger">Список входящих</extra-tab-item>
      <extra-tab-item name="Отправленные" icon="ti ti-settings" badge="5">Отправленные сообщения</extra-tab-item>
      <extra-tab-item name="Архив" icon="ti ti-bell" badge="2">Архивные записи</extra-tab-item>
    </extra-tabs>
  `
})
export class TabsWithBadgeComponent {
  @Input() value = 'Входящие';
  @Input() scrollable = false;
  @Input() lazy = false;
}

const badgeSource = (_code: string, context: { args: { value?: string; scrollable?: boolean; lazy?: boolean } }): string => {
  const { value, scrollable, lazy } = context.args;
  const attrs = [`value="${value ?? 'Входящие'}"`];
  if (scrollable) attrs.push('[scrollable]="true"');
  if (lazy) attrs.push('[lazy]="true"');
  return `<extra-tabs ${attrs.join(' ')}>
  <extra-tab-item name="Входящие" icon="ti ti-user" badge="99+" badgeSeverity="danger">Список входящих</extra-tab-item>
  <extra-tab-item name="Отправленные" icon="ti ti-settings" badge="5">Отправленные сообщения</extra-tab-item>
  <extra-tab-item name="Архив" icon="ti ti-bell" badge="2">Архивные записи</extra-tab-item>
</extra-tabs>`;
};

export const WithBadge: StoryObj = {
  name: 'WithBadge',
  args: {
    value: 'Входящие',
    scrollable: false,
    lazy: false
  },
  render: (args: any) => ({
    props: args,
    template: `<app-tabs-with-badge [value]="value" [scrollable]="scrollable" [lazy]="lazy"></app-tabs-with-badge>`
  }),
  parameters: {
    docs: {
      description: { story: 'Вкладки с бейджами — `badge`/`badgeSeverity` на `extra-tab-item`.' },
      source: {
        language: 'html',
        type: 'code',
        transform: badgeSource
      }
    }
  }
};
