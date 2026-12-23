import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { StoryObj } from '@storybook/angular';
import {
  ExtraMessageComponent,
  ExtraMessageSeverity,
  ExtraMessageSize
} from '../../../../lib/components/message/message.component';
import { ExtraMessageTemplateDirective } from '../../../../lib/components/message/message-template.directive';
import { messageRender } from './message-default.component';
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
>
  <ng-template extraMessageTemplate="footer">
    <button type="button" class="message-footer-action">Повторить</button>
  </ng-template>
</extra-message>
`;
const styles = '';

@Component({
  selector: 'app-message-slots',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraMessageComponent, ExtraMessageTemplateDirective],
  template,
  styles
})
export class MessageSlotsComponent {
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

export const Slots: StoryObj<MessageArgs> = {
  args: { message: 'Сообщение с действием' },
  render: (args) => messageRender(args, 'app-message-slots'),
  parameters: {
    docs: {
      description: {
        story:
          'Слот content — любой проецируемый контент после caption (без атрибутов). Слот footer — через директиву extraMessageTemplate="footer", например кнопки действий.'
      },
      source: {
        language: 'ts',
        transform: messageSourceTransform({
          selector: 'app-message-slots',
          className: 'MessageSlotsComponent',
          withFooter: true
        })
      }
    }
  }
};
