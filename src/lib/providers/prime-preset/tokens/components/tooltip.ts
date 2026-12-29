/**
 * Кастомная CSS-стилизация для компонента p-tooltip.
 * Подключается в map-tokens.ts: `import { tooltipCss } from './tokens/components/tooltip'`
 *
 * Геометрию и цвета применяет сам PrimeNG из токенов пресета (tooltip.root.*, tooltip.colorScheme.*):
 * maxWidth, gutter (он же размер стрелки), padding, borderRadius, shadow, фон и цвет текста.
 * Типографики у Aura для подсказки нет вовсе — её задаём здесь.
 */
export const tooltipCss = ({ dt }: { dt: (token: string) => string }): string => `
/* Типографика Tooltip по Figma <Tooltip> (24:1369): 14/18, Noto Sans Regular. */
.p-tooltip .p-tooltip-text {
  font-family: ${dt('fonts.fontFamily.base')};
  font-size: ${dt('fonts.fontSize.200')};
  font-weight: ${dt('fonts.fontWeight.regular')};
  line-height: ${dt('fonts.lineHeight.300')};
  letter-spacing: ${dt('fonts.letterSpacing.500')};
}
`;
