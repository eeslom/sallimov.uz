import { defineConfig, presetAttributify, presetIcons, presetTypography, presetWind4, transformerDirectives, transformerVariantGroup } from 'unocss'

export default defineConfig({
  shortcuts: [
    ['inp', 'px-4 py-3 border-b border-white/50 focus:border-white focus:placeholder-white sm:text-base text-sm outline-none'],
    ['btn', 'flex px-4 py-3 items-center sm:text-base text-sm cursor-pointer justify-center rounded-lg gap-2 border border-white/50 hover:border-white duration-200 text-center disabled:op-40'],
  ],
  theme: {
    colors: {
      primary: 'var(--primary)',
      accent: 'var(--accent)',
      background: 'var(--background)',
    },
    font: {
      sans: 'Open Sans, system-ui, sans-serif',
      code: 'Fira Code',
    },
  },
  presets: [
    presetWind4(),
    presetAttributify(),
    presetIcons({ scale: 1.2 }),
    presetTypography(),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
