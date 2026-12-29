import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import {
  ExtraMessageComponent,
  ExtraMessageSeverity,
  ExtraMessageSize
} from '../../../../lib/components/message/message.component';
import { MessageArgs, messageSourceTransform } from './message-source';

const template = `
<extra-message
  [severity]="severity"
  [message]="message"
  [caption]="caption"
  [icon]="icon"
  [showIcon]="showIcon"
  [showClose]="showClose"
  [showTimer]="showTimer"
  [size]="size"
  [fluid]="fluid"
  (onClose)="onClose.emit()"
></extra-message>
`;
const styles = '';

@Component({
  selector: 'app-message-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraMessageComponent],
  template,
  styles
})
export class MessageDefaultComponent {
  @Input() severity: ExtraMessageSeverity = 'info';
  @Input() message = '';
  @Input() caption = '';
  @Input() icon: string | undefined;
  @Input() showIcon = true;
  @Input() showClose = true;
  @Input() showTimer = false;
  @Input() size: ExtraMessageSize = 'base';
  @Input() fluid = false;
  @Output() onClose = new EventEmitter<void>();
}

export const messageRender = (args: MessageArgs, selector = 'app-message-default') => ({
  props: args,
  template: `<${selector}
  [severity]="severity"
  [message]="message"
  [caption]="caption"
  [icon]="icon"
  [showIcon]="showIcon"
  [showClose]="showClose"
  [showTimer]="showTimer"
  [size]="size"
  [fluid]="fluid"
  (onClose)="onClose()"
></${selector}>`
});

export const Default: StoryObj<MessageArgs> = {
  args: {},
  render: (args) => messageRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивное сообщение со всеми свойствами спецификации (по умолчанию — info). Используйте Controls для изменения пропсов; onClose логируется в панель Actions.'
      },
      source: {
        language: 'ts',
        transform: messageSourceTransform({ selector: 'app-message-default', className: 'MessageDefaultComponent' })
      }
    }
  }
};
