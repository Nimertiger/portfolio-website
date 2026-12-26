import { create_app_config } from '🍎/helpers/create-app-config.ts';
import { is_launchpad_open } from '🍎/state/launchpad.svelte.ts';

const wallpapers = create_app_config({
	title: 'Wallpapers',
	resizable: true,

	height: 600,
	width: 800,

	dock_breaks_before: true,
});

const calculator = create_app_config({
	title: 'Calculator',

	expandable: true,
	resizable: false,

	height: 250 * 1.414,
	width: 250,
});

const calendar = create_app_config({
	title: 'Calendar',
	resizable: true,
});

const vscode = create_app_config({
	title: 'VSCode',
	resizable: true,

	height: 600,
	width: 800,
});

const finder = create_app_config({
	title: 'Finder',
	resizable: true,

	// dockBreaksBefore: true,
	should_open_window: false,
});

const launchpad = create_app_config({
	title: 'Launchpad',
	resizable: false,

	should_open_window: false,
	external_action: () => {
		is_launchpad_open.value = !is_launchpad_open.value;
	},
});

const safari = create_app_config({
	title: 'Safari',
	resizable: true,
});

const systemPreferences = create_app_config({
	title: 'System Preferences',
	resizable: true,
});

const about = create_app_config({
	title: `About Me`,
	resizable: true,

	dock_breaks_before: true,

	height: 600,
	width: 800,
});

const viewSource = create_app_config({
	title: `View Source`,
	resizable: true,

	should_open_window: false,
	external_action: () => window.open('https://github.com/Nimertiger', '_blank'),
});

const appstore = create_app_config({
	title: 'App Store',
	resizable: true,
});

const neovim = create_app_config({
	title: 'Neovim',
	resizable: true,

	height: 600,
	width: 800,
});

const kitty = create_app_config({
	title: 'kitty',
	resizable: true,

	height: 500,
	width: 750,
});

const safariOld = create_app_config({
	title: 'Safari',
	resizable: true,

	height: 600,
	width: 900,
});

const claude = create_app_config({
	title: 'Claude',
	resizable: true,

	height: 420,
	width: 480,
});

const spotifyDisco = create_app_config({
	title: 'Spotify',
	resizable: true,

	height: 280,
	width: 460,
});

const projects = create_app_config({
	title: 'Projects',
	resizable: true,
	show_in_dock: false,

	height: 550,
	width: 700,
});

const university = create_app_config({
	title: 'University',
	resizable: true,
	show_in_dock: false,

	height: 550,
	width: 700,
});

const myBooks = create_app_config({
	title: 'My Books',
	resizable: true,
	show_in_dock: false,

	height: 550,
	width: 700,
});

const trash = create_app_config({
	title: 'Trash',

	should_open_window: false,
	dock_breaks_before: true,
});

export const apps_config = {
	finder,
	'launchpad-tahoe': launchpad,
	wallpapers,
	calculator,
	calendar,
	vscode,
	appstore,
	neovim,
	kitty,
	'safari-old': safariOld,
	// safari,

	// 'system-preferences': systemPreferences,

	claude,
	'spotify-disco': spotifyDisco,

	projects,
	university,
	'my-books': myBooks,

	about,
	'view-source': viewSource,

	trash,
};
