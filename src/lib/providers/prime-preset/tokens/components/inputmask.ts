export const inputmaskCss = ({ dt }: { dt: (token: string) => string }): string => `

/* ─── Раскладка обёртки с label/caption ───
   Шаблон ExtraInputMaskComponent оборачивает поле в .extra-inputmask только когда задан
   label или caption. Без этих правил div остаётся block-элементом: inline-лейбл при
   labelPosition="top" встаёт в одну строку с полем, а при "left" — выдавливается
   на строку выше (labelPosition работает ровно наоборот спецификации). */
.extra-inputmask {
  display: flex;
  flex-direction: column;
}

.extra-inputmask--left {
  flex-direction: row;
  align-items: flex-start;
  gap: ${dt('dimension.space.200')};
}

/* Лейбл слева выравниваем по высоте поля, а не по центру всего body с caption */
.extra-inputmask--left > .extra-inputmask-label {
  padding-block: calc(${dt('inputtext.root.paddingY')} + ${dt('inputtext.extend.borderWidth')});
}

.p-inputmask .p-inputtext::placeholder {
  color: ${dt('color.fg.muted')};
}

.extra-inputmask-body {
  display: flex;
  flex-direction: column;
  /* без flex-start поле растягивается на всю ширину обёртки и игнорирует [fluid]="false";
     при fluid ширину задаёт сам p-inputmask (:has(.p-inputtext-fluid) → width: 100%),
     и flex-start ей не мешает */
  align-items: flex-start;
  gap: ${dt('dimension.space.100')};
}

/* В режиме left body забирает остаток строки — иначе [fluid] некуда растягиваться */
.extra-inputmask--left > .extra-inputmask-body {
  flex: 1 1 auto;
  min-width: 0;
}

/* ─── Label ─── */
.extra-inputmask-label {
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

.extra-inputmask-label-icon {
  color: ${dt('color.fg.subtle')};
  font-size: ${dt('dimension.size.400')};
  cursor: help;
}

/* ─── Маркер обязательности ─── */
.extra-inputmask-required {
  color: ${dt('color.fg.status.danger.default')};
}

/* ─── FloatLabel: повторяем правила InputText для вложенного p-inputmask ───
   В InputText поле лежит прямым потомком .p-floatlabel, у InputMask — внутри <p-inputmask>,
   поэтому глобальные правила inputtext с :has(> .p-inputtext) сюда не попадают. */
.p-floatlabel:has(> .p-inputmask) > .p-inputmask .p-inputtext {
  height: ${dt('inputtext.extend.extXlg.height')};
  border-radius: ${dt('dimension.borderRadius.400')};
  /* как у InputText: контент центрируется в min-height, поэтому текст на 2px выше paddingTop */
  padding-top: calc(${dt('floatlabel.in.input.paddingTop')} - ${dt('dimension.space.50')});
}
.p-floatlabel:has(> .p-inputmask .p-inputtext:not(:focus):not(.p-filled)) > label {
  top: 50%;
  /* PrimeUIX центрирует лейбл через translateY(-50%), а сброс делает только :has(input[placeholder]);
     без placeholder сдвиг удваивается с margin-top и лейбл уезжает вверх на половину высоты */
  transform: none;
  margin-top: calc(${dt('fonts.lineHeight.400')} / -2);
  font-size: ${dt('fonts.fontSize.200')};
  line-height: ${dt('fonts.lineHeight.400')};
}

.p-floatlabel-in:has(.p-inputmask) label .extra-inputmask-label-icon {
  font-size: ${dt('dimension.size.400')};
  pointer-events: auto;
}
.p-floatlabel:has(:is(input:focus, input.p-filled, .p-inputwrapper-focus, .p-inputwrapper-filled)) label .extra-inputmask-label-icon {
  font-size: ${dt('fonts.fontSize.100')};
}

.p-floatlabel:has(> .p-inputmask .p-inputtext:focus) > label,
.p-floatlabel:has(> .p-inputmask .p-inputtext.p-filled) > label {
  top: calc(${dt('floatlabel.in.active.top')} - ${dt('dimension.space.50')});
  font-size: ${dt('floatlabel.root.active.fontSize')};
  line-height: ${dt('fonts.lineHeight.150')};
}

/* Внутри p-floatlabel лейбл лежит поверх поля — курсор должен быть как у ввода */
.extra-inputmask-body > .p-floatlabel > .extra-inputmask-label {
  cursor: text;
  color: ${dt('floatlabel.color')};
}

/* ─── Clear icon ───
   Иконка очистки у p-inputmask своя (не p-iconfield), поэтому размер задаём ей отдельно
   тем же токеном, что и иконкам inputtext. */
.p-inputmask-clear-icon {
  width: ${dt('inputtext.extend.iconSize')};
  height: ${dt('inputtext.extend.iconSize')};
  margin-top: calc(${dt('inputtext.extend.iconSize')} / -2);
}

/* Иконка лежит поверх поля абсолютом — освобождаем под неё место справа, иначе
   значение уезжает под крестик. Класс ставится по пропу clearable (а не по наличию
   иконки), чтобы padding не прыгал на первом введённом символе. */
.p-inputtext.extra-inputmask-clearable {
  padding-inline-end: calc(${dt('inputtext.root.paddingX')} * 2 + ${dt('inputtext.extend.iconSize')});
}

.p-inputtext.extra-inputmask-clearable.p-inputtext-xlg {
  padding-inline-end: calc(${dt('inputtext.extend.extXlg.paddingX')} * 2 + ${dt('inputtext.extend.iconSize')});
}

/* ─── Sizes ───
   Базовые small/large приходят из pSize, xlg — класс на самом input (styleClass).
   Хост extra-input-mask с display: contents из раскладки выпадает, селектор идёт
   от p-inputmask. */
p-inputmask > .p-inputtext.p-inputtext-xlg {
  font-size: ${dt('inputtext.extend.extXlg.fontSize')};
  padding: ${dt('inputtext.extend.extXlg.paddingY')} ${dt('inputtext.extend.extXlg.paddingX')};
}
`;
