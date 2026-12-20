import type { StoryContext, StoryObj } from '@storybook/angular';
import { ButtonRenderArgs, buttonSource, renderButton } from './button-example';

const source = {
  language: 'html' as const,
  transform: (_code: string, context: StoryContext) => buttonSource(context.args as ButtonRenderArgs)
};

export const Badge: StoryObj<ButtonRenderArgs> = {
  render: (args) => renderButton(args),
  args: { label: 'Badge', showBadge: true, badge: '2' },
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'Бейдж поверх кнопки (`showBadge` + `badge`).' },
      source
    }
  }
};
