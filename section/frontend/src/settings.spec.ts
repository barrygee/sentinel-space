import { describe, it, expect } from 'vitest'
import type { SettingControl } from '@sentinel/shell-api/types/settings'
import { getSettingItems, getSettingsSections } from '@sentinel/shell-api/shell/settingsRegistry'
import JsonDataControl from '@sentinel/shell-api/settings/JsonDataControl.vue'
import { registerSpaceSettings } from './settings'
import SpaceHoverPreviewControl from './settings/SpaceHoverPreviewControl.vue'
import SpaceTleDatabaseControl from './settings/SpaceTleDatabaseControl.vue'
import SpaceTleManualControl from './settings/SpaceTleManualControl.vue'
import SpaceTleUrlControl from './settings/SpaceTleUrlControl.vue'

registerSpaceSettings()

/**
 * Space's part of the Settings catalogue: which control edits each setting,
 * with which props and events, and its card layout. Pinned, so moving a setting
 * can't silently change how it is edited.
 */
const EXPECTED: Array<[id: string, control: SettingControl]> = [
  ['space-tle-url', { component: SpaceTleUrlControl, emits: ['stage'], layout: 'half' }],
  ['space-manual-tle', { component: SpaceTleManualControl, layout: 'half' }],
  ['space-tle-database', { component: SpaceTleDatabaseControl, layout: 'half' }],
  [
    'space-sat-radio-file',
    {
      component: JsonDataControl,
      props: {
        getUrl: '/api/space/radio/file',
        postUrl: '/api/space/radio/file',
        filename: 'satellite_radio.json',
      },
      emits: ['stage'],
      layout: 'full',
    },
  ],
  [
    'space-filter-hover-preview',
    { component: SpaceHoverPreviewControl, emits: ['stage'], layout: 'half' },
  ],
]

describe('Space settings catalogue', () => {
  it('adds the SPACE page to the Settings nav', () => {
    expect(getSettingsSections()).toContainEqual({
      key: 'space',
      label: 'SPACE',
      order: 20,
      domain: true,
    })
  })

  it('lists every setting in order, with the control that edits it', () => {
    const spaceItems = getSettingItems().filter((item) => item.section === 'space')
    expect(spaceItems.map((item) => [item.id, item.control])).toEqual(EXPECTED)
  })

  it('labels every item with the section’s nav label', () => {
    const spaceItems = getSettingItems().filter((item) => item.section === 'space')
    expect(new Set(spaceItems.map((item) => item.sectionLabel))).toEqual(new Set(['SPACE']))
  })
})
