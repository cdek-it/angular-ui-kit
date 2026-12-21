export const badgeCss = ({ dt }: { dt: (token: string) => string }): string => `
.p-badge.p-component {
  font-family: ${dt('fonts.fontFamily.heading')};
  line-height: ${dt('fonts.lineHeight.250')};
  /* Figma: корень бейджа HUG — высота складывается из line-height и padding. */
  height: auto;
}

.p-badge.p-badge-sm {
  line-height: ${dt('fonts.lineHeight.200')};
}

.p-badge.p-badge-lg {
  line-height: ${dt('fonts.lineHeight.300')};
}

/* Figma задаёт badge.root.padding и badge.root.borderRadius и для однозначных значений. */
.p-badge.p-badge-circle {
  padding: ${dt('badge.root.padding')};
  border-radius: ${dt('badge.root.borderRadius')};
}

.p-badge.p-badge-dot {
  padding: ${dt('dimension.space.none')};
  width: ${dt('badge.extend.extDot.lg.size')};
  min-width: ${dt('badge.extend.extDot.lg.size')};
  height: ${dt('badge.extend.extDot.lg.size')};
}

.p-badge.p-badge-dot.p-badge-sm {
  width: ${dt('badge.dot.size')};
  min-width: ${dt('badge.dot.size')};
  height: ${dt('badge.dot.size')};
}

.p-badge.p-badge-dot.p-badge-lg {
  width: ${dt('badge.extend.extDot.xlg.size')};
  min-width: ${dt('badge.extend.extDot.xlg.size')};
  height: ${dt('badge.extend.extDot.xlg.size')};
}
`;
