<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	let termEl: HTMLDivElement;
	let term: import('@xterm/xterm').Terminal | undefined;
	let resizeObserver: ResizeObserver | undefined;

	const PROMPT = '\x1b[36mmohamed@portfolio\x1b[0m:\x1b[34m~\x1b[0m$ ';

	const commands: Record<string, string> = {
		help: 'Available commands: help, whoami, about, projects, resume, neofetch, cmatrix [rainbow], clear',
		about:
			"3rd year Computer Science student @ American University of Sharjah.\r\nInto markets, systems, and building things end-to-end.",
		projects: 'See the Projects folder on the desktop for the full list.',
		resume: 'Opening resume.pdf...',
		ls: 'Desktop  Documents  Projects  resume.pdf',
	};

	let inputBuffer = '';
	const sessionStart = Date.now();

	let matrixInterval: ReturnType<typeof setInterval> | undefined;
	let matrixActive = false;

	const MAC_LOGO = [
		"                    'c.",
		'                 ,xNMM.',
		'               .OMMMMo',
		'               OMMM0,',
		"     .;loddo:' loolloddol;.",
		'   cKMMMMMMMMMMNWMMMMMMMMMM0:',
		' .KMMMMMMMMMMMMMMMMMMMMMMMWd.',
		' XMMMMMMMMMMMMMMMMMMMMMMMX.',
		';MMMMMMMMMMMMMMMMMMMMMMMM:',
		':MMMMMMMMMMMMMMMMMMMMMMMM:',
		'.MMMMMMMMMMMMMMMMMMMMMMMMX.',
		' kMMMMMMMMMMMMMMMMMMMMMMMMWd.',
		' .XMMMMMMMMMMMMMMMMMMMMMMMMMMk',
		'  .XMMMMMMMMMMMMMMMMMMMMMMMMK.',
		'    kMMMMMMMMMMMMMMMMMMMMMMd',
		'     ;KMMMMMMWXXWMMMMMMMk.',
		'       .cooc,.    .,coo:.',
	];

	const MAC_LOGO_COLORS = [92, 92, 92, 93, 93, 93, 33, 33, 33, 91, 91, 91, 95, 95, 95, 94, 94];

	function writePrompt(t: import('@xterm/xterm').Terminal) {
		t.write(`\r\n${PROMPT}`);
	}

	function writeNeofetch(t: import('@xterm/xterm').Terminal) {
		const uptimeMs = Date.now() - sessionStart;
		const mins = Math.floor(uptimeMs / 60000);
		const secs = Math.floor((uptimeMs % 60000) / 1000);

		const cores = navigator.hardwareConcurrency ?? 8;
		const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 8;
		const resolution = `${window.innerWidth}x${window.innerHeight}`;

		const label = (text: string) => `\x1b[1;36m${text}\x1b[0m`;

		const info = [
			'\x1b[1;36mmohamed\x1b[0m@\x1b[1;36mportfolio\x1b[0m',
			'\x1b[90m------------------\x1b[0m',
			`${label('OS')}: macOS Sequoia 15.4`,
			`${label('Host')}: Mohamed's Portfolio.local`,
			`${label('Kernel')}: Darwin 24.4.0`,
			`${label('Uptime')}: ${mins}m ${secs}s`,
			`${label('Shell')}: zsh 5.9`,
			`${label('Resolution')}: ${resolution}`,
			`${label('DE')}: Aqua`,
			`${label('WM')}: Quartz Compositor`,
			`${label('Terminal')}: kitty`,
			`${label('CPU')}: Apple Silicon (${cores} threads)`,
			`${label('Memory')}: ~${mem} GB`,
		];

		const swatches = [40, 41, 42, 43, 44, 45, 46, 47]
			.map((bg) => `\x1b[${bg}m   \x1b[0m`)
			.join('');

		const lineCount = Math.max(MAC_LOGO.length, info.length);

		t.writeln('');
		for (let i = 0; i < lineCount; i++) {
			const art = (MAC_LOGO[i] ?? '').padEnd(32);
			const colored = `\x1b[${MAC_LOGO_COLORS[i] ?? 37}m${art}\x1b[0m`;
			t.writeln(`${colored}  ${info[i] ?? ''}`);
		}
		t.writeln('');
		t.writeln(`  ${swatches}`);
	}

	async function writeWhoami(t: import('@xterm/xterm').Terminal) {
		const label = (text: string) => `\x1b[1;36m${text}\x1b[0m`;

		t.writeln('');
		t.writeln('mohamed');
		t.write('\x1b[90mlooking up who YOU are...\x1b[0m');

		try {
			const res = await fetch('https://ipapi.co/json/');
			if (!res.ok) throw new Error('lookup failed');
			const data = await res.json();

			t.write('\r\x1b[2K');
			t.writeln(`${label('Your IP')}: ${data.ip ?? 'unknown'}`);
			t.writeln(
				`${label('Location')}: ${[data.city, data.region, data.country_name].filter(Boolean).join(', ') || 'unknown'}`,
			);
			t.writeln(`${label('ISP')}: ${data.org ?? 'unknown'}`);
		} catch {
			t.write('\r\x1b[2K');
			t.writeln('\x1b[90m(could not look you up — offline or blocked)\x1b[0m');
		}

		writePrompt(t);
	}

	const MATRIX_CHARS =
		'アイウエオカキクケコサシスセソタチツテト0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$%#@&';

	const RAINBOW_HUES = [31, 33, 32, 36, 34, 35];

	function startMatrix(t: import('@xterm/xterm').Terminal, rainbow: boolean) {
		matrixActive = true;
		t.write('\x1b[2J\x1b[?25l');

		const cols = t.cols;
		const rows = t.rows;
		const drops = new Array(cols).fill(0).map(() => Math.floor(Math.random() * rows));

		matrixInterval = setInterval(() => {
			for (let c = 0; c < cols; c++) {
				const row = drops[c];
				const headHue = rainbow ? RAINBOW_HUES[Math.floor(Math.random() * RAINBOW_HUES.length)] : 32;
				const headChar = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
				t.write(`\x1b[${row};${c + 1}H\x1b[1;${headHue}m${headChar}\x1b[0m`);

				const trailRow = row - 1;
				if (trailRow >= 1) {
					const trailHue = rainbow
						? RAINBOW_HUES[Math.floor(Math.random() * RAINBOW_HUES.length)]
						: 32;
					const trailChar = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
					t.write(`\x1b[${trailRow};${c + 1}H\x1b[2;${trailHue}m${trailChar}\x1b[0m`);
				}

				drops[c] = row + 1 >= rows ? 0 : row + 1;
			}
		}, 60);
	}

	function stopMatrix(t: import('@xterm/xterm').Terminal) {
		if (matrixInterval) clearInterval(matrixInterval);
		matrixInterval = undefined;
		matrixActive = false;
		t.write('\x1b[0m\x1b[?25h\x1b[2J\x1b[H');
		t.clear();
		writePrompt(t);
	}

	function runCommand(t: import('@xterm/xterm').Terminal, raw: string) {
		const cmd = raw.trim();

		if (cmd === '') {
			writePrompt(t);
			return;
		}

		if (cmd === 'clear') {
			t.write('\x1b[2J\x1b[H');
			t.clear();
			writePrompt(t);
			return;
		}

		if (cmd === 'resume') {
			t.writeln(`\r\n${commands.resume}`);
			window.open('/resume.pdf', '_blank');
			writePrompt(t);
			return;
		}

		if (cmd === 'neofetch') {
			writeNeofetch(t);
			writePrompt(t);
			return;
		}

		if (cmd === 'whoami') {
			void writeWhoami(t);
			return;
		}

		if (cmd === 'cmatrix' || cmd.startsWith('cmatrix ')) {
			const rainbow = cmd === 'cmatrix rainbow' || cmd === 'cmatrix -r';
			startMatrix(t, rainbow);
			return;
		}

		if (cmd === 'arrr') {
			preferences.pirate_cursor = !preferences.pirate_cursor;
			t.writeln('');
			t.writeln(preferences.pirate_cursor ? 'Arrr, the cursor be a skull now.' : 'Cursor restored, matey.');
			writePrompt(t);
			return;
		}

		const output = commands[cmd];
		t.writeln('');
		t.writeln(output ?? `command not found: ${cmd} (try "help")`);
		writePrompt(t);
	}

	onMount(async () => {
		const [{ Terminal }, { FitAddon }] = await Promise.all([
			import('@xterm/xterm'),
			import('@xterm/addon-fit'),
		]);
		await import('@xterm/xterm/css/xterm.css');

		term = new Terminal({
			fontFamily: 'ui-monospace, Menlo, monospace',
			fontSize: 13,
			theme: {
				background: '#0d0d0d',
				foreground: '#e5e5e5',
			},
			cursorBlink: true,
			convertEol: true,
		});

		const fitAddon = new FitAddon();
		term.loadAddon(fitAddon);
		term.open(termEl);
		fitAddon.fit();

		term.writeln('kitty terminal — simulated shell (type "help")');
		term.write(PROMPT);

		term.onData((data) => {
			if (!term) return;

			if (matrixActive) {
				stopMatrix(term);
				return;
			}

			if (data === '\r') {
				runCommand(term, inputBuffer);
				inputBuffer = '';
				return;
			}

			if (data === '') {
				if (inputBuffer.length > 0) {
					inputBuffer = inputBuffer.slice(0, -1);
					term.write('\b \b');
				}
				return;
			}

			// Ignore other control/escape sequences (arrow keys, etc.)
			if (data.charCodeAt(0) < 32) return;

			inputBuffer += data;
			term.write(data);
		});

		resizeObserver = new ResizeObserver(() => fitAddon.fit());
		resizeObserver.observe(termEl);
	});

	onDestroy(() => {
		if (matrixInterval) clearInterval(matrixInterval);
		term?.dispose();
		resizeObserver?.disconnect();
	});
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span>kitty</span>
	</header>

	<div class="term" bind:this={termEl}></div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 2.5rem 1fr;

		height: 100%;
		border-radius: inherit;
		overflow: hidden;

		background-color: #0d0d0d;
	}

	.titlebar {
		display: flex;
		align-items: center;
		justify-content: center;

		user-select: none;

		span {
			color: hsla(0, 0%, 100%, 0.7);
			font-family: ui-monospace, monospace;
			font-size: 0.8rem;
		}
	}

	.term {
		padding: 0.5rem;
		overflow: hidden;
	}
</style>
