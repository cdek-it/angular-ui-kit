export const tabsCss = ({ dt }: { dt: (token: string) => string }): string => `
.p-tabs {
  gap: ${dt('dimension.space.50')};
}

.p-tabs:not(.p-tabs-scrollable) .p-tablist.p-tablist,
.p-tabs:not(.p-tabs-scrollable) .p-tablist-content.p-tablist-content,
.p-tabs:not(.p-tabs-scrollable) .p-tablist-viewport.p-tablist-viewport {
  overflow: visible;
}

.p-tabs .p-tablist .p-tab.p-tab {
  display: flex;
  align-items: center;
  gap: ${dt('tabs.tab.gap')};
  font-family: ${dt('fonts.fontFamily.base')};
  font-size: ${dt('fonts.fontSize.300')};
  font-weight: ${dt('tabs.tab.fontWeight')};
  line-height: ${dt('fonts.lineHeight.300')};
}

.p-tabs .p-tablist .p-tab.p-tab i {
  font-size: ${dt('dimension.size.500')};
}

`;
