import { baseConfig as fmtBaseConfig } from '@mheob/oxfmt-config';
import { baseConfig, baseJsConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	fmt: fmtBaseConfig,
	lint: {
		extends: [baseConfig, baseJsConfig],
		ignorePatterns: ['coverage/**', 'dist/**'],
		jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		options: { typeAware: true, typeCheck: true },
		rules: {
			'vite-plus/prefer-vite-plus-imports': 'error',
		},
	},
	pack: {
		clean: true,
		dts: true,
		entry: ['src/index.ts'],
		// `package.json` publishes `dist/index.js` and `dist/index.d.ts`, not `.mjs` and `.d.mts`.
		fixedExtension: false,
		format: ['esm'],
		minify: true,
	},
	staged: {
		'*': 'vp check --fix',
		'package.json': 'pnpm check:catalog',
	},
	test: {
		coverage: {
			exclude: ['src/**/*.test.ts'],
			include: ['src/**/*.ts'],
			provider: 'v8',
			reporter: ['text', 'lcov'],
			reportsDirectory: 'coverage',
		},
		include: ['src/**/*.test.ts'],
	},
});
