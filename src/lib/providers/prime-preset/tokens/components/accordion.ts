/**
 * Кастомная CSS-стилизация для компонента p-accordion.
 * Подключается в map-tokens.ts: `import { accordionCss } from './tokens/components/accordion'`
 */
export const accordionCss = ({ dt }: { dt: (token: string) => string }): string => `
  /* ─── Шрифт заголовка ─── */
  .p-accordion .p-accordionpanel:last-child {
    border-bottom-width: ${dt('dimension.borderWidth.none')};
  }

  .p-accordionheader {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.400')};
    line-height: ${dt('fonts.lineHeight.300')};
    justify-content: flex-start;
    gap: ${dt('accordion.extend.extHeader.gap')};
    box-sizing: border-box;
    min-height: calc(${dt('dimension.size.1400')} - ${dt('dimension.borderWidth.100')});
  }

  /* ─── Размер иконки toggle ─── */
  .p-accordionheader > .p-icon,
  .p-accordionheader-toggle-icon,
  .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader .p-accordionheader-toggle-icon {
    margin-left: auto;
    width: ${dt('accordion.extend.extHeader.iconSize')};
    height: ${dt('accordion.extend.extHeader.iconSize')};
  }

  /* ─── Лэйаут заголовка: иконка + текст ─── */
  .p-accordionheader > div {
    display: flex;
    align-items: center;
    gap: ${dt('accordion.extend.extHeader.gap')};
  }

  /* ─── Размер иконки в заголовке ─── */
  .p-accordionheader > i,
  .p-accordionheader > div > i {
    font-size: ${dt('accordion.extend.extHeader.iconSize')};
  }
`;
