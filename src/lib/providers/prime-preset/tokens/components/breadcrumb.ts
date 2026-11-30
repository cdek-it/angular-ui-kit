export const breadcrumbCss = ({ dt }: { dt: (token: string) => string }): string => `
  .p-breadcrumb-item-link {
    padding: ${dt('breadcrumb.extend.extItem.padding')};
    font-size: ${dt('fonts.fontSize.200')};
    line-height: ${dt('fonts.lineHeight.300')};
  }

  .p-breadcrumb-item-link:hover {
    background: ${dt('breadcrumb.extend.hoverBackground')};
  }

  .p-breadcrumb-item-icon {
    font-size: ${dt('breadcrumb.extend.iconSize')};
  }

  .p-breadcrumb-separator > svg {
    width: ${dt('dimension.size.300')};
    height: ${dt('dimension.size.300')};
  }

  .p-breadcrumb-item:last-child .p-breadcrumb-item-link {
    opacity: ${dt('effects.opacity.50')};
    pointer-events: none;
    cursor: default;
  }

  .p-breadcrumb-item:last-child .p-breadcrumb-item-link:hover {
    background: transparent;
  }
`;
