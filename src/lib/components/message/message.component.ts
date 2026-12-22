import {
  AfterContentInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  QueryList,
  ViewChild
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Message } from 'primeng/message';
import { SharedModule } from 'primeng/api';
import { ExtraMessageTemplateDirective } from './message-template.directive';

export type ExtraMessageSeverity = 'info' | 'success' | 'warning' | 'danger' | 'secondary';

export type ExtraMessageSize = 'small' | 'base' | 'large' | 'xlarge';

type PrimeMessageSeverity = 'success' | 'info' | 'warn' | 'error' | 'secondary';

const SEVERITY_ICONS: Record<ExtraMessageSeverity, string> = {
  info: 'ti ti-info-circle',
  success: 'ti ti-circle-check',
  warning: 'ti ti-alert-triangle',
  danger: 'ti ti-alert-circle',
  secondary: 'ti ti-info-circle'
};

/** Длительность таймера автоскрытия при [showTimer]="true" (мс). */
const TIMER_LIFE = 3000;

@Component({
  selector: 'extra-message',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Message, SharedModule, NgTemplateOutlet],
  template: `
    <p-message [severity]="primeSeverity" [closable]="false" [styleClass]="messageStyleClass">
      <ng-template pTemplate="container">
        @if (resolvedIcon) {
          <i [class]="resolvedIcon + ' p-message-icon'"></i>
        }
        <div class="p-message-text">
          @if (message) {
            <span class="p-message-summary">{{ message }}</span>
          }
          @if (caption) {
            <div class="p-message-detail">{{ caption }}</div>
          }
          <ng-content />
        </div>
        @if (showClose) {
          <button type="button" class="p-message-close-button" aria-label="Закрыть" (click)="close($event)">
            <i class="ti ti-x"></i>
          </button>
        }
        @if (footerTpl) {
          <div class="p-message-footer">
            <ng-container [ngTemplateOutlet]="footerTpl.template" />
          </div>
        }
        @if (showTimer) {
          <div class="p-message-timer">
            <span class="p-message-timer-fill" [style.animation-duration]="timerDuration"></span>
          </div>
        }
      </ng-template>
    </p-message>
  `
})
export class ExtraMessageComponent implements AfterContentInit, OnDestroy {
  @Input() severity: ExtraMessageSeverity = 'info';
  /** Показывать таймер автоскрытия (3 с). */
  @Input() showTimer = false;
  @Input() message = '';
  @Input() caption = '';
  /** Класс иконки tabler icon; пустая строка скрывает иконку; undefined (не задан) — стандартная по severity. */
  @Input() icon: string | undefined = undefined;
  /** Показывать иконку. */
  @Input({ transform: booleanAttribute }) showIcon = true;
  @Input({ transform: booleanAttribute }) showClose = true;
  /** Ширина сообщения. */
  @Input() size: ExtraMessageSize = 'base';
  /** Растягивает сообщение на всю ширину контейнера. */
  @Input({ transform: booleanAttribute }) fluid = false;

  @Output() onClose = new EventEmitter<void>();

  @ViewChild(Message) private primeMessage?: Message;

  @ContentChildren(ExtraMessageTemplateDirective) templates!: QueryList<ExtraMessageTemplateDirective>;

  footerTpl?: ExtraMessageTemplateDirective;

  private closed = false;
  private timerId?: ReturnType<typeof setTimeout>;

  constructor(private cdr: ChangeDetectorRef) {}

  get resolvedIcon(): string | null {
    if (!this.showIcon || this.icon === '') return null;
    return this.icon ?? SEVERITY_ICONS[this.severity];
  }

  get timerDuration(): string {
    return `${TIMER_LIFE}ms`;
  }

  /** `fluid` переиспользует класс полной ширины `p-message-size-fill` из токенов дизайнера. */
  get messageStyleClass(): string {
    const sizeClass = this.size === 'base' ? '' : `p-message-size-${this.size}`;
    return [sizeClass, this.fluid ? 'p-message-size-fill' : '', this.showTimer ? 'p-message-with-timer' : '']
      .filter(Boolean)
      .join(' ');
  }

  get primeSeverity(): PrimeMessageSeverity {
    if (this.severity === 'warning') return 'warn';
    if (this.severity === 'danger') return 'error';
    return this.severity;
  }

  ngAfterContentInit(): void {
    this.footerTpl = this.templates.find((tpl) => tpl.extraMessageTemplate === 'footer');
    this.cdr.detectChanges();

    if (this.showTimer) {
      this.timerId = setTimeout(() => this.close(), TIMER_LIFE);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.timerId);
  }

  /** Закрывает сообщение (крестиком, программно или по таймеру) и эмитит onClose. */
  close(event?: Event): void {
    if (this.closed) return;
    this.closed = true;
    clearTimeout(this.timerId);
    this.primeMessage?.close(event as Event);
    this.onClose.emit();
  }
}
