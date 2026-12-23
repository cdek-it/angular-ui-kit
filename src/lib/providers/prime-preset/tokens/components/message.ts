/**
 * Кастомная CSS-стилизация для компонента p-message.
 * Подключается в map-tokens.ts: `import { messageCss } from './tokens/components/message'`
 */
export const messageCss = ({ dt }: { dt: (token: string) => string }): string => `
  /* Корпус: ширина по ступени size, радиус 14, рамка 1 px без видимой линии — как в Figma */
  .p-message {
    width: ${dt('message.extend.overlayWidth.base')};
    overflow: hidden;
    position: relative;
    border: 0;
    outline: ${dt('message.root.borderWidth')} solid ${dt('message.colorScheme.light.secondary.borderColor')};
    outline-offset: calc(-1 * ${dt('message.root.borderWidth')});
    border-radius: ${dt('message.root.borderRadius')};
    background: ${dt('message.colorScheme.light.secondary.background')};
    color: ${dt('color.fg.default')};
  }

  .p-message.p-message-size-small {
    width: ${dt('message.extend.overlayWidth.small')};
  }

  .p-message.p-message-size-large {
    width: ${dt('message.extend.overlayWidth.large')};
  }

  .p-message.p-message-size-xlarge {
    width: ${dt('message.extend.overlayWidth.xlarge')};
  }

  /* fill — сообщение занимает всю ширину контейнера */
  .p-message.p-message-size-fill {
    width: 100%;
  }

  /* Таймер занимает 4 px под контентом, вне его паддинга */
  .p-message.p-message-with-timer {
    padding-bottom: ${dt('dimension.size.100')};
  }

  /* Контент: паддинг 14, ряд с иконкой, текстом и close */
  .p-message .p-message-content {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    width: stretch;
    padding: ${dt('message.content.padding')};
    row-gap: ${dt('message.content.gap')};
    column-gap: ${dt('dimension.space.200')};
    border-radius: ${dt('message.root.borderRadius')};
  }

  /* Футер message: строка под основным контентом */
  .p-message .p-message-footer {
    flex-basis: 100%;
    display: flex;
    align-items: center;
    gap: ${dt('message.extend.extText.gap')};
  }

  /* Иконка: бокс 32, глиф 24 */
  .p-message-icon {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: ${dt('message.icon.size')};
    height: ${dt('message.icon.size')};
    font-size: ${dt('dimension.size.700')};
    line-height: ${dt('fonts.lineHeight.none')};
    overflow: hidden;
  }

  .p-message-icon::before {
    display: block;
    width: ${dt('dimension.size.700')};
    height: ${dt('dimension.size.700')};
    line-height: ${dt('fonts.lineHeight.none')};
  }

  /* Текстовый блок: заголовок 16/20, подпись 14/18, отступ сверху 6 */
  .p-message-text {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${dt('message.extend.extText.gap')};
    padding-top: ${dt('dimension.space.150')};
  }

  .p-message-summary {
    font-family: ${dt('fonts.fontFamily.base')};
    font-weight: ${dt('message.text.fontWeight')};
    line-height: ${dt('fonts.lineHeight.400')};
    font-size: ${dt('message.text.fontSize')};
    color: inherit;
  }

  .p-message .p-message-detail {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    line-height: ${dt('fonts.lineHeight.300')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    color: ${dt('color.fg.default')};
  }

  /* Кнопка закрытия: 24×24, радиус 4, иконка 16 */
  .p-message .p-message-content .p-message-close-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: ${dt('message.closeButton.width')};
    height: ${dt('message.closeButton.height')};
    margin: 0;
    margin-left: ${dt('dimension.space.150')};
    padding: 0;
    border: 0;
    border-radius: ${dt('message.closeButton.borderRadius')};
    background: ${dt('colors.alpha.black.0')};
    color: ${dt('color.fg.default')};
    font-size: ${dt('message.closeIcon.size')};
    line-height: ${dt('fonts.lineHeight.none')};
    cursor: pointer;
  }

  .p-message .p-message-content .p-message-close-button:focus-visible {
    outline: ${dt('message.closeButton.focusRing.width')} solid ${dt('color.border.focus')};
    outline-offset: ${dt('message.closeButton.focusRing.offset')};
  }

  /* Индикатор таймера: линия 4 px внизу, скругление 4 */
  .p-message-timer {
    position: absolute;
    left: ${dt('message.content.padding')};
    right: ${dt('message.content.padding')};
    bottom: 0;
    height: ${dt('dimension.size.100')};
    overflow: hidden;
    background: ${dt('colors.alpha.black.0')};
  }

  .p-message-timer::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: calc(${dt('dimension.size.100')} * 2);
    border-radius: ${dt('dimension.size.100')};
    background: ${dt('colors.solid.zinc.100')};
  }

  .p-message-timer-fill {
    position: relative;
    display: block;
    width: 100%;
    height: calc(${dt('dimension.size.100')} * 2);
    border-radius: ${dt('dimension.size.100')};
    background: ${dt('colors.solid.zinc.300')};
    animation: p-message-timer linear forwards;
  }

  @keyframes p-message-timer {
    from {
      width: 100%;
    }
    to {
      width: 0;
    }
  }

  /* Secondary */
  .p-message.p-message-secondary {
    background: ${dt('message.colorScheme.light.secondary.background')};
  }

  .p-message-secondary .p-message-icon {
    color: ${dt('color.fg.default')};
  }

  .p-message.p-message-secondary .p-message-content .p-message-close-button:not(:disabled):hover {
    background: ${dt('message.colorScheme.light.secondary.closeButton.hoverBackground')};
  }

  .p-message-secondary .p-message-timer::before {
    background: ${dt('colors.solid.zinc.100')};
  }

  .p-message-secondary .p-message-timer-fill {
    background: ${dt('colors.solid.zinc.300')};
  }

  /* Info */
  .p-message.p-message-info {
    background: ${dt('message.colorScheme.light.info.background')};
  }

  .p-message-info .p-message-icon {
    color: ${dt('message.extend.extInfo.color')};
  }

  .p-message.p-message-info .p-message-content .p-message-close-button:not(:disabled):hover {
    background: ${dt('message.colorScheme.light.info.closeButton.hoverBackground')};
  }

  .p-message-info .p-message-timer::before {
    background: ${dt('color.bg.status.info.weak.active')};
  }

  .p-message-info .p-message-timer-fill {
    background: ${dt('colors.solid.blue.300')};
  }

  /* Success */
  .p-message.p-message-success {
    background: ${dt('message.colorScheme.light.success.background')};
  }

  .p-message-success .p-message-icon {
    color: ${dt('message.extend.extSuccess.color')};
  }

  .p-message.p-message-success .p-message-content .p-message-close-button:not(:disabled):hover {
    background: ${dt('message.colorScheme.light.success.closeButton.hoverBackground')};
  }

  .p-message-success .p-message-timer::before {
    background: ${dt('color.bg.status.success.weak.active')};
  }

  .p-message-success .p-message-timer-fill {
    background: ${dt('colors.solid.green.300')};
  }

  /* Warning */
  .p-message.p-message-warn {
    background: ${dt('message.colorScheme.light.warn.background')};
  }

  .p-message-warn .p-message-icon {
    color: ${dt('message.extend.extWarn.color')};
  }

  .p-message.p-message-warn .p-message-content .p-message-close-button:not(:disabled):hover {
    background: ${dt('message.colorScheme.light.warn.closeButton.hoverBackground')};
  }

  .p-message-warn .p-message-timer::before {
    background: ${dt('color.bg.status.warning.weak.active')};
  }

  .p-message-warn .p-message-timer-fill {
    background: ${dt('colors.solid.yellow.300')};
  }

  /* Danger */
  .p-message.p-message-error {
    background: ${dt('message.colorScheme.light.error.background')};
  }

  .p-message-error .p-message-icon {
    color: ${dt('message.extend.extError.color')};
  }

  .p-message.p-message-error .p-message-content .p-message-close-button:not(:disabled):hover {
    background: ${dt('message.colorScheme.light.error.closeButton.hoverBackground')};
  }

  .p-message-error .p-message-timer::before {
    background: ${dt('color.bg.status.danger.weak.active')};
  }

  .p-message-error .p-message-timer-fill {
    background: ${dt('colors.solid.red.300')};
  }

  /* Тёмная тема: фон secondary и цвета таймера заданы примитивами */
  .dark .p-message-secondary {
    background: ${dt('message.colorScheme.dark.secondary.background')};
  }

  .dark .p-message-info .p-message-timer-fill {
    background: ${dt('colors.solid.blue.400')};
  }

  .dark .p-message-success .p-message-timer-fill {
    background: ${dt('colors.solid.green.400')};
  }

  .dark .p-message-warn .p-message-timer-fill {
    background: ${dt('colors.solid.yellow.400')};
  }

  .dark .p-message-error .p-message-timer-fill {
    background: ${dt('colors.solid.red.400')};
  }

  .dark .p-message-secondary .p-message-timer::before {
    background: ${dt('colors.solid.zinc.700')};
  }

  .dark .p-message-secondary .p-message-timer-fill {
    background: ${dt('colors.solid.zinc.500')};
  }
`;
