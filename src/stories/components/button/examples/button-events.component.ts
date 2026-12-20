import type { StoryContext, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ButtonRenderArgs, buttonSource, renderButton } from './button-example';

const source = {
  language: 'html' as const,
  transform: (_code: string, context: StoryContext) => buttonSource(context.args as ButtonRenderArgs)
};

export const Events: StoryObj<ButtonRenderArgs> = {
  render: (args) => renderButton(args),
  args: { label: 'Events', onClick: fn(), onFocus: fn(), onBlur: fn() },
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'Нативные события кнопки: click, focus и blur.' },
      source
    }
  }
};
