export const toastCss = ({ dt }: { dt: (token: string) => string }): string => `
  /* Контейнер тоста: ширина, рамка, радиус и тень из Figma */
  .p-toast-message {
    width: ${dt('toast.root.width')};
    overflow: hidden;
    border: 0;
    outline: ${dt('toast.root.borderWidth')} solid ${dt('toast.colorScheme.light.secondary.borderColor')};
    outline-offset: calc(-1 * ${dt('toast.root.borderWidth')});
    border-radius: ${dt('toast.root.borderRadius')};
    box-shadow: ${dt('toast.colorScheme.light.secondary.shadow')};
    background: ${dt('toast.colorScheme.light.secondary.background')};
    color: ${dt('color.fg.default')};
    position: relative;
    padding: 0;
  }

  /* fluid-вариант: контейнер расширяется, тост занимает всю ширину */
  .p-toast:has(.p-toast-message-fluid) {
    width: calc(${dt('dimension.size.2000')} + ${dt('dimension.size.100')});
  }

  .p-toast-message.p-toast-message-fluid {
    width: 100%;
  }

  .p-toast .p-toast-message .p-toast-message-content {
    padding: ${dt('toast.content.padding')};
    row-gap: ${dt('toast.content.gap')};
    column-gap: ${dt('dimension.space.200')};
    align-items: flex-start;
    border-radius: ${dt('toast.root.borderRadius')};
  }

  .p-toast-message-icon {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: ${dt('toast.icon.size')};
    height: ${dt('toast.icon.size')};
    font-size: ${dt('dimension.size.700')};
    line-height: ${dt('fonts.lineHeight.500')};
    overflow: hidden;
  }

  .p-toast-message-icon::before {
    display: block;
    width: ${dt('dimension.size.700')};
    height: ${dt('dimension.size.700')};
    line-height: ${dt('fonts.lineHeight.500')};
  }

  .p-toast-message-text {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${dt('toast.text.gap')};
    padding-top: ${dt('dimension.space.150')};
  }

  .p-toast-summary {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('toast.summary.fontSize')};
    font-weight: ${dt('toast.summary.fontWeight')};
    line-height: ${dt('fonts.lineHeight.400')};
    color: inherit;
  }

  .p-toast-message .p-toast-detail {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('toast.detail.fontSize')};
    font-weight: ${dt('toast.detail.fontWeight')};
    line-height: ${dt('fonts.lineHeight.300')};
    color: ${dt('color.fg.subtle')};
  }

  .p-toast-message .p-toast-close-button {
    flex: none;
    width: ${dt('toast.closeButton.width')};
    height: ${dt('toast.closeButton.height')};
    margin: 0 0 0 ${dt('dimension.space.150')};
    padding: 0;
    border: 0;
    right: 0;
    border-radius: ${dt('toast.closeButton.borderRadius')};
    background: transparent;
    color: ${dt('color.fg.default')};
  }

  .p-toast-close-icon {
    font-size: ${dt('toast.closeIcon.size')};
  }

  /* Индикатор таймера: линия внизу тоста */
  .p-toast-timer {
    position: absolute;
    left: ${dt('toast.content.padding')};
    right: ${dt('toast.content.padding')};
    bottom: 0;
    height: ${dt('dimension.size.100')};
    overflow: hidden;
    background: transparent;
  }

  /* Трек выше видимой линии: даёт заметное скругление 4 px, как в Figma */
  .p-toast-timer::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: calc(${dt('dimension.size.100')} * 2);
    border-radius: ${dt('dimension.size.100')};
    background: ${dt('colors.solid.zinc.100')};
  }

  .p-toast-timer-fill {
    position: relative;
    display: block;
    width: 100%;
    height: calc(${dt('dimension.size.100')} * 2);
    border-radius: ${dt('dimension.size.100')};
    background: ${dt('colors.solid.zinc.300')};
    animation: p-toast-timer linear forwards;
    animation-duration: var(--p-toast-timer-duration, 5000ms);
  }

  .p-toast-timer-hidden {
    display: none;
  }

  /* Фиксированный индикатор: без анимации, на значении из макета */
  .p-toast-timer-fixed .p-toast-timer-fill {
    width: 75%;
    animation: none;
  }

  @keyframes p-toast-timer {
    from {
      width: 100%;
    }
    to {
      width: 0;
    }
  }

  /* Secondary */
  .p-toast-message.p-toast-message-secondary {
    background: ${dt('toast.colorScheme.light.secondary.background')};
    box-shadow: ${dt('toast.colorScheme.light.secondary.shadow')};
  }

  .p-toast-message-secondary .p-toast-message-icon {
    color: ${dt('color.fg.default')};
  }

  .p-toast-message-secondary .p-toast-detail {
    color: ${dt('color.fg.subtle')};
  }

  .p-toast-message.p-toast-message-secondary .p-toast-close-button:not(:disabled):hover {
    background: ${dt('toast.colorScheme.light.secondary.closeButton.hoverBackground')};
  }

  .p-toast-message-secondary .p-toast-close-button:focus-visible {
    box-shadow: 0 0 0 ${dt('toast.closeButton.focusRing.width')} ${dt('color.border.focus')};
  }

  .p-toast-message-secondary .p-toast-timer::before {
    background: ${dt('colors.solid.zinc.100')};
  }

  .p-toast-message-secondary .p-toast-timer-fill {
    background: ${dt('colors.solid.zinc.300')};
  }

  /* Info */
  .p-toast-message.p-toast-message-info {
    background: ${dt('color.bg.status.info.weak.default')};
    box-shadow: ${dt('toast.colorScheme.light.info.shadow')};
  }

  .p-toast-message-info .p-toast-message-icon {
    color: ${dt('toast.extend.extInfo.color')};
  }

  .p-toast-message-info .p-toast-detail {
    color: ${dt('color.fg.default')};
  }

  .p-toast-message.p-toast-message-info .p-toast-close-button:not(:disabled):hover {
    background: ${dt('toast.colorScheme.light.info.closeButton.hoverBackground')};
  }

  .p-toast-message-info .p-toast-close-button:focus-visible {
    box-shadow: 0 0 0 ${dt('toast.closeButton.focusRing.width')} ${dt('color.border.status.info.focus')};
  }

  .p-toast-message-info .p-toast-timer::before {
    background: ${dt('color.bg.status.info.weak.active')};
  }

  .p-toast-message-info .p-toast-timer-fill {
    background: ${dt('colors.solid.blue.300')};
  }

  /* Success */
  .p-toast-message.p-toast-message-success {
    background: ${dt('color.bg.status.success.weak.default')};
    box-shadow: ${dt('toast.colorScheme.light.success.shadow')};
  }

  .p-toast-message-success .p-toast-message-icon {
    color: ${dt('toast.extend.extSuccess.color')};
  }

  .p-toast-message-success .p-toast-detail {
    color: ${dt('color.fg.default')};
  }

  .p-toast-message.p-toast-message-success .p-toast-close-button:not(:disabled):hover {
    background: ${dt('toast.colorScheme.light.success.closeButton.hoverBackground')};
  }

  .p-toast-message-success .p-toast-close-button:focus-visible {
    box-shadow: 0 0 0 ${dt('toast.closeButton.focusRing.width')} ${dt('color.border.status.success.focus')};
  }

  .p-toast-message-success .p-toast-timer::before {
    background: ${dt('color.bg.status.success.weak.active')};
  }

  .p-toast-message-success .p-toast-timer-fill {
    background: ${dt('colors.solid.green.300')};
  }

  /* Warning */
  .p-toast-message.p-toast-message-warn {
    background: ${dt('color.bg.status.warning.weak.default')};
    box-shadow: ${dt('toast.colorScheme.light.warn.shadow')};
  }

  .p-toast-message-warn .p-toast-message-icon {
    color: ${dt('toast.extend.extWarn.color')};
  }

  .p-toast-message-warn .p-toast-detail {
    color: ${dt('color.fg.default')};
  }

  .p-toast-message.p-toast-message-warn .p-toast-close-button:not(:disabled):hover {
    background: ${dt('toast.colorScheme.light.warn.closeButton.hoverBackground')};
  }

  .p-toast-message-warn .p-toast-close-button:focus-visible {
    box-shadow: 0 0 0 ${dt('toast.closeButton.focusRing.width')} ${dt('color.border.status.warning.focus')};
  }

  .p-toast-message-warn .p-toast-timer::before {
    background: ${dt('color.bg.status.warning.weak.active')};
  }

  .p-toast-message-warn .p-toast-timer-fill {
    background: ${dt('colors.solid.yellow.300')};
  }

  /* Danger */
  .p-toast-message.p-toast-message-error {
    background: ${dt('color.bg.status.danger.weak.default')};
    box-shadow: ${dt('toast.colorScheme.light.error.shadow')};
  }

  .p-toast-message-error .p-toast-message-icon {
    color: ${dt('toast.extend.extError.color')};
  }

  .p-toast-message-error .p-toast-detail {
    color: ${dt('color.fg.default')};
  }

  .p-toast-message.p-toast-message-error .p-toast-close-button:not(:disabled):hover {
    background: ${dt('toast.colorScheme.light.error.closeButton.hoverBackground')};
  }

  .p-toast-message-error .p-toast-close-button:focus-visible {
    box-shadow: 0 0 0 ${dt('toast.closeButton.focusRing.width')} ${dt('color.border.status.danger.focus')};
  }

  .p-toast-message-error .p-toast-timer::before {
    background: ${dt('color.bg.status.danger.weak.active')};
  }

  .p-toast-message-error .p-toast-timer-fill {
    background: ${dt('colors.solid.red.300')};
  }

  /* Тёмная тема */
  .dark .p-toast-message-secondary {
    background: ${dt('toast.colorScheme.dark.secondary.background')};
    outline-color: ${dt('toast.colorScheme.dark.secondary.borderColor')};
  }

  .dark .p-toast-message-info {
    outline-color: ${dt('color.border.status.info.default')};
  }

  .dark .p-toast-message-success {
    outline-color: ${dt('color.border.status.success.default')};
  }

  .dark .p-toast-message-warn {
    outline-color: ${dt('color.border.status.warning.default')};
  }

  .dark .p-toast-message-error {
    outline-color: ${dt('color.border.status.danger.default')};
  }

  .dark .p-toast-message-info .p-toast-timer-fill {
    background: ${dt('colors.solid.blue.400')};
  }

  .dark .p-toast-message-success .p-toast-timer-fill {
    background: ${dt('colors.solid.green.400')};
  }

  .dark .p-toast-message-warn .p-toast-timer-fill {
    background: ${dt('colors.solid.yellow.400')};
  }

  .dark .p-toast-message-error .p-toast-timer-fill {
    background: ${dt('colors.solid.red.400')};
  }

  .dark .p-toast-message-secondary .p-toast-timer::before {
    background: ${dt('colors.solid.zinc.700')};
  }

  .dark .p-toast-message-secondary .p-toast-timer-fill {
    background: ${dt('colors.solid.zinc.500')};
  }
`;
