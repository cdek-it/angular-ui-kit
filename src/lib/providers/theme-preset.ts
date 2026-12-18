import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core';
import type { ThemeOptions } from '@primeuix/themes';
import type { ComponentsDesignTokens, Preset as ThemePreset } from '@primeuix/themes/types';
import { PrimeNG, providePrimeNG } from 'primeng/config';
import { withExtraThemeTokens } from './component-tokens';
import { RU_TRANSLATION } from './prime-preset/locale/ru';
import Preset from './prime-preset/theme.preset';

export interface ExtraThemesConfig {
  /** Defaults to the UI Kit preset. */
  preset?: ThemePreset;
  /** Eagerly publish these components' design tokens, without rendering their components. */
  components?: readonly (keyof ComponentsDesignTokens & string)[];
  options?: Omit<ThemeOptions, 'darkModeSelector'> & { darkModeSelector?: string | false };
}

export function provideExtraThemes(config: ExtraThemesConfig = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    providePrimeNG({
      theme: {
        preset: withExtraThemeTokens(config.preset ?? Preset, config.components ?? []),
        options: {
          darkModeSelector: false,
          cssLayer: false,
          ...config.options
        }
      }
    }),
    // Русский — только умолчание. Через providePrimeNG({ translation }) он бы применялся
    // в порядке объявления провайдеров и затирал перевод приложения, заданный раньше.
    // Environment-инициализатор выполняется до всех инициализаторов приложения,
    // поэтому перевод приложения побеждает при любом порядке
    provideEnvironmentInitializer(() => inject(PrimeNG).setTranslation(RU_TRANSLATION))
  ]);
}
