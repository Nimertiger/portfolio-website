<script lang="ts">
	import Plus from '~icons/ic/outline-plus';
	import Equal from '~icons/ic/round-equals';
	import Minus from '~icons/ic/round-minus';
	import PlusMinus from '~icons/majesticons/plus-minus-2';
	import Division from '~icons/ph/divide-bold';
	import Multiply from '~icons/uil/multiply';

	let display = $state('0');
	let first_operand: number | null = $state(null);
	let operator: string | null = $state(null);
	let waiting_for_second_operand = $state(false);

	function format_result(value: number) {
		if (!Number.isFinite(value)) return 'Error';
		return parseFloat(value.toPrecision(12)).toString();
	}

	function calculate(first: number, second: number, op: string) {
		switch (op) {
			case '+':
				return first + second;
			case '-':
				return first - second;
			case '*':
				return first * second;
			case '/':
				return second === 0 ? NaN : first / second;
			default:
				return second;
		}
	}

	function input_digit(digit: string) {
		if (waiting_for_second_operand) {
			display = digit;
			waiting_for_second_operand = false;
		} else {
			display = display === '0' ? digit : display + digit;
		}
	}

	function input_decimal() {
		if (waiting_for_second_operand) {
			display = '0.';
			waiting_for_second_operand = false;
			return;
		}
		if (!display.includes('.')) display += '.';
	}

	function clear_all() {
		display = '0';
		first_operand = null;
		operator = null;
		waiting_for_second_operand = false;
	}

	function toggle_sign() {
		display = String(parseFloat(display) * -1);
	}

	function input_percent() {
		display = format_result(parseFloat(display) / 100);
	}

	function handle_operator(next_operator: string) {
		const input_value = parseFloat(display);

		if (operator && waiting_for_second_operand) {
			operator = next_operator;
			return;
		}

		if (first_operand === null) {
			first_operand = input_value;
		} else if (operator) {
			first_operand = calculate(first_operand, input_value, operator);
			display = format_result(first_operand);
		}

		waiting_for_second_operand = true;
		operator = next_operator;
	}

	function handle_equals() {
		if (operator === null || first_operand === null) return;
		const input_value = parseFloat(display);
		display = format_result(calculate(first_operand, input_value, operator));
		first_operand = null;
		operator = null;
		waiting_for_second_operand = true;
	}
</script>

<section class="container">
	<header class="app-window-drag-handle"></header>

	<section class="show-area">{display}</section>

	<section class="buttons-container">
		<button class="top-row-button" onclick={clear_all}> AC </button>
		<button class="top-row-button" onclick={toggle_sign}>
			<PlusMinus />
		</button>
		<button class="top-row-button" onclick={input_percent}> % </button>
		<button class="operation-button" onclick={() => handle_operator('/')}>
			<Division />
		</button>
		<button class="number-button" onclick={() => input_digit('7')}> 7 </button>
		<button class="number-button" onclick={() => input_digit('8')}> 8 </button>
		<button class="number-button" onclick={() => input_digit('9')}> 9 </button>
		<button class="operation-button" onclick={() => handle_operator('*')}>
			<Multiply />
		</button>
		<button class="number-button" onclick={() => input_digit('4')}> 4 </button>
		<button class="number-button" onclick={() => input_digit('5')}> 5 </button>
		<button class="number-button" onclick={() => input_digit('6')}> 6 </button>
		<button class="operation-button" onclick={() => handle_operator('-')}>
			<Minus />
		</button>
		<button class="number-button" onclick={() => input_digit('1')}> 1 </button>
		<button class="number-button" onclick={() => input_digit('2')}> 2 </button>
		<button class="number-button" onclick={() => input_digit('3')}> 3 </button>
		<button class="operation-button" onclick={() => handle_operator('+')}> <Plus /> </button>
		<button
			class="number-button curved-bottom-left-button"
			style:grid-column="1 / span 2"
			onclick={() => input_digit('0')}
		>
			0
		</button>
		<button class="number-button" onclick={input_decimal}> . </button>
		<button class="operation-button curved-bottom-right-button" onclick={handle_equals}>
			<Equal />
		</button>
	</section>
</section>

<style>
	header {
		padding: 1rem;
	}

	.container {
		height: 100%;
		width: 100%;

		background-color: hsla(240, 5%, 12%, 0.7);
		backdrop-filter: blur(15px);

		border-radius: inherit;

		display: grid;
		grid-template-rows: auto auto 1fr;

		font-family: var(--system-font-family) !important;
	}

	.buttons-container {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-template-rows: repeat(5, 1fr);
		gap: 1px;

		margin: 1.5px;

		& > button {
			font-size: 1.414rem;
			font-weight: 400 !important;
			color: white;
			fill: white;
		}

		:global(svg) {
			font-size: 1.2rem;
		}
	}

	.top-row-button {
		background-color: hsla(240, 5%, 12%, 0.2);
	}

	.number-button {
		background-color: hsla(240, 5%, 80%, 0.25);
	}

	.operation-button {
		background-color: hsl(37deg 98% 51%);
	}

	.curved-bottom-left-button {
		border-radius: 0 0 0 0.7rem;
	}

	.curved-bottom-right-button {
		border-radius: 0 0 0.7rem 0;
	}

	.show-area {
		font-size: 3rem;
		color: white;
		text-align: end;
		font-weight: 200;

		overflow: auto;

		padding: 0.5rem 1rem;
	}

	:global(.tl-container.calculator) {
		top: 0.7rem;
		left: 0.7rem;
	}
</style>
