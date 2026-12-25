export const breadcrumbCss = ({ dt }: { dt: (token: string) => string }): string => `
  .p-breadcrumb {
    overflow: visible;
  }

  .p-breadcrumb-list {
    flex-wrap: wrap;
  }

  .p-breadcrumb-home-item,
  .p-breadcrumb-item,
  .p-breadcrumb-separator {
    display: inline-flex;
    align-items: center;
  }

  .extra-breadcrumb-list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: ${dt('breadcrumb.root.gap')};
    margin: 0;
    padding: 0;
    list-style: none;
    color: ${dt('breadcrumb.item.color')};
    font-family: ${dt('fonts.fontFamily.base')};
  }

  .extra-breadcrumb-item {
    display: inline-flex;
    align-items: center;
  }

  .extra-breadcrumb-link,
  .extra-breadcrumb-page,
  .extra-breadcrumb-dropdown-trigger,
  .extra-breadcrumb-ellipsis {
    display: inline-flex;
    align-items: center;
    gap: ${dt('breadcrumb.item.gap')};
    padding: ${dt('breadcrumb.root.padding')};
    border: none;
    border-radius: ${dt('breadcrumb.item.borderRadius')};
    background: transparent;
    color: ${dt('breadcrumb.item.color')};
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    line-height: ${dt('fonts.lineHeight.400')};
    text-decoration: none;
    cursor: pointer;
    transition: color ${dt('breadcrumb.root.transitionDuration')};
  }

  .extra-breadcrumb-link:hover,
  .extra-breadcrumb-dropdown-trigger:hover,
  .extra-breadcrumb-ellipsis:hover {
    background: transparent;
    color: ${dt('breadcrumb.item.hoverColor')};
  }

  .extra-breadcrumb-link:focus-visible,
  .extra-breadcrumb-dropdown-trigger:focus-visible,
  .extra-breadcrumb-ellipsis:focus-visible,
  .extra-breadcrumb-menu-item:focus-visible {
    outline: none;
    box-shadow: ${dt('breadcrumb.focusRing.shadow')};
  }

  .extra-breadcrumb-page {
    color: ${dt('breadcrumb.extend.extItem.activeColor')};
    cursor: default;
    pointer-events: none;
  }

  .extra-breadcrumb-link.is-disabled,
  .extra-breadcrumb-dropdown-trigger:disabled,
  .extra-breadcrumb-menu-item.is-disabled {
    opacity: ${dt('effects.opacity.50')};
    pointer-events: none;
  }

  .extra-breadcrumb-icon {
    font-size: ${dt('breadcrumb.extend.iconSize')};
    line-height: 1;
    color: currentColor;
  }

  .extra-breadcrumb-chevron,
  .extra-breadcrumb-ellipsis .extra-breadcrumb-icon,
  .extra-breadcrumb-separator .extra-breadcrumb-icon,
  .p-breadcrumb-separator .extra-breadcrumb-separator-icon {
    width: ${dt('dimension.size.450')};
    height: ${dt('dimension.size.450')};
    font-size: ${dt('dimension.size.450')};
  }

  .extra-breadcrumb-separator,
  .p-breadcrumb-separator {
    display: inline-flex;
    align-items: center;
    color: ${dt('breadcrumb.separator.color')};
  }

  .p-breadcrumb:dir(rtl) .p-breadcrumb-separator-icon {
    transform: rotate(180deg);
  }

  .extra-breadcrumb-dropdown {
    position: relative;
    display: inline-flex;
  }

  .extra-breadcrumb-menu {
    position: absolute;
    top: 100%;
    inset-inline-start: 0;
    z-index: 10;
    min-width: ${dt('dimension.size.1700')};
    margin: ${dt('dimension.space.100')} 0 0;
    padding: ${dt('dimension.space.200')};
    list-style: none;
    background: ${dt('color.bg.surface.default.default')};
    border: ${dt('dimension.borderWidth.100')} solid ${dt('color.border.neutral.strong')};
    border-radius: ${dt('dimension.borderRadius.400')};
    box-shadow: ${dt('effects.elevation.400')};
  }

  .extra-breadcrumb-menu-item {
    display: flex;
    align-items: center;
    gap: ${dt('dimension.space.200')};
    padding: ${dt('dimension.space.200')} ${dt('dimension.space.300')};
    border-radius: ${dt('dimension.borderRadius.200')};
    color: ${dt('color.fg.default')};
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    line-height: ${dt('fonts.lineHeight.400')};
    text-decoration: none;
  }

  .extra-breadcrumb-menu-item:hover {
    background: ${dt('color.bg.neutral.weak.default')};
  }
`;
