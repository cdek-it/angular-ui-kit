import { StoryObj } from '@storybook/angular';
import { messageRender } from './message-default.component';
import { MessageArgs, messageSourceTransform } from './message-source';

export const Fluid: StoryObj<MessageArgs> = {
  args: { fluid: true },
  render: (args) => messageRender(args),
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'ts',
        transform: messageSourceTransform({ selector: 'app-message-fluid', className: 'MessageFluidComponent' })
      }
    }
  }
};
