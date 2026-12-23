import path from 'node:path'
import tailwindcss from 'tailwindcss'

export default {
  plugins: [tailwindcss(path.resolve(import.meta.dirname, '../tailwind.config.js'))],
}
