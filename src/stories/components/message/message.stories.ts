import { Meta, moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ExtraMessageComponent } from '../../../lib/components/message/public_api';
import { Default, MessageDefaultComponent } from './examples/message-default.component';
import { Success, Warning, Danger, Secondary } from './examples/message-severity.component';
import { Timer } from './examples/message-timer.component';
import { WithClose } from './examples/message-close.component';
import { WithIcon } from './examples/message-icon.component';
import { MessageSlotsComponent, Slots } from './examples/message-slots.component';
import { Fluid } from './examples/message-fluid.component';
import { MessageArgs } from './examples/message-source';

const meta: Meta<MessageArgs> = {
  title: 'Components/Feedback/Message',
  component: ExtraMessageComponent,
  tags: ['autodocs', 'message'],
  decorators: [moduleMetadata({ imports: [ExtraMessageComponent, MessageDefaultComponent, MessageSlotsComponent] })],
  parameters: {
    designTokens: { prefix: '--p-message' },
    docs: {
      description: {
        component: `Сообщение-уведомление.

\`\`\`typescript
import { ExtraMessageComponent } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    }
  },
  argTypes: {
    severity: {
      control: 'select',
      options: ['secondary', 'info', 'success', 'warning', 'danger'],
      description: 'Тип сообщения'
    },
    showTimer: { control: 'boolean', description: 'Таймер автоскрытия (3 секунды)' },
    message: { control: 'text', description: 'Заголовок сообщения' },
    caption: { control: 'text', description: 'Пояснение сообщения' },
    icon: {
      control: 'text',
      description:
        'Класс иконки tabler icon (вместо стандартной для severity). Пустая строка скрывает иконку; не задан — стандартная по severity'
    },
    showIcon: { control: 'boolean', description: 'Иконка сообщения' },
    showClose: { control: 'boolean', description: 'Кнопка закрытия' },
    size: { control: 'select', options: ['small', 'base', 'large', 'xlarge'], description: 'Ширина сообщения' },
    fluid: { control: 'boolean', description: 'Растягивает сообщение на всю ширину контейнера' },
    onClose: { control: false, description: 'Срабатывает при закрытии сообщения (крестиком или по таймеру)' }
  },
  args: {
    severity: 'info',
    showTimer: false,
    message: 'Сообщение',
    caption: 'Дополнительный текст',
    icon: undefined,
    showIcon: true,
    showClose: true,
    size: 'base',
    fluid: false,
    onClose: fn()
  }
};
export default meta;

export { Default, Success, Warning, Danger, Secondary, Timer, WithClose, WithIcon, Slots, Fluid };
