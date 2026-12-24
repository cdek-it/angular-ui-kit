import { Component, Input } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import { ExtraTabsComponent } from '../../../../lib/components/tabs/tabs.component';
import { ExtraTabItemComponent } from '../../../../lib/components/tabs/tab-item.component';

@Component({
  selector: 'app-tabs-with-disabled',
  standalone: true,
  imports: [ExtraTabsComponent, ExtraTabItemComponent],
  template: `
    <extra-tabs [value]="value" [scrollable]="scrollable" [lazy]="lazy">
      <extra-tab-item name="Доступно" icon="ti ti-user">Активная вкладка</extra-tab-item>
      <extra-tab-item name="Тоже доступно" icon="ti ti-settings">Обычная вкладка</extra-tab-item>
      <extra-tab-item name="Недоступно" icon="ti ti-bell" [disabled]="true">Эта вкладка отключена</extra-tab-item>
    </extra-tabs>
  `
})
export class TabsWithDisabledComponent {
  @Input() value = 'Доступно';
  @Input() scrollable = false;
  @Input() lazy = false;
}

const disabledSource = (_code: string, context: { args: { value?: string; scrollable?: boolean; lazy?: boolean } }): string => {
  const { value, scrollable, lazy } = context.args;
  const attrs = [`value="${value ?? 'Доступно'}"`];
  if (scrollable) attrs.push('[scrollable]="true"');
  if (lazy) attrs.push('[lazy]="true"');
  return `<extra-tabs ${attrs.join(' ')}>
  <extra-tab-item name="Доступно" icon="ti ti-user">Активная вкладка</extra-tab-item>
  <extra-tab-item name="Тоже доступно" icon="ti ti-settings">Обычная вкладка</extra-tab-item>
  <extra-tab-item name="Недоступно" icon="ti ti-bell" [disabled]="true">Эта вкладка отключена</extra-tab-item>
</extra-tabs>`;
};

export const WithDisabled: StoryObj = {
  name: 'WithDisabled',
  args: {
    value: 'Доступно',
    scrollable: false,
    lazy: false
  },
  render: (args: any) => ({
    props: args,
    template: `<app-tabs-with-disabled [value]="value" [scrollable]="scrollable" [lazy]="lazy"></app-tabs-with-disabled>`
  }),
  parameters: {
    docs: {
      description: { story: 'Вкладки с заблокированной вкладкой — `[disabled]="true"` на `extra-tab-item`.' },
      source: {
        language: 'html',
        type: 'code',
        transform: disabledSource
      }
    }
  }
};
