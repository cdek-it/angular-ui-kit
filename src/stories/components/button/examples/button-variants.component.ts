import type { StoryContext, StoryObj } from '@storybook/angular';
import { ButtonRenderArgs, buttonSource, renderButton } from './button-example';

const source = {
  language: 'html' as const,
  transform: (_code: string, context: StoryContext) => buttonSource(context.args as ButtonRenderArgs)
};

export const Variants: StoryObj<ButtonRenderArgs> = {
  render: (args) => renderButton(args),
  args: { label: 'Secondary', variant: 'secondary' },
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'Кнопка варианта secondary.' },
      source
    }
  }
};
