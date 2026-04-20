import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from "vite-plugin-singlefile" // <-- 新增这一行

export default defineConfig({
  plugins: [react(), viteSingleFile()], // <-- 在插件数组里加入 viteSingleFile()
})