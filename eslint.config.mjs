// @ts-check
import antfu from '@antfu/eslint-config'
import withNuxt from './.nuxt/eslint.config.mjs'

export default antfu({
  pnpm: true,
  unocss: true,
  formatters: true,
  antislop: true,
}).append(withNuxt())
