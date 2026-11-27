import { defineConfig } from 'vite';

// BASE is set by the deploy workflow ('/repo-name/' for project sites, '/' for username.github.io).
export default defineConfig({ base: process.env.BASE || '/' });
