export const menuCss = ({ dt }: { dt: (token: string) => string }): string => `
  .p-menu.p-component {
    padding: ${dt('menu.extend.paddingY')} ${dt('menu.extend.paddingX')};
  }

  .p-menu .p-menu-item-content .p-menu-item-link .p-menu-item-label {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.300')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    line-height: ${dt('fonts.lineHeight.300')};
  }

  .p-menu .p-menu-item-content .p-menu-item-icon {
    font-size: ${dt('menu.extend.iconSize')};
  }

  .p-menu .p-menu-item-content .menu-item-label {
    display: flex;
    flex-direction: column;
    gap: ${dt('menu.extend.extItem.caption.gap')};
  }

  .p-menu .p-menu-item-content .menu-item-caption {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    color: ${dt('menu.extend.extItem.caption.color')};
  }

  /* Наведение на светлой поверхности — обычный пункт. */
  .p-menu .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus) .p-menu-item-content:hover:not(:active),
  .p-menu .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus) .p-menu-item-content:hover:not(:active) .p-menu-item-link,
  .p-menu .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus) .p-menu-item-content:hover:not(:active) .p-menu-item-label,
  .p-menu .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus) .p-menu-item-content:hover:not(:active) .p-menu-item-icon {
    background: ${dt('menu.item.focusBackground')};
    color: ${dt('color.fg.default')};
  }

  .p-menu .p-menu-item.p-menuitem-checked > .p-menu-item-content,
  .p-menu .p-menu-item.p-focus > .p-menu-item-content {
    background: ${dt('menu.extend.extItem.activeBackground')};
    color: ${dt('menu.extend.extItem.activeColor')};
  }

  .p-menu .p-menu-item.p-menuitem-checked > .p-menu-item-content .p-menu-item-link,
  .p-menu .p-menu-item.p-menuitem-checked > .p-menu-item-content .p-menu-item-label,
  .p-menu .p-menu-item.p-focus > .p-menu-item-content .p-menu-item-link,
  .p-menu .p-menu-item.p-focus > .p-menu-item-content .p-menu-item-label {
    color: ${dt('menu.extend.extItem.activeColor')};
  }

  .p-menu .p-menu-item.p-menuitem-checked > .p-menu-item-content .p-menu-item-icon,
  .p-menu .p-menu-item.p-focus > .p-menu-item-content .p-menu-item-icon {
    color: ${dt('menu.extend.extItem.icon.activeColor')};
  }

  /* Hover выбранного пункта совпадает с обычным hover по Figma. */
  .p-menu .p-menu-item:not(.p-disabled).p-menuitem-checked > .p-menu-item-content:hover,
  .p-menu .p-menu-item:not(.p-disabled).p-focus > .p-menu-item-content:hover {
    background: ${dt('menu.item.focusBackground')};
  }


  /*
   * Нажатие. Один фон для обычного и выбранного пункта — pressedBackground из Figma.
   * .p-menu-list в цепочке поднимает специфичность выше правил наведения и выбора.
   * transition-duration: 0s гасит переход только на вдавливании.
   */
  .p-menu .p-menu-list .p-menu-item:not(.p-disabled) > .p-menu-item-content:active {
    background: ${dt('menu.extend.extItem.pressedBackground')};
    transition-duration: 0s;
  }

  .p-menu .p-menu-separator {
    margin-block: ${dt('dimension.space.100')};
  }

  .p-menu .p-menu-submenu-label {
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.100')};
    font-weight: ${dt('fonts.fontWeight.regular')};
    line-height: ${dt('fonts.lineHeight.150')};
    text-transform: none;
  }

/* ─── Нажатие пункта: pressedBackground из Figma ItemBase ─── */
.p-menu-item:not(.p-disabled) > .p-menu-item-content > .p-menu-item-link:active {
  background: ${dt('menu.extend.extItem.pressedBackground')};
}
`;
