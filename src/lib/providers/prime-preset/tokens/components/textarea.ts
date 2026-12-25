export const textareaCss = ({ dt }: { dt: (token: string) => string }): string => `

/* --- Раскладка обёртки с label/caption --- */
.extra-textarea {
  display: flex;
  flex-direction: column;
}

.extra-textarea--left {
  flex-direction: row;
  align-items: flex-start;
  gap: ${dt('dimension.space.200')};
}

.extra-textarea--left > .extra-textarea-label {
  padding-block: calc(${dt('textarea.root.paddingY')} + ${dt('textarea.extend.borderWidth')});
}

.extra-textarea-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${dt('dimension.space.100')};
}

.extra-textarea-body .p-iconfield:has(.p-textarea-fluid),
.extra-textarea-body > .p-floatlabel:has(.p-textarea-fluid) {
  width: 100%;
}

.extra-textarea--left > .extra-textarea-body {
  flex: 1 1 auto;
  min-width: 0;
}

.extra-textarea-label {
  display: inline-flex;
  align-items: center;
  gap: ${dt('dimension.space.50')};
  color: ${dt('color.fg.default')};
  font-family: ${dt('fonts.fontFamily.base')};
  font-size: ${dt('fonts.fontSize.200')};
  font-weight: ${dt('fonts.fontWeight.regular')};
  line-height: ${dt('fonts.lineHeight.200')};
  cursor: pointer;
}

.extra-textarea-label-icon {
  color: ${dt('color.fg.subtle')};
  font-size: ${dt('textarea.extend.iconSize')};
  cursor: help;
}

.extra-textarea-caption {
  color: ${dt('color.fg.subtle')};
  font-family: ${dt('fonts.fontFamily.heading')};
  font-size: ${dt('fonts.fontSize.200')};
  font-weight: ${dt('fonts.fontWeight.regular')};
  line-height: ${dt('fonts.lineHeight.250')};
}

.extra-textarea-body > .p-floatlabel > .extra-textarea-label {
  cursor: text;
}

.extra-textarea-body > .p-floatlabel .p-textarea {
  padding-block: ${dt('floatlabel.in.input.paddingTop')} ${dt('floatlabel.in.input.paddingBottom')};
}

/* --- Base --- */
.p-textarea {
  border-width: ${dt('textarea.extend.borderWidth')};
  line-height: ${dt('fonts.lineHeight.250')};
  min-height: ${dt('textarea.extend.minHeight')};
  font-family: ${dt('fonts.fontFamily.base')};
}

.p-textarea::placeholder {
  font-family: ${dt('fonts.fontFamily.base')};
}

/* --- Sizes ---
   line-height по Figma sizing: form/lineHeight (small 18 / base 20 / large 22 / xlarge 26) */
.p-textarea.p-textarea-sm {
  line-height: ${dt('fonts.lineHeight.200')};
}
.p-textarea.p-textarea-lg {
  line-height: ${dt('fonts.lineHeight.400')};
}
.p-textarea.p-textarea-xlg {
  font-size: ${dt('textarea.extend.extXlg.fontSize')};
  line-height: ${dt('fonts.lineHeight.550')};
  padding: ${dt('textarea.extend.extXlg.paddingY')} ${dt('textarea.extend.extXlg.paddingX')};
}

/* --- States --- */
.p-textarea:enabled:read-only {
  background: ${dt('textarea.extend.readonlyBackground')};
  color: ${dt('textarea.root.color')};
}

.p-textarea:disabled {
  background: ${dt('textarea.root.disabledBackground')};
  color: ${dt('textarea.root.disabledColor')};
  opacity: 1;
}

/* --- Focus --- */
.p-textarea:enabled:focus {
  box-shadow: 0 0 0 ${dt('textarea.root.focusRing.width')} ${dt('textarea.root.focusRing.color')};
}

/* --- Invalid + Focus --- */
.p-textarea.p-invalid:focus {
  border-color: ${dt('textarea.root.invalidBorderColor')};
  box-shadow: 0 0 0 ${dt('textarea.root.focusRing.width')} ${dt('color.bg.status.danger.weak.active')};
}

/* --- ClearButton (showClear) --- */
.p-iconfield:has(.p-textarea) {
  display: block;
  width: fit-content;
}

.p-iconfield:has(.p-textarea) .p-textarea {
  padding-right: ${dt('dimension.space.700')};
}

.p-iconfield:has(.p-textarea) .p-inputicon {
  top: ${dt('dimension.space.500')};
  transform: none;
  font-size: ${dt('textarea.extend.iconSize')};
  width: ${dt('textarea.extend.iconSize')};
  height: ${dt('textarea.extend.iconSize')};
  cursor: pointer;
}

`;
