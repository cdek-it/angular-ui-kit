export const floatlabelCss = ({ dt }: { dt: (token: string) => string }): string => `
  /* Единая геометрия float-лейбла. */
  .p-floatlabel > label {
    top: 50%;
    transform: translateY(-50%);
    margin-top: 0;
    font-family: ${dt('fonts.fontFamily.base')};
    font-size: ${dt('fonts.fontSize.200')};
    line-height: ${dt('fonts.lineHeight.400')};
    font-weight: ${dt('floatlabel.root.fontWeight')};
    color: ${dt('floatlabel.root.color')};
  }

  /* Textarea: лейбл всегда сверху-слева, как в Figma (10px padding + 1px border). */
  .p-floatlabel:has(.p-textarea) > label {
    top: calc(${dt('dimension.space.300')} + ${dt('dimension.borderWidth.100')});
    transform: none;
  }

  /* Активное состояние: фокус, заполненность, автозаполнение или открытый wrapper. */
  .p-floatlabel:has(:is(input:focus, input.p-filled, input:-webkit-autofill, textarea:focus, textarea.p-filled, .p-inputwrapper-focus, .p-inputwrapper-filled)) > label {
    top: ${dt('floatlabel.in.active.top')};
    transform: none;
    margin-top: 0;
    font-size: ${dt('floatlabel.root.active.fontSize')};
    line-height: ${dt('fonts.lineHeight.200')};
    font-weight: ${dt('floatlabel.root.active.fontWeight')};
  }

  /* Textarea сохраняет верхнюю позицию и в активном состоянии. */
  .p-floatlabel:has(.p-textarea):has(:is(textarea:focus, textarea.p-filled, textarea:-webkit-autofill)) > label {
    top: calc(${dt('dimension.space.300')} + ${dt('dimension.borderWidth.100')});
    transform: none;
    font-size: ${dt('floatlabel.root.active.fontSize')};
    line-height: ${dt('fonts.lineHeight.200')};
  }

  /* Fluid-поле внутри p-floatlabel растягивается при любом размере. */
  .p-floatlabel:has(.p-inputtext-fluid) {
    width: 100%;
  }

  /* Радиус полей во FloatLabel-состоянии */
  .p-floatlabel.p-floatlabel-in.p-floatlabel-in:has(.p-component) :is(.p-inputtext, .p-textarea, .p-select, .p-multiselect, .p-autocomplete-input, .p-password-input, .p-inputnumber-input, .p-datepicker-input) {
    border-radius: ${dt('floatlabel.extend.borderRadius')};
  }
`;
