import { defineConfig } from 'vite'
import { page } from './src/view.js'

export default defineConfig({
  base: './',
  plugins: [{
    name: 'studio-homepage',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<!--studio-homepage-->', () => page('en'))
      },
    },
  }],
})
