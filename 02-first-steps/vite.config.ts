//import { defineConfig } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'

//swc es speedy, es un compilador de JavaScript escrito en Rust, que se utiliza para transformar y optimizar el código JavaScript. 
// Es conocido por su velocidad y eficiencia en comparación con otros compiladores como Babel. 
// Vite utiliza swc para compilar el código de React, lo que permite una experiencia de desarrollo más rápida y fluida.

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  //Extiende la información compartida de Vite
  test: {
    environment: 'jsdom',
    globals: true
  }
})
