export const ratingCss = ({ dt }: { dt: (key: string) => string }) => `
extra-rating {
  display: inline-flex;
}
.extra-rating {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${dt('rating.root.gap')};
}
.extra-rating-row {
  display: inline-flex;
  align-items: center;
  gap: ${dt('rating.root.gap')};
}
.extra-rating .p-rating {
  gap: ${dt('rating.root.gap')};
}
.extra-rating--extended .p-rating {
  gap: ${dt('rating.extend.interactiveGap')};
}
.extra-rating .p-rating-option {
  flex: none;
  justify-content: center;
  border-radius: ${dt('dimension.borderRadius.none')};
}
.extra-rating--extended .p-rating-option {
  padding: ${dt('rating.extend.itemPadding')};
}
.extra-rating .p-rating-icon,
.extra-rating .p-rating-icon {
  display: block;
  flex: none;
  width: ${dt('rating.icon.size')};
  height: ${dt('rating.icon.size')};
  font-size: ${dt('rating.icon.size')};
  line-height: ${dt('rating.icon.size')};
}
.extra-rating--base .p-rating-icon,
.extra-rating--base .p-rating-icon {
  width: ${dt('rating.extend.base.iconSize')};
  height: ${dt('rating.extend.base.iconSize')};
  font-size: ${dt('rating.extend.base.iconSize')};
  line-height: ${dt('rating.extend.base.iconSize')};
}
.extra-rating--large .p-rating-icon,
.extra-rating--large .p-rating-icon {
  width: ${dt('rating.extend.large.iconSize')};
  height: ${dt('rating.extend.large.iconSize')};
  font-size: ${dt('rating.extend.large.iconSize')};
  line-height: ${dt('rating.extend.large.iconSize')};
}
.extra-rating .p-rating.p-readonly .p-rating-option {
  cursor: default;
}
.extra-rating--keyboard-focus .p-rating-option:has(input:focus-visible) {
  outline: ${dt('rating.root.focusRing.width')} ${dt('rating.root.focusRing.style')} ${dt('rating.root.focusRing.color')};
  outline-offset: ${dt('rating.root.focusRing.offset')};
  box-shadow: ${dt('rating.root.focusRing.shadow')};
}
.extra-rating .extra-rating-preview {
  color: ${dt('rating.icon.hoverColor')};
}
.extra-rating-labels {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${dt('rating.extend.itemPadding')};
  align-self: stretch;
  font-family: ${dt('fonts.fontFamily.base')};
  font-size: ${dt('fonts.fontSize.100')};
  font-weight: ${dt('fonts.fontWeight.regular')};
  line-height: ${dt('fonts.lineHeight.200')};
  letter-spacing: ${dt('fonts.letterSpacing.500')};
  color: ${dt('rating.icon.color')};
}
.extra-rating-labels > span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.extra-rating--extended .extra-rating-labels {
  padding-inline: ${dt('rating.extend.itemPadding')};
}
`;
