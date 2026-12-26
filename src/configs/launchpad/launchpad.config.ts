import type { AppID } from '🍎/state/apps.svelte.ts';

export type LaunchpadTile = {
	title: string;
	icon: string;
	/** lowercase, space-separated search terms; must include the title itself */
	keywords: string;
} & ({ kind: 'app'; app_id: AppID } | { kind: 'decorative' });

export const launchpad_tiles: LaunchpadTile[] = [
	// Real apps — clicking these opens the actual app, same as the Dock.
	{
		kind: 'app',
		title: 'Finder',
		icon: '/app-icons/finder/256.webp',
		keywords: 'finder files browser',
		app_id: 'finder',
	},
	{
		kind: 'app',
		title: 'Calculator',
		icon: '/app-icons/calculator/256.webp',
		keywords: 'calculator math',
		app_id: 'calculator',
	},
	{
		kind: 'app',
		title: 'Calendar',
		icon: '/app-icons/calendar/256.webp',
		keywords: 'calendar schedule dates',
		app_id: 'calendar',
	},
	{
		kind: 'app',
		title: 'VS Code',
		icon: '/app-icons/vscode-dark/VS_Code_2.0_HU2Yb9vSDQ_icns-819250e9aa_256x256x32.png',
		keywords: 'vs code vscode editor visual studio code',
		app_id: 'vscode',
	},
	{
		kind: 'app',
		title: 'App Store',
		icon: '/app-icons/appstore-dark/App_Store_rrMstF1PhZ-d508cd312b_256x256x32.png',
		keywords: 'app store appstore',
		app_id: 'appstore',
	},
	{
		kind: 'app',
		title: 'Neovim',
		icon: '/app-icons/neovim/256.webp',
		keywords: 'neovim vim editor',
		app_id: 'neovim',
	},
	{
		kind: 'app',
		title: 'Kitty',
		icon: '/app-icons/kitty/256.webp',
		keywords: 'kitty terminal shell',
		app_id: 'kitty',
	},
	{
		kind: 'app',
		title: 'Safari',
		icon: '/app-icons/safari-old/256.webp',
		keywords: 'safari browser web',
		app_id: 'safari-old',
	},
	{
		kind: 'app',
		title: 'Claude',
		icon: '/app-icons/claude/256.webp',
		keywords: 'claude ai assistant chat',
		app_id: 'claude',
	},
	{
		kind: 'app',
		title: 'Spotify',
		icon: '/app-icons/spotify-disco/256.webp',
		keywords: 'spotify music',
		app_id: 'spotify-disco',
	},
	{
		kind: 'app',
		title: 'About Me',
		icon: '/app-icons/about/256.webp',
		keywords: 'about me profile resume',
		app_id: 'about',
	},
	{
		kind: 'app',
		title: 'View Source',
		icon: '/app-icons/view-source/256.webp',
		keywords: 'view source github code repo',
		app_id: 'view-source',
	},
	{
		kind: 'app',
		title: 'Wallpapers',
		icon: '/app-icons/wallpapers/256.webp',
		keywords: 'wallpapers background',
		app_id: 'wallpapers',
	},
	{
		kind: 'app',
		title: 'Projects',
		icon: '/app-icons/folder/256.webp',
		keywords: 'projects folder',
		app_id: 'projects',
	},
	{
		kind: 'app',
		title: 'University',
		icon: '/app-icons/university-better/Folder_University_BSTHd8quTk-103137499f_512x512x32.png',
		keywords: 'university school coursework classes',
		app_id: 'university',
	},
	{
		kind: 'app',
		title: 'My Books',
		icon: '/app-icons/books/256.png',
		keywords: 'my books reading',
		app_id: 'my-books',
	},

	// Decorative — bounce on click, no-op. Tools Mohamed uses that don't run in a browser.
	{
		kind: 'decorative',
		title: 'Mail',
		icon: '/app-icons/mail/256.png',
		keywords: 'mail email',
	},
	{
		kind: 'decorative',
		title: 'Messages',
		icon: '/app-icons/messages/256.png',
		keywords: 'messages imessage chat',
	},
	{
		kind: 'decorative',
		title: 'FaceTime',
		icon: '/app-icons/facetime/256.png',
		keywords: 'facetime video call',
	},
	{
		kind: 'decorative',
		title: 'Maps',
		icon: '/app-icons/maps/256.png',
		keywords: 'maps navigation',
	},
	{
		kind: 'decorative',
		title: 'Notes',
		icon: '/app-icons/notes/256.png',
		keywords: 'notes',
	},
	{
		kind: 'decorative',
		title: 'Reminders',
		icon: '/app-icons/reminders/256.png',
		keywords: 'reminders todo',
	},
	{
		kind: 'decorative',
		title: 'Photos',
		icon: '/app-icons/photos/256.png',
		keywords: 'photos gallery images',
	},
	{
		kind: 'decorative',
		title: 'Music',
		icon: '/app-icons/music/256.png',
		keywords: 'music itunes',
	},
	{
		kind: 'decorative',
		title: 'Podcasts',
		icon: '/app-icons/podcasts/256.png',
		keywords: 'podcasts',
	},
	{
		kind: 'decorative',
		title: 'TV',
		icon: '/app-icons/tv/256.png',
		keywords: 'tv apple tv video',
	},
	{
		kind: 'decorative',
		title: 'News',
		icon: '/app-icons/news/256.png',
		keywords: 'news',
	},
	{
		kind: 'decorative',
		title: 'Keynote',
		icon: '/app-icons/keynote/256.png',
		keywords: 'keynote presentation slides',
	},
	{
		kind: 'decorative',
		title: 'System Preferences',
		icon: '/app-icons/system-preferences/256.png',
		keywords: 'system preferences settings',
	},
	{
		kind: 'decorative',
		title: 'Git',
		icon: '/app-icons/git/256.png',
		keywords: 'git version control',
	},
	{
		kind: 'decorative',
		title: 'MongoDB Compass',
		icon: '/app-icons/mongodb/256.png',
		keywords: 'mongodb compass database',
	},
	{
		kind: 'decorative',
		title: 'PostgreSQL',
		icon: '/app-icons/postgre/256.png',
		keywords: 'postgresql postgres database sql',
	},
	{
		kind: 'decorative',
		title: 'Interactive Brokers',
		icon: '/app-icons/IBKR/256.png',
		keywords: 'interactive brokers ibkr trading quant',
	},
	{
		kind: 'decorative',
		title: 'RStudio',
		icon: '/app-icons/Rstudio/256.png',
		keywords: 'rstudio r statistics data science',
	},
	{
		kind: 'decorative',
		title: 'MATLAB',
		icon: '/app-icons/matlab/256.png',
		keywords: 'matlab math engineering quant',
	},
	{
		kind: 'decorative',
		title: 'TradingView',
		icon: '/app-icons/tradingview/256.png',
		keywords: 'tradingview trading charts quant',
	},
	{
		kind: 'decorative',
		title: 'DuckDB',
		icon: '/app-icons/duckdb/256.png',
		keywords: 'duckdb database analytics sql',
	},
	{
		kind: 'decorative',
		title: 'Zotero',
		icon: '/app-icons/zotero/256.png',
		keywords: 'zotero research citations references',
	},
	{
		kind: 'decorative',
		title: 'Postman',
		icon: '/app-icons/postman/256.png',
		keywords: 'postman api testing',
	},
	{
		kind: 'decorative',
		title: 'Citrix',
		icon: '/app-icons/citrix/256.png',
		keywords: 'citrix remote desktop',
	},
];
