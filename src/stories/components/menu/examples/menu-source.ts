import type { ExtraMenuComponent } from '../../../../lib/components/menu/menu.component';

export type MenuArgs = ExtraMenuComponent;

export interface MenuSourceOptions {
  selector: string;
  className: string;
  /** Добавить слот itemEnd (директива extraMenuTemplate). */
  itemEnd?: boolean;
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildMenuSource(
  args: Partial<MenuArgs>,
  { selector, className, itemEnd = false }: MenuSourceOptions
): string {
  const attributes = ['[items]="items"'];
  if (args.popup) attributes.push('[popup]="true"');
  if (args.open) attributes.push('[open]="true"');
  if (args.appendTo != null && args.appendTo !== 'body') {
    attributes.push(`appendTo="${escapeAttribute(args.appendTo)}"`);
  }
  if (args.ariaLabel) attributes.push(`ariaLabel="${escapeAttribute(args.ariaLabel)}"`);
  const opening = '    <extra-menu ' + attributes.join(' ') + '>';
  const template = itemEnd
    ? `${opening}
      <ng-template extraMenuTemplate="itemEnd" let-item>{{ item.caption }}</ng-template>
    </extra-menu>`
    : `${opening}</extra-menu>`;
  const items = JSON.stringify(args.items ?? [], null, 2).replace(/\n/g, '\n  ');

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ExtraMenuComponent${itemEnd ? ', ExtraMenuTemplateDirective' : ''} } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraMenuComponent${itemEnd ? ', ExtraMenuTemplateDirective' : ''}],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  items = ${items};
}
`;
}

export const menuSourceTransform =
  (options: MenuSourceOptions) =>
  (_code: string, context: { args: MenuArgs }): string =>
    buildMenuSource(context.args, options);
