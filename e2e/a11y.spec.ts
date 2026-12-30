import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {
  clearPersistedState,
  installSpaceAppMocks,
  waitForShellHydration,
} from './support/spaceApp'

/**
 * Live accessibility audit: the real axe-core engine in a real browser, over
 * the pages this app shows. Only a browser computes layout, so colour contrast
 * and target size (WCAG 2.5.8) are checked here and not in the unit tests.
 */

const AUDITED_PAGES = [
  { name: 'Space view', path: '/space/', ready: 'main#main #map-wrap' },
  { name: 'Settings › App', path: '/settings/app', ready: '#settings-section-heading' },
  { name: 'Settings › Space', path: '/settings/space', ready: '#settings-section-heading' },
] as const

/** WCAG 2.0 / 2.1 / 2.2 Level A + AA — the bar the project targets. */
const WCAG_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

/**
 * Run axe over the current page, scoped to the project's WCAG AA bar.
 *
 * The MapLibre GL canvas is excluded: a WebGL canvas is inherently opaque to
 * assistive tech, so axe can say nothing useful about its *content*. The map's
 * accessibility is provided instead by an accessible region name plus a sidebar
 * list/data alternative (phase 8-5), and its third-party sub-controls
 * (zoom/attribution) are outside this app's remediation scope.
 */
async function auditPage(page: Page) {
  return new AxeBuilder({ page }).withTags(WCAG_AA_TAGS).exclude('.maplibregl-map').analyze()
}

test.describe('Live accessibility audit (axe-core, WCAG 2.2 AA)', () => {
  for (const { name, path, ready } of AUDITED_PAGES) {
    test(`${name} has no WCAG 2.2 AA violations`, async ({ page }) => {
      // A full-page axe run is slow, and several can share the same cores.
      test.slow()
      await clearPersistedState(page)
      await installSpaceAppMocks(page)
      await page.goto(path)
      await waitForShellHydration(page)
      await expect(page.locator(ready)).toBeAttached()

      const results = await auditPage(page)

      // The rule ids in the message make a failure readable without the HTML report.
      expect(
        results.violations,
        `axe violations on ${path}: ${results.violations.map((violation) => violation.id).join(', ')}`,
      ).toEqual([])
    })
  }
})
