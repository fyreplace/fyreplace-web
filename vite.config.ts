import { promisify } from 'util';
import { exec } from 'child_process';
import autoAdapter from '@sveltejs/adapter-auto';
import nodeAdapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import { defineConfig } from 'vitest/config';
import pkg from './package.json' with { type: 'json' };

const execAsync = promisify(exec);
const version = (await execAsync('git describe --tags --abbrev=0')).stdout.trim().replace(/^v/, '');
const build = (await execAsync('git rev-list --count HEAD')).stdout.trim();

export default defineConfig({
	plugins: [
		sentrySvelteKit({
			adapter: process.env.ADAPTER_NODE ? 'node' : 'auto',
			release: {
				name: `${pkg.name}@${version}+${build}`
			}
		}),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: process.env.ADAPTER_NODE ? nodeAdapter() : autoAdapter()
		}),
		svelteTesting()
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}'],
		environment: 'jsdom',
		setupFiles: ['./vitest.setup.ts']
	}
});
