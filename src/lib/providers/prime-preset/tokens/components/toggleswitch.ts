export const toggleswitchCss = ({ dt }: { dt: (token: string) => string }): string => `
  /* ─── Раскладка: свитч и текст в строку ─── */
  .extra-toggleswitch {
    display: inline-flex;
    align-items: flex-start;
    gap: ${dt('dimension.space.200')};
  }

  .extra-toggleswitch--left {
    flex-direction: row-reverse;
    justify-content: flex-end;
  }

  .extra-toggleswitch-body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding-top: ${dt('dimension.space.50')};
  }

  /* ─── Label типографика ─── */
  .toggleswitch-label {
    color: ${dt('color.fg.default')};
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    line-height: ${dt('fonts.lineHeight.400')};
    cursor: pointer;
  }

  .toggleswitch-label--disabled {
    color: ${dt('color.fg.muted')};
    cursor: default;
  }

  /* ─── Caption типографика ─── */
  .toggleswitch-caption {
    color: ${dt('color.fg.muted')};
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    line-height: ${dt('fonts.lineHeight.300')};
    letter-spacing: ${dt('fonts.letterSpacing.200')};
  }

  .toggleswitch-caption--disabled {
    color: ${dt('color.fg.muted')};
  }

  /* Focus ring для валидных состояний */
  .p-toggleswitch:not(.p-disabled):not(.p-invalid):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
    box-shadow: 0 0 0 ${dt('toggleswitch.root.focusRing.width')} ${dt('color.border.focus')};
  }

  /* Focus ring для состояния ошибки */
  .p-toggleswitch.p-invalid:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
    box-shadow: 0 0 0 ${dt('dimension.space.100')} ${dt('color.bg.status.danger.weak.active')};
  }

  /* Loading: дуга 12×12 в 2 px от ручки, толщина 1,5 px */
  .extra-toggleswitch-spinner {
    position: absolute;
    inset-block-start: ${dt('dimension.space.50')};
    inset-inline-start: calc(${dt('dimension.size.450')} + ${dt('dimension.space.50')});
    width: ${dt('dimension.size.350')};
    height: ${dt('dimension.size.350')};
    animation: extra-toggleswitch-spin calc(${dt('effects.transition.duration.500')} * 2) linear infinite;
    pointer-events: none;
  }

  .extra-toggleswitch-spinner circle {
    fill: none;
    stroke: ${dt('toggleswitch.colorScheme.light.handle.background')};
    stroke-width: calc(${dt('dimension.borderWidth.100')} * 1.5);
    stroke-linecap: round;
    /* 270° дуги из 360° */
    stroke-dasharray: 75 25;
  }

  .p-toggleswitch-checked .extra-toggleswitch-spinner {
    inset-inline-start: calc(-1 * (${dt('dimension.size.350')} + ${dt('dimension.space.50')}));
  }

  @keyframes extra-toggleswitch-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
