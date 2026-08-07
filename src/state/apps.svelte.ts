import type { apps_config } from '🍎/configs/apps/apps-config';

export type AppID = keyof typeof apps_config;

export const apps = $state({
	open: {
		wallpapers: false,
		finder: true,
		'launchpad-tahoe': false,
		vscode: false,
		calculator: false,
		// safari: false,
		appstore: false,
		calendar: false,
		// 'system-preferences': false,

		neovim: false,
		kitty: false,
		'safari-old': false,
		claude: false,
		'spotify-disco': false,
		projects: false,
		university: false,
		'my-books': false,

		about: true,
		'view-source': true,
	} as Record<AppID, boolean>,

	active: 'about' satisfies AppID,

	/**
	 * Maximum zIndex for the active app
	 * Initialize with -2, so that it becomes 0 when initialised
	 */
	active_z_index: -2,

	z_indices: {
		wallpapers: 0,
		finder: 0,
		'launchpad-tahoe': 0,
		vscode: 0,
		calculator: 0,
		// safari: 0,
		appstore: 0,
		calendar: 0,
		// 'system-preferences': 0,

		neovim: 0,
		kitty: 0,
		'safari-old': 0,
		claude: 0,
		'spotify-disco': 0,
		projects: 0,
		university: 0,
		'my-books': 0,

		about: 1,
		'view-source': 0,
	} as Record<AppID, number>,

	is_being_dragged: false as boolean,

	fullscreen: {
		wallpapers: false,
		finder: false,
		'launchpad-tahoe': false,
		vscode: false,
		calculator: false,
		// safari: false,
		appstore: false,
		calendar: false,
		// 'system-preferences': false,

		neovim: false,
		kitty: false,
		'safari-old': false,
		claude: false,
		'spotify-disco': false,
		projects: false,
		university: false,
		'my-books': false,

		about: false,
		'view-source': false,
	} as Record<AppID, boolean>,
});
