import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import reactComponentGrep from "react-component-grep/vite";


// https://vite.dev/config/
export default defineConfig({
  plugins: [ reactComponentGrep(), react()]
})
