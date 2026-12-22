/**
 * E2E-спека ToggleSwitch: роль switch, переключение, состояния, лейбл и клавиатура.
 */

const STORIES = [
  { id: 'components-form-toggleswitch--default', name: 'Default' },
  { id: 'components-form-toggleswitch--checked', name: 'Checked' },
  { id: 'components-form-toggleswitch--danger', name: 'Danger' },
  { id: 'components-form-toggleswitch--disabled', name: 'Disabled' },
  { id: 'components-form-toggleswitch--label-left', name: 'LabelLeft' },
  { id: 'components-form-toggleswitch--loading', name: 'Loading' }
];

const smoke = (story) => ({
  name: `Smoke: ${story.name}`,
  story: story.id,
  run: async ({ page, expect, errors }) => {
    expect(errors.filter((error) => error.type === 'pageerror').map((error) => error.text), 'ошибки страницы').toEqual([]);
    expect(await page.locator('.p-toggleswitch-input').count(), 'переключатель').toBe(1);
    const box = await page.locator('#storybook-root').boundingBox();
    expect(Boolean(box && box.width > 0), 'ширина story').toBe(true);
  }
});


const openSwitch = async (page, url, args) => {
  await page.goto(`${url}&args=${args}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
};

export default {
  component: 'toggleswitch',
  stories: Object.fromEntries(STORIES.map((story) => [story.id, story.id])),
  tests: [
    {
      name: 'Properties: label и labelPosition',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'label:Custom;labelPosition:left');
        expect((await page.locator('label').innerText()).trim(), 'label').toBe('Custom');
        expect((await page.locator('.extra-toggleswitch').getAttribute('class')) ?? '', 'left').toContain('extra-toggleswitch--left');
      }
    },
    {
      name: 'Properties: caption',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'caption:CustomCaption');
        expect((await page.locator('.toggleswitch-caption').innerText()).trim(), 'caption').toBe('CustomCaption');
      }
    },
    {
      name: 'Properties: ariaLabel',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'ariaLabel:Check');
        expect(await page.locator('.p-toggleswitch-input').getAttribute('aria-label'), 'aria-label').toBe('Check');
      }
    },
    {
      name: 'Properties: ariaLabelledBy',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'ariaLabelledBy:some-label');
        expect(await page.locator('.p-toggleswitch-input').getAttribute('aria-labelledby'), 'aria-labelledby').toBe('some-label');
      }
    },
    {
      name: 'Properties: autofocus',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'autofocus:true');
        expect(await page.evaluate(() => document.activeElement?.classList.contains('p-toggleswitch-input')), 'фокус').toBe(true);
      }
    },
    {
      name: 'Properties: tabindex',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'tabindex:3');
        expect(await page.locator('.p-toggleswitch-input').getAttribute('tabindex'), 'tabindex').toBe('3');
      }
    },
    {
      name: 'Properties: readonly',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'readonly:true');
        const input = page.locator('.p-toggleswitch-input');
        await input.click({ force: true });
        await page.keyboard.press('Space');
        await page.waitForTimeout(200);
        expect(await input.isChecked(), 'не изменился').toBe(false);
      }
    },
    {
      name: 'Properties: required валидирует',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect, url }) => {
        await openSwitch(page, url, 'required:true');
        const error = await page.evaluate(() => {
          const instance = globalThis.ng?.getComponent(document.querySelector('extra-toggleswitch'));
          return instance?.validate({ value: false });
        });
        expect(Boolean(error), 'required error').toBe(true);
      }
    },
    {
      name: 'Properties: onChange, onFocus и onBlur',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect }) => {
        await page.evaluate(() => {
          const instance = globalThis.ng?.getComponent(document.querySelector('extra-toggleswitch'));
          window.__switchEvents = [];
          instance?.onChange.subscribe(() => window.__switchEvents.push('change'));
          instance?.onFocus.subscribe(() => window.__switchEvents.push('focus'));
          instance?.onBlur.subscribe(() => window.__switchEvents.push('blur'));
        });
        const input = page.locator('.p-toggleswitch-input');
        await input.focus();
        await input.blur();
        await input.click({ force: true });
        await page.waitForTimeout(200);
        const events = await page.evaluate(() => window.__switchEvents);
        expect(events.includes('focus'), 'onFocus').toBe(true);
        expect(events.includes('blur'), 'onBlur').toBe(true);
        expect(events.includes('change'), 'onChange').toBe(true);
      }
    },
    ...STORIES.map(smoke),
    {
      name: 'Default: role=switch, клик и aria-checked',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect }) => {
        const input = page.locator('.p-toggleswitch-input').first();
        expect(await input.getAttribute('role'), 'role').toBe('switch');
        expect(await input.getAttribute('aria-checked'), 'до клика').toBe('false');
        await page.locator('.p-toggleswitch').first().click();
        expect(await input.isChecked(), 'checked').toBe(true);
        expect(await input.getAttribute('aria-checked'), 'после клика').toBe('true');
      }
    },
    {
      name: 'Default: label связан с input и переключает',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect }) => {
        const input = page.locator('.p-toggleswitch-input').first();
        const inputId = await input.getAttribute('id');
        const label = page.locator('label').first();
        expect(await label.getAttribute('for'), 'for').toBe(inputId);
        expect((await label.innerText()).trim(), 'текст лейбла').toBe('Label');
        await label.click();
        expect(await input.isChecked(), 'выбрано кликом по label').toBe(true);
      }
    },
    {
      name: 'Checked: включённое состояние',
      story: 'components-form-toggleswitch--checked',
      run: async ({ page, expect }) => {
        const input = page.locator('.p-toggleswitch-input').first();
        expect(await input.isChecked(), 'checked').toBe(true);
        expect(await input.getAttribute('aria-checked'), 'aria-checked').toBe('true');
        expect((await page.locator('.p-toggleswitch').first().getAttribute('class')) ?? '', 'класс').toContain('p-toggleswitch-checked');
      }
    },
    {
      name: 'Danger: p-invalid и подпись ошибки',
      story: 'components-form-toggleswitch--danger',
      run: async ({ page, expect }) => {
        expect((await page.locator('.p-toggleswitch').first().getAttribute('class')) ?? '', 'invalid').toContain('p-invalid');
        expect(await page.locator('body').innerText(), 'текст ошибки').toContain('Обязательное поле');
      }
    },
    {
      name: 'Disabled: input disabled, клик не переключает',
      story: 'components-form-toggleswitch--disabled',
      run: async ({ page, expect }) => {
        const input = page.locator('.p-toggleswitch-input').first();
        expect(await input.isDisabled(), 'disabled').toBe(true);
        expect((await page.locator('.p-toggleswitch').first().getAttribute('class')) ?? '', 'p-disabled').toContain('p-disabled');
        try {
          await page.locator('.p-toggleswitch').first().click({ force: true, timeout: 1500 });
        } catch {
          /* disabled-элемент может не принимать клик — это ожидаемо */
        }
        expect(await input.isChecked(), 'не переключён').toBe(false);
      }
    },
    {
      name: 'Loading: aria-busy, индикатор и блокировка',
      story: 'components-form-toggleswitch--loading',
      run: async ({ page, expect }) => {
        const sw = page.locator('.p-toggleswitch').first();
        const input = page.locator('.p-toggleswitch-input').first();
        expect(await sw.getAttribute('aria-busy'), 'aria-busy').toBe('true');
        expect(await page.locator('.extra-toggleswitch-spinner').count(), 'индикатор').toBe(1);
        await sw.click({ force: true });
        await input.focus();
        await page.keyboard.press('Space');
        await page.waitForTimeout(200);
        expect(await input.isChecked(), 'не переключён').toBe(false);
      }
    },
    {
      name: 'LabelLeft: класс left и label связан с input',
      story: 'components-form-toggleswitch--label-left',
      run: async ({ page, expect }) => {
        expect((await page.locator('.extra-toggleswitch').getAttribute('class')) ?? '', 'left').toContain('extra-toggleswitch--left');
        const inputId = await page.locator('.p-toggleswitch-input').first().getAttribute('id');
        expect(await page.locator('label').first().getAttribute('for'), 'for').toBe(inputId);
      }
    },
    {
      name: 'Keyboard: Space переключает',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect }) => {
        const input = page.locator('.p-toggleswitch-input').first();
        await input.focus();
        await page.keyboard.press('Space');
        expect(await input.isChecked(), 'включено с клавиатуры').toBe(true);
      }
    },
    {
      name: 'ToggleSwitch: tabindex не NaN',
      story: 'components-form-toggleswitch--default',
      run: async ({ page, expect }) => {
        const tabindex = await page.locator('.p-toggleswitch-input').first().getAttribute('tabindex');
        expect(tabindex === null || /^-?\d+$/.test(tabindex), 'валидный tabindex').toBe(true);
      }
    },
    { ...smoke(STORIES[0]), name: 'Smoke: Default (тёмная тема)', theme: 'dark' }
  ]
};
