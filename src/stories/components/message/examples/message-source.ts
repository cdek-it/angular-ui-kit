import type { ExtraMessageComponent } from '../../../../lib/components/message/message.component';

export type MessageArgs = Omit<Partial<ExtraMessageComponent>, 'onClose'> & { onClose: () => void };

export interface MessageSourceOptions {
  selector: string;
  className: string;
  withFooter?: boolean;
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const escapeTemplate = (value: string): string =>
  value.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

const messageTemplate = (args: MessageArgs, withFooter: boolean): string => {
  const parts = ['severity="' + args.severity + '"'];
  for (const name of ['message', 'caption'] as const) {
    if (args[name]) parts.push(name + '="' + escapeAttribute(args[name]) + '"');
  }
  if (args.icon !== undefined) parts.push('icon="' + escapeAttribute(args.icon) + '"');
  const boolDefaults = { showIcon: true, showClose: true, showTimer: false, fluid: false } as const;
  for (const name of ['showIcon', 'showClose', 'showTimer', 'fluid'] as const) {
    if (args[name] !== undefined && args[name] !== boolDefaults[name])
      parts.push('[' + name + ']="' + args[name] + '"');
  }
  if (args.size && args.size !== 'base') parts.push('size="' + args.size + '"');
  parts.push('(onClose)="onClose()"');
  const footer = withFooter
    ? '\n>\n  <ng-template extraMessageTemplate="footer">\n    <button type="button" class="message-footer-action">Повторить</button>\n  </ng-template>\n</extra-message>'
    : '\n></extra-message>';
  return '<extra-message\n  ' + parts.join('\n  ') + footer;
};

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildMessageSource(
  args: MessageArgs,
  { selector, className, withFooter = false }: MessageSourceOptions
): string {
  const imports = withFooter ? ['ExtraMessageComponent', 'ExtraMessageTemplateDirective'] : ['ExtraMessageComponent'];
  const template = messageTemplate(args, withFooter)
    .split('\n')
    .map((line) => '    ' + line)
    .join('\n');

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${imports.join(', ')} } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [${imports.join(', ')}],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {
  onClose(): void {}
}
`;
}

export const messageSourceTransform =
  (options: MessageSourceOptions) =>
  (_code: string, context: { args: MessageArgs }): string =>
    buildMessageSource(context.args, options);
