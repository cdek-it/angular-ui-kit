export const floatlabelCss = ({ dt }: { dt: (token: string) => string }): string => `
  /* Лейбл выровнен по тексту поля: padding + border, как в Figma */
  .p-floatlabel label {
    inset-inline-start: calc(${dt('floatlabel.root.positionX')} + ${dt('dimension.borderWidth.100')});
  }
`;
