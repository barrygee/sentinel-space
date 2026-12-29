import type { Page } from '@playwright/test'
import { installDefaultMocks } from '../../sentinel/frontend/vue/e2e/support/mockApi'

export { openSettingsGroups } from '../../sentinel/frontend/vue/e2e/support/settingsGroups'
export { waitForShellHydration } from '../../sentinel/frontend/vue/e2e/support/hydrationGate'
export {
  clearPersistedState,
  seedSidebarOpen,
  seedSidebarTabMap,
} from '../../sentinel/frontend/vue/e2e/support/seedStore'

/** Answers `path` with `body` as JSON. */
async function fulfillJson(page: Page, path: string, body: unknown): Promise<void> {
  await page.route(path, (route) => {
    void route.fulfill({ contentType: 'application/json', body: JSON.stringify(body) })
  })
}

/**
 * The backend of the Space app, as its browser specs see it: the platform's
 * stubs, with Space as the only section and none of the radio services. Space
 * has a TLE database, but no satellites or passes listed; a spec adds its own
 * with `page.route()` after this.
 */
export async function installSpaceAppMocks(page: Page): Promise<void> {
  await installDefaultMocks(page)

  // As the real backend lists this app: its section, and no radio hub or SDR Manager.
  await fulfillJson(page, '/api/app/sections', {
    sections: [{ id: 'space', kind: 'section', remoteEntry: '/remotes/space/remoteEntry.js' }],
  })

  // Satellites are stored, so the "no TLE data" card stays hidden.
  await fulfillJson(page, '/api/space/tle/status', { total: 42, last_updated: null })
  await fulfillJson(page, '/api/space/tle/list', { satellites: [] })
  // The PASSES pane adds a query string.
  await fulfillJson(page, '/api/space/passes**', {
    passes: [],
    satellite_count: 0,
    computed_at: '',
  })
}
