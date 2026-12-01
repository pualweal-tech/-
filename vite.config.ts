import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({base:'./',build:{outDir:'docs'},plugins:[react()],server:{host:'127.0.0.1',port:4180,strictPort:true,open:false},preview:{host:'127.0.0.1',port:4180,strictPort:true}});
