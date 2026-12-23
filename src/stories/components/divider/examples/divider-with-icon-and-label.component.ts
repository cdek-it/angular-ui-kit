import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import type { StoryContext } from '@storybook/angular';
import { dividerHtml } from './divider-html';
import {
  ExtraDividerAlign,
  ExtraDividerComponent,
  ExtraDividerLayout,
  ExtraDividerType
} from '../../../../lib/components/divider/divider.component';

/* Вертикальному разделителю нужна высота от родителя: без неё он ровно по контенту,
   и выравнивать внутри нечего — top, center и bottom дают одно и то же. */
const template = `
<div [class]="layout === 'vertical' ? 'flex h-40' : ''">
  <extra-divider [layout]="layout" [type]="type" [align]="align">
    <i [class]="icon"></i>
    <span>{{ content }}</span>
  </extra-divider>
</div>
`;
const styles = '';

@Component({
  selector: 'app-divider-with-icon-and-label',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraDividerComponent],
  template,
  styles
})
export class DividerWithIconAndLabelComponent {
  @Input() layout: ExtraDividerLayout = 'horizontal';
  @Input() type: ExtraDividerType = 'solid';
  @Input() align: ExtraDividerAlign = 'left';
  @Input() icon = 'ti ti-circle-check';
  @Input() content = 'subtitle';
}

export const WithIconAndLabel = {
  render: (args: Record<string, unknown>) => {
    const layout = (args['layout'] as ExtraDividerLayout) ?? 'horizontal';
    const align = (layout === 'vertical' ? args['verticalAlign'] : args['horizontalAlign']) as ExtraDividerAlign;

    return {
      props: { ...args, layout, align },
      template: `<app-divider-with-icon-and-label
  [layout]="layout"
  [type]="type"
  [align]="align"
  [icon]="icon"
  [content]="content"
></app-divider-with-icon-and-label>`
    };
  },
  args: {
    layout: 'horizontal' as const,
    type: 'solid' as const,
    horizontalAlign: 'left',
    verticalAlign: 'center',
    icon: 'ti ti-circle-check',
    content: 'subtitle'
  },
  argTypes: {
    icon: {
      control: 'text',
      description: 'Класс иконки tabler icon',
      table: {
        category: 'Слоты',
        type: { summary: 'string' }
      }
    }
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        transform: (_code: string, context: StoryContext) => {
          const args = context.args as Record<string, unknown>;
          return dividerHtml(
            args,
            `<i class="${args['icon'] ?? 'ti ti-circle-check'}"></i><span>${args['content'] ?? 'subtitle'}</span>`
          );
        }
      }
    }
  }
};
