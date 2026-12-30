import { test, expect, type Page } from '@playwright/test'
import {
  clearPersistedState,
  installSpaceAppMocks,
  openSettingsGroups,
  waitForShellHydration,
} from './support/spaceApp'

/** Space's own Settings page. The panel itself is tested in the platform's repo. */

/** The Settings card titled exactly `title` (descriptions can name other settings). */
function settingCard(page: Page, title: string) {
  return page
    .locator('#settings-body .settings-item')
    .filter({ has: page.locator('.settings-item-label', { hasText: new RegExp(`^${title}$`) }) })
}

test.describe('Space settings', () => {
  test.beforeEach(async ({ page }) => {
    await clearPersistedState(page)
    await installSpaceAppMocks(page)
  })

  test('SPACE shows both ways to import TLEs', async ({ page }) => {
    await page.goto('/space/')
    await waitForShellHydration(page)
    await page.getByRole('button', { name: /^settings$/i }).click()
    await page
      .locator(
        '#settings-sidebar .settings-nav-item:has(.settings-nav-item-label:text-is("SPACE"))',
      )
      .click()
    await openSettingsGroups(page)
    await expect(settingCard(page, 'TLE Import')).toBeVisible()
    await expect(settingCard(page, 'Data Source')).toBeVisible()
    await expect(settingCard(page, 'TLE Database')).toBeVisible()
  })

  test('SPACE TLE category menu paints above the TLE row beneath it', async ({ page }) => {
    await page.goto('/space/')
    await waitForShellHydration(page)
    await page.getByRole('button', { name: /^settings$/i }).click()
    await page
      .locator(
        '#settings-sidebar .settings-nav-item:has(.settings-nav-item-label:text-is("SPACE"))',
      )
      .click()
    await expect(page.locator('#settings-section-heading')).toHaveText(/space/i)
    await openSettingsGroups(page)

    // Each TLE category row is its own stacking context, so without the fix the
    // next TLE row down paints over the first row's open menu.
    const firstTrigger = page.locator('.tle-cat-row-ctrl .settings-dropdown-trigger').first()
    await firstTrigger.scrollIntoViewIfNeeded()
    await firstTrigger.click()
    const openMenu = page.locator('.tle-cat-row-ctrl .settings-dropdown-menu--open')
    await expect(openMenu).toBeVisible()
    // The whole menu must be on screen for elementFromPoint to see it.
    await openMenu.evaluate((menu) => menu.scrollIntoView({ block: 'center' }))

    // The open menu must be the topmost thing across its whole visible box:
    // nothing later in the panel (the next card, group heading or TLE row)
    // may paint over it. Points down the menu's
    // own box are sampled, not each option, because the list scrolls inside
    // the menu and its last options sit below that box until scrolled to.
    const coveredPoints = await openMenu.evaluate((menu) => {
      const box = menu.getBoundingClientRect()
      const samples = [0.1, 0.3, 0.5, 0.7, 0.9].flatMap((down) =>
        [0.2, 0.8].map((across) => ({
          x: box.left + box.width * across,
          y: box.top + box.height * down,
        })),
      )
      return samples
        .filter(({ x, y }) => !menu.contains(document.elementFromPoint(x, y)))
        .map(({ x, y }) => `${Math.round(x)},${Math.round(y)}`)
    })
    expect(coveredPoints).toEqual([])
  })
})
