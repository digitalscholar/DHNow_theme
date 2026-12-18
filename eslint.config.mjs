import wordpress from '@wordpress/eslint-plugin';
import globals from 'globals';

export default [
	...wordpress.configs.esnext,
	{
		languageOptions: {
			globals: globals.browser,
		},
	},
];
