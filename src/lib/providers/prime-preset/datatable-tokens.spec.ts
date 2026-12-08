import { $dt, Theme } from '@primeuix/themes';
import Preset from './theme.preset';

describe('DataTable selection tokens from Figma', () => {
  afterEach(() => Theme.setTheme({}));

  it('resolves gray selection and readable text for rows and headers in both color schemes', () => {
    Theme.setTheme({ preset: Preset, options: { darkModeSelector: '.dark', cssLayer: false } });
    // Body 1308:3033/1308:3041 and header 1292:1288/1292:1312 use the same semantic aliases.
    for (const kind of ['row', 'header.cell']) {
      expect($dt(`datatable.${kind}.selected.background`).value).toBe('light-dark(#cecfd2,#56595f)');
      expect($dt(`datatable.${kind}.selected.color`).value).toBe('light-dark(#2b2e33,#ffffff)');
    }
    for (const kind of ['row', 'header.cell']) {
      expect($dt(`datatable.extended.ext.${kind}.selected.hover.background`).value).toBe('light-dark(#a2a5a9,#6d7076)');
    }
  });
});
