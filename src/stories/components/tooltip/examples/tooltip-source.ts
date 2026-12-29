import type { ExtraTooltipEvent, ExtraTooltipPosition } from '../../../../lib/components/tooltip/tooltip.directive';

export interface TooltipSourceArgs {
  tooltip?: string;
  label?: string;
  position?: ExtraTooltipPosition;
  event?: ExtraTooltipEvent;
  showDelay?: number;
  hideDelay?: number;
  tooltipDisabled?: boolean;
}

export type TooltipHost = 'button' | 'input';

const escapeAttr = (value: string): string => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Шаблон попадает в template-literal сгенерированного кода, поэтому экранируем его спецсимволы.
const escapeTemplate = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

function tooltipAttributes(args: TooltipSourceArgs): string[] {
  const attributes: string[] = [];

  if (args.tooltip) attributes.push(`extra-tooltip="${escapeAttr(args.tooltip)}"`);
  if (args.position && args.position !== 'right') attributes.push(`position="${args.position}"`);
  if (args.event && args.event !== 'hover') attributes.push(`event="${args.event}"`);
  if (args.showDelay) attributes.push(`[showDelay]="${args.showDelay}"`);
  if (args.hideDelay) attributes.push(`[hideDelay]="${args.hideDelay}"`);
  if (args.tooltipDisabled) attributes.push('[tooltipDisabled]="true"');

  return attributes;
}

function hostTemplate(args: TooltipSourceArgs, host: TooltipHost): string {
  const attributes = tooltipAttributes(args);

  if (host === 'input') {
    const placeholder = args.label ? ` placeholder="${escapeAttr(args.label)}"` : '';
    return [
      `<span ${['class="inline-block"', ...attributes].join(' ')}>`,
      `  <extra-input-text${placeholder}></extra-input-text>`,
      '</span>'
    ].join('\n');
  }

  if (args.label) attributes.push(`label="${escapeAttr(args.label)}"`);
  return `<extra-button${attributes.map((attribute) => `\n  ${attribute}`).join('')}\n></extra-button>`;
}

/** Собирает полный TS-код примера из текущих значений Controls. */
export function buildTooltipSource(
  args: TooltipSourceArgs,
  { selector, className, host }: { selector: string; className: string; host: TooltipHost }
): string {
  const hostImport = host === 'input' ? 'ExtraInputTextComponent' : 'ExtraButtonComponent';
  const template = hostTemplate(args, host)
    .split('\n')
    .map((line) => `    ${line}`)
    .join('\n');

  return `import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ${hostImport}, ExtraTooltipDirective } from '@cdek-it/angular-ui-kit';

@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTooltipDirective, ${hostImport}],
  template: \`
${escapeTemplate(template)}
  \`
})
export class ${className} {}
`;
}
