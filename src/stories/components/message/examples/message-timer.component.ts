import { StoryObj } from '@storybook/angular';
import { messageRender } from './message-default.component';
import { MessageArgs, messageSourceTransform } from './message-source';

export const Timer: StoryObj<MessageArgs> = {
  args: { showTimer: true },
  render: (args) => messageRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Таймер автоскрытия ([showTimer]="true", 3 секунды) — сообщение исчезает само; onClose срабатывает и при автоскрытии, и при закрытии крестиком. Кнопка «Показать снова» возвращает сообщения.'
      },
      source: {
        language: 'ts',
        transform: messageSourceTransform({ selector: 'app-message-timer', className: 'MessageTimerComponent' })
      }
    }
  }
};
