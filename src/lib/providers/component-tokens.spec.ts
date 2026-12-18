import { definePreset, Theme } from '@primeuix/themes';
import { withExtraThemeTokens } from './component-tokens';
import Preset from './prime-preset/theme.preset';

describe('withExtraThemeTokens', () => {
  afterEach(() => Theme.setTheme({}));

  it('keeps the original preset when no component variables are requested', () => {
    expect(withExtraThemeTokens(Preset, [])).toBe(Preset);
  });

  it('publishes inherited variables without loading component rules and preserves global CSS', () => {
    const original = definePreset(Preset, { css: ({ dt }) => `.app { color: ${dt('primary.color')}; }` });
    Theme.setTheme({
      preset: withExtraThemeTokens(original, ['datatable', 'button', 'datatable']),
      options: { darkModeSelector: '.dark', prefix: 'custom', cssLayer: false }
    });

    const css = Theme.getCommon('base', undefined).style ?? '';
    expect(css).toContain('.app { color: var(--custom-primary-color); }');
    expect(css).toContain('--custom-datatable-row-background:');
    expect(css).toContain('--custom-button-sm-icon-only-width:');
    expect(css).toContain('.dark');
    expect(css).not.toContain('.p-datatable .p-datatable-thead');
    expect(css.match(/--custom-datatable-row-selected-background:/g)?.length).toBe(1);
  });

  it('regenerates component variables from the active preset after an override', () => {
    const preset = withExtraThemeTokens(Preset, ['datatable']);
    const options = { darkModeSelector: false, cssLayer: false };
    Theme.setTheme({ preset, options });
    expect(Theme.getCommon('base', undefined).style).not.toContain('rgb(12,34,56)');

    Theme.setTheme({
      preset: definePreset(preset, { components: { datatable: { row: { selectedBackground: 'rgb(12,34,56)' } } } }),
      options
    });
    expect(Theme.getCommon('base', undefined).style).toContain('--p-datatable-row-selected-background:rgb(12,34,56)');
  });
});
