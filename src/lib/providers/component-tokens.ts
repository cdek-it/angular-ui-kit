import { definePreset, Theme, type StyleOptions } from '@primeuix/themes';
import type { ComponentsDesignTokens, Preset } from '@primeuix/themes/types';

/** Publish component variables even when the corresponding PrimeNG component is not rendered. */
export function withExtraThemeTokens(
  preset: Preset,
  components: readonly (keyof ComponentsDesignTokens & string)[]
): Preset {
  const names = [...new Set(components)];
  if (!names.length) return preset;

  const originalCss = preset.css;
  return definePreset(preset, {
    css: (context: StyleOptions) => {
      const globalCss = typeof originalCss === 'function' ? originalCss(context) : originalCss;
      // Read the active, inherited preset on every generation so runtime overrides stay effective.
      // This low-level PrimeUIX dependency is intentionally contained in the kit.
      return [globalCss, ...names.map((name) => Theme.getComponent(name, undefined).css)].filter(Boolean).join('\n');
    }
  });
}
