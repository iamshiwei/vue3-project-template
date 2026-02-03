import { defineConfig } from 'unocss'
import { presetWind3, presetIcons } from 'unocss'
export default defineConfig({
  // ...UnoCSS options
  presets: [
    presetWind3(),
    presetIcons({
      prefix: 'i-',
      extraProperties: { display: 'inline-block' },
    }),
  ],
})
