// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
// import babel from '@rolldown/plugin-babel'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   devtools: {
//     // Remove this `apply` property to enable devtools for build as well
//     apply: 'serve',
//   },
//   plugins: [
//     react(),
//     babel({ presets: [reactCompilerPreset()] })
//   ],
// })


import {
  defineConfig,
  loadEnv
} from 'vite'
import react from '@vitejs/plugin-react'
import {
  fileURLToPath
} from 'url'
import {
  dirname
} from 'path'
import tailwindcss from '@tailwindcss/vite'

const __dirname = dirname(fileURLToPath(
  import.meta.url
))

export default defineConfig(({
  mode
}) => {
  const env = loadEnv(mode, __dirname, '')
  const appenv = env.VITE_APP_ENV || 'development'

  const portDetails = {
    production: Number(env.VITE_APP_PORT_PRD) || 3100,
    quality: Number(env.VITE_APP_PORT_QAS) || 3101,
    development: Number(env.VITE_APP_PORT_DEV) || 3102,
  }

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },

    plugins: [
      react(),
      tailwindcss(),
    ],

    // Admin application is served under /admin
    base: '/',

    server: {
      port: portDetails[appenv],
      host: true,
    },
  }
})