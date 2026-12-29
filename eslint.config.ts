// Lints the app's own TypeScript: its browser specs and config files. The section's
// package has its own config, and the platform is linted in its own repo.
import { eslintConfigPrettier, sentinelEslintBase } from '@sentinel/web-config/eslint'

export default [
  {
    ignores: ['sentinel/**', 'section/**', 'spa-dist/**', '.venv/**', 'playwright-report/**'],
  },
  ...sentinelEslintBase,
  eslintConfigPrettier,
]
