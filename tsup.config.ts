import {defineConfig} from 'tsup';

export default defineConfig({
	entry: ['source/cli.tsx'],
	format: ['esm'],
	target: 'node18',
	banner: {js: '#!/usr/bin/env node'},
	external: ['react-devtools-core'],
});
