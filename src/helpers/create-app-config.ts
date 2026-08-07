export type AppConfig = {
	title: string;

	resizable?: boolean;
	expandable?: boolean;
	height?: string | number;
	width?: string | number;

	/** Minimum width in px the window can be resized down to. Defaults to 320. */
	min_width?: number;
	/** Minimum height in px the window can be resized down to. Defaults to 240. */
	min_height?: number;

	should_open_window?: boolean;

	/** The action to do when dock button is clicked */
	external_action?: (e: unknown) => void;

	/** Break before this app */
	dock_breaks_before?: boolean;

	/** Set to false for apps that only live on the desktop, not the dock */
	show_in_dock?: boolean;
};

export const create_app_config = (et: AppConfig) =>
	({
		should_open_window: true,
		dock_breaks_before: false,
		show_in_dock: true,

		resizable: true,
		expandable: false,

		width: 600,
		height: 500,

		min_width: 320,
		min_height: 240,
		...et,
	}) satisfies AppConfig;
