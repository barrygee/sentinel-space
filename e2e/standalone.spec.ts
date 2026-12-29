import { test, expect } from '@playwright/test'
import spaceTleList from './fixtures/space-tle-list.json' with { type: 'json' }
import {
  clearPersistedState,
  installSpaceAppMocks,
  waitForShellHydration,
} from './support/spaceApp'

/** What differs because Space is the app's only section, with no SDR section beside it. */
test.describe('Space as an app of its own', () => {
  test.beforeEach(async ({ page }) => {
    await clearPersistedState(page)
    await installSpaceAppMocks(page)
  })

  test('opens on Space under its own name, with no section links', async ({ page }) => {
    await page.goto('/')
    await waitForShellHydration(page)

    await expect(page).toHaveURL(/\/space\/$/)
    await expect(page).toHaveTitle('SENTINEL SPACE')
    await expect(page.getByRole('region', { name: /space domain map/i })).toBeAttached()
    await expect(page.getByRole('navigation', { name: /domains/i })).toHaveCount(0)
  })

  test('a satellite with a downlink offers no auto-tune or record', async ({ page }) => {
    // The downlink is what would bring the two buttons up beside an SDR section.
    const satellites = spaceTleList.satellites.map((satellite) => ({
      ...satellite,
      downlink_hz: 145_800_000,
      downlink_mode: 'FM',
    }))
    await page.route('/api/space/tle/list', (route) => {
      void route.fulfill({
        contentType: 'application/json',
        body: JSON.stringify({ satellites }),
      })
    })

    await page.goto('/space/')
    await waitForShellHydration(page)
    await page.locator('[data-tab="search"]').click()
    await page.getByRole('combobox', { name: /filter satellites/i }).fill('ISS')
    await page.locator('.bfp-result-item').first().click()

    // The downlink reached the page, so the missing buttons are not down to missing data.
    await expect(page.getByText('145.800 MHz').first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'Enable pass alerts' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Auto-tune SDR' })).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Record pass' })).toHaveCount(0)
  })
})
