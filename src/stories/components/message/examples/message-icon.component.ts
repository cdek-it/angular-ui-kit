import { StoryObj } from '@storybook/angular';
import { messageRender } from './message-default.component';
import { MessageArgs, messageSourceTransform } from './message-source';

export const WithIcon: StoryObj<MessageArgs> = {
  args: { icon: 'ti ti-heart' },
  render: (args) => messageRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Иконка tabler icon: не задана — стандартная по severity; своя — через icon; пустая строка (icon="") скрывает иконку.'
      },
      source: {
        language: 'ts',
        transform: messageSourceTransform({ selector: 'app-message-icon', className: 'MessageIconComponent' })
      }
    }
  }
};
