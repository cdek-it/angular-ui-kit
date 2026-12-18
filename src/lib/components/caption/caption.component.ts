import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type ExtraCaptionSeverity = 'base' | 'success' | 'warning' | 'danger' | 'info';

const SEVERITY_ICONS: Record<ExtraCaptionSeverity, string> = {
  base: 'ti-alert-circle',
  info: 'ti-info-circle',
  success: 'ti-circle-check',
  warning: 'ti-alert-triangle',
  danger: 'ti-circle-x'
};

@Component({
  selector: 'extra-caption',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'extra-caption',
    '[attr.data-severity]': 'severity'
  },
  template: `
    @if (showIcon) {
      <i class="ti {{ icon }}" aria-hidden="true"></i>
    }
    <ng-content />
  `,
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
        width: fit-content;
        gap: var(--p-dimension-space-50);
        color: var(--p-color-fg-muted);
        font-family: var(--p-fonts-font-family-base);
        font-size: var(--p-fonts-font-size-200);
        font-weight: var(--p-fonts-font-weight-regular);
        line-height: var(--p-fonts-line-height-300);
        letter-spacing: var(--p-fonts-letter-spacing-200);
      }

      :host([data-severity='info']) {
        color: var(--p-color-fg-status-info-default);
      }

      :host([data-severity='success']) {
        color: var(--p-color-fg-status-success-default);
      }

      :host([data-severity='warning']) {
        color: var(--p-color-fg-status-warning-default);
      }

      :host([data-severity='danger']) {
        color: var(--p-color-fg-status-danger-default);
      }

      .ti {
        width: var(--p-dimension-size-400);
        height: var(--p-dimension-size-400);
        font-size: var(--p-dimension-size-400);
        line-height: 1;
      }
    `
  ]
})
export class ExtraCaptionComponent {
  /** Визуальный статус: цвет текста и иконки. */
  @Input() severity: ExtraCaptionSeverity = 'base';

  /** Иконка слева от текста (в Figma — show-icon). */
  @Input() showIcon = true;

  get icon(): string {
    return SEVERITY_ICONS[this.severity];
  }
}
