const LASTFM_USER = 'mnemer90';
const LASTFM_API_KEY = '6919c1adb94b5ec487aa120d826bae8f';
const POLL_INTERVAL_MS = 8000;

export type NowPlayingTrack = {
	name: string;
	artist: string;
	album: string;
	image: string;
	url: string;
	isNowPlaying: boolean;
	playedAt: number | null;
};

export const now_playing = $state<{
	track: NowPlayingTrack | null;
	loading: boolean;
	errored: boolean;
}>({
	track: null,
	loading: true,
	errored: false,
});

let subscriberCount = 0;
let intervalId: ReturnType<typeof setInterval> | undefined;

async function fetchNowPlaying() {
	try {
		const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;
		const res = await fetch(url);
		if (!res.ok) throw new Error(`Last.fm responded ${res.status}`);

		const data = await res.json();
		const item = data?.recenttracks?.track?.[0];

		if (!item) {
			now_playing.track = null;
		} else {
			now_playing.track = {
				name: item.name,
				artist: item.artist?.['#text'] ?? 'Unknown artist',
				album: item.album?.['#text'] ?? '',
				image:
					item.image?.find((i: any) => i.size === 'extralarge')?.['#text'] ||
					item.image?.at(-1)?.['#text'] ||
					'',
				url: item.url,
				isNowPlaying: item['@attr']?.nowplaying === 'true',
				playedAt: item.date?.uts ? Number(item.date.uts) : null,
			};
		}

		now_playing.errored = false;
	} catch {
		now_playing.errored = true;
	} finally {
		now_playing.loading = false;
	}
}

/** Starts the shared poll on first subscriber, stops it once the last one unsubscribes. */
export function subscribeNowPlaying() {
	subscriberCount++;

	if (subscriberCount === 1) {
		fetchNowPlaying();
		intervalId = setInterval(fetchNowPlaying, POLL_INTERVAL_MS);
	}

	return function unsubscribe() {
		subscriberCount--;

		if (subscriberCount === 0) {
			clearInterval(intervalId);
			intervalId = undefined;
		}
	};
}
