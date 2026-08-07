<script lang="ts">
	import type { AppID } from '🍎/state/apps.svelte';

	const {
		app_id,
		is_being_dragged,
	}: {
		app_id: AppID;
		is_being_dragged: boolean;
	} = $props();
</script>

{#if app_id === 'calendar'}
	{#await import('./Calendar/Calendar.svelte') then { default: Calendar }}
		<Calendar />
	{/await}
{:else if app_id === 'vscode'}
	{#await import('./VSCode/VSCode.svelte') then { default: VSCode }}
		<VSCode {is_being_dragged} />
	{/await}
{:else if app_id === 'calculator'}
	{#await import('./Calculator/Calculator.svelte') then { default: Calculator }}
		<Calculator />
	{/await}
{:else if app_id === 'wallpapers'}
	{#await import('./WallpaperApp/WallpaperSelectorApp.svelte') then { default: WallpaperSelector }}
		<WallpaperSelector />
	{/await}
{:else if app_id === 'about'}
	{#await import('./About/About.svelte') then { default: About }}
		<About />
	{/await}
{:else if app_id === 'neovim'}
	{#await import('./Neovim/Neovim.svelte') then { default: Neovim }}
		<Neovim />
	{/await}
{:else if app_id === 'kitty'}
	{#await import('./Kitty/Kitty.svelte') then { default: Kitty }}
		<Kitty />
	{/await}
{:else if app_id === 'safari-old'}
	{#await import('./SafariOld/SafariOld.svelte') then { default: SafariOld }}
		<SafariOld />
	{/await}
{:else if app_id === 'projects'}
	{#await import('./Projects/Projects.svelte') then { default: Projects }}
		<Projects />
	{/await}
{:else if app_id === 'claude'}
	{#await import('./Claude/Claude.svelte') then { default: Claude }}
		<Claude />
	{/await}
{:else if app_id === 'spotify-disco'}
	{#await import('./SpotifyDisco/SpotifyDisco.svelte') then { default: SpotifyDisco }}
		<SpotifyDisco />
	{/await}
{:else if app_id === 'university'}
	{#await import('./University/University.svelte') then { default: University }}
		<University />
	{/await}
{:else if app_id === 'my-books'}
	{#await import('./MyBooks/MyBooks.svelte') then { default: MyBooks }}
		<MyBooks />
	{/await}
{:else}
	{#await import('./AppStore/AppStore.svelte') then { default: AppStore }}
		<AppStore {app_id} />
	{/await}
{/if}
