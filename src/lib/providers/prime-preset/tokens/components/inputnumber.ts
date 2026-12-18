export const inputnumberCss = ({ dt }: { dt: (token: string) => string }): string => `
.p-inputnumber .p-inputnumber-input {
  font-family: ${dt('fonts.fontFamily.base')};
}

.p-inputnumber .p-inputnumber-input::placeholder {
  font-family: ${dt('fonts.fontFamily.base')};
}

.p-floatlabel:has(.p-inputnumber) label {
  font-family: ${dt('fonts.fontFamily.base')};
}

.p-inputnumber-button {
  border-width: ${dt('inputnumber.extend.borderWidth')};
}

.p-inputnumber-horizontal .p-inputnumber-button {
  min-height: ${dt('inputnumber.extend.extButton.height')};
  border: ${dt('inputnumber.extend.borderWidth')} solid ${dt('inputnumber.button.borderColor')};
}

.p-inputnumber-horizontal .p-inputnumber-decrement-button {
  border-right: none;
}

.p-inputnumber-button .p-icon,
.p-inputnumber-button [class*='ti-'] {
  font-size: ${dt('inputnumber.extend.extButton.iconSize')};
  width: ${dt('inputnumber.extend.extButton.iconSize')};
  height: ${dt('inputnumber.extend.extButton.iconSize')};
}

.p-inputnumber .p-inputnumber-input:enabled:focus {
  box-shadow: 0 0 0 ${dt('inputtext.root.focusRing.width')} ${dt('inputtext.root.focusRing.color')};
}

.p-inputnumber.p-invalid .p-inputnumber-input:focus {
  border-color: ${dt('inputtext.root.invalidBorderColor')};
  box-shadow: 0 0 0 ${dt('inputnumber.extend.borderWidth')} ${dt('inputtext.root.invalidBorderColor')};
}

.p-inputnumber-horizontal:has(.p-inputnumber-input:disabled) .p-inputnumber-button {
  background: ${dt('inputtext.root.disabledBackground')};
  color: ${dt('inputtext.root.disabledColor')};
}

.p-floatlabel:has(.p-inputnumber-horizontal) .p-inputnumber-button {
  align-self: stretch;
}

/* Лейбл над полем и отступ пояснения — как в Figma (14px, зазор 4px) */
.extra-inputnumber-label {
  display: block;
  margin: 0 0 ${dt('dimension.space.100')};
  color: ${dt('color.fg.default')};
  font-family: ${dt('fonts.fontFamily.base')};
  font-size: ${dt('fonts.fontSize.200')};
  font-weight: ${dt('fonts.fontWeight.regular')};
  line-height: ${dt('fonts.lineHeight.150')};
}

.extra-inputnumber--left > .extra-inputnumber-label {
  display: inline-flex;
  margin: 0;
}

.extra-inputnumber-body > extra-caption {
  margin-top: ${dt('dimension.space.100')};
}

/* В обёртке с label/caption поле занимает её ширину */
.extra-inputnumber .p-inputnumber {
  width: 100%;
}

/* Размеры поля — как у остальных form-контролов: 36/42/50/56 по высоте */
.p-inputnumber .p-inputnumber-input {
  font-size: ${dt('fonts.fontSize.300')};
  line-height: ${dt('fonts.lineHeight.250')};
  padding-block: ${dt('dimension.space.350')};
  padding-inline: ${dt('dimension.space.350')};
  height: ${dt('dimension.size.1150')};
}

.p-inputnumber .p-inputtext-sm {
  font-size: ${dt('fonts.fontSize.200')};
  line-height: ${dt('fonts.lineHeight.150')};
  padding-block: ${dt('dimension.space.300')};
  height: ${dt('dimension.size.1000')};
}

.p-inputnumber .p-inputtext-lg {
  font-size: ${dt('fonts.fontSize.400')};
  line-height: ${dt('fonts.lineHeight.400')};
  padding-block: ${dt('dimension.space.400')};
  height: ${dt('dimension.size.1250')};
}

.p-inputnumber.p-inputnumber-xlg .p-inputnumber-input {
  font-size: ${dt('fonts.fontSize.500')};
  line-height: ${dt('fonts.lineHeight.550')};
  padding-block: ${dt('dimension.space.400')};
  height: ${dt('dimension.size.1300')};
}

/* Float label: геометрия из Figma — 56px, текст 14/18, лейбл 14/20 в покое и 12/14 поднятым */
.p-floatlabel:has(.p-inputnumber) .p-inputnumber-input {
  min-height: ${dt('dimension.size.1300')};
  padding-block: calc(${dt('dimension.space.800')} - ${dt('dimension.borderWidth.100')}) ${dt('dimension.space.200')};
  font-size: ${dt('fonts.fontSize.200')};
  line-height: ${dt('fonts.lineHeight.300')};
}

.p-floatlabel:has(.p-inputnumber) label {
  top: calc(${dt('dimension.space.500')} + ${dt('dimension.borderWidth.100')});
  transform: none;
  font-size: ${dt('fonts.fontSize.200')};
  line-height: ${dt('fonts.lineHeight.400')};
}

.p-floatlabel:has(.p-inputnumber):is(
    :has(input:focus),
    :has(input.p-filled),
    :has(input[placeholder]),
    :has(input:-webkit-autofill),
    :has(.p-inputwrapper-filled),
    :has(.p-inputwrapper-focus)
  )
  label {
  top: calc(${dt('dimension.space.350')} + ${dt('dimension.borderWidth.100')});
  font-size: ${dt('fonts.fontSize.100')};
  line-height: ${dt('fonts.lineHeight.150')};
}
/* Подсказка о выходе за min/max — под полем, рядом с caption */
.extra-inputnumber-hint {
  margin-top: ${dt('dimension.space.100')};
  font-family: ${dt('fonts.fontFamily.base')};
  font-size: ${dt('fonts.fontSize.200')};
  line-height: ${dt('fonts.lineHeight.300')};
  color: ${dt('color.fg.status.danger.default')};
}
/* Обязательный маркер float-лейбла: цвет и зазор как в Figma */
.extra-inputnumber-required {
  color: ${dt('color.border.status.danger.strong')};
  margin-inline-end: ${dt('dimension.space.50')};
}
`;
