import { StoryObj } from '@storybook/angular';
import { messageRender } from './message-default.component';
import { MessageArgs, messageSourceTransform } from './message-source';

export const WithClose: StoryObj<MessageArgs> = {
  args: { showClose: true },
  render: (args) => messageRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Кнопка закрытия ([show-close]="true") во всех severity. При закрытии срабатывает событие onClose.'
      },
      source: {
        language: 'ts',
        transform: messageSourceTransform({ selector: 'app-message-close', className: 'MessageCloseComponent' })
      }
    }
  }
};
