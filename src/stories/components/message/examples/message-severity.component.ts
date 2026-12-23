import { StoryObj } from '@storybook/angular';
import { messageRender } from './message-default.component';
import { MessageArgs, messageSourceTransform } from './message-source';

const parameters = {
  docs: {
    source: {
      language: 'ts',
      transform: messageSourceTransform({ selector: 'app-message-severity', className: 'MessageSeverityComponent' })
    }
  }
};

export const Success: StoryObj<MessageArgs> = {
  args: { severity: 'success', message: 'Успешно сохранено' },
  render: (args) => messageRender(args),
  parameters
};

export const Warning: StoryObj<MessageArgs> = {
  args: { severity: 'warning', message: 'Проверьте данные' },
  render: (args) => messageRender(args),
  parameters
};

export const Danger: StoryObj<MessageArgs> = {
  args: { severity: 'danger', message: 'Не удалось сохранить' },
  render: (args) => messageRender(args),
  parameters
};

export const Secondary: StoryObj<MessageArgs> = {
  args: { severity: 'secondary' },
  render: (args) => messageRender(args),
  parameters
};
