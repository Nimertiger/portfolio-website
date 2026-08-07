import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { EditorView } from '@codemirror/view';
import { tags as t } from '@lezer/highlight';

// Official Rosé Pine palette (rose-pine.dev), MIT licensed.
const palette = {
	base: '#191724',
	surface: '#1f1d2e',
	overlay: '#26233a',
	muted: '#6e6a86',
	subtle: '#908caa',
	text: '#e0def4',
	love: '#eb6f92',
	gold: '#f6c177',
	rose: '#ebbcba',
	pine: '#31748f',
	foam: '#9ccfd8',
	iris: '#c4a7e7',
	highlightLow: '#21202e',
	highlightMed: '#403d52',
	highlightHigh: '#524f67',
};

const rosePineHighlightStyle = HighlightStyle.define([
	{ tag: t.comment, color: palette.muted, fontStyle: 'italic' },
	{ tag: [t.string, t.special(t.string)], color: palette.gold },
	{ tag: [t.number, t.bool, t.null], color: palette.rose },
	{ tag: t.keyword, color: palette.pine },
	{ tag: [t.function(t.variableName), t.function(t.propertyName)], color: palette.foam },
	{ tag: t.variableName, color: palette.text },
	{ tag: t.propertyName, color: palette.iris },
	{ tag: [t.typeName, t.className], color: palette.foam },
	{ tag: t.operator, color: palette.subtle },
	{ tag: t.punctuation, color: palette.subtle },
	{ tag: t.bracket, color: palette.subtle },
	{ tag: t.atom, color: palette.rose },
	{ tag: t.invalid, color: palette.love, textDecoration: 'underline' },
]);

export const rosePineTheme = [
	EditorView.theme(
		{
			'&': { backgroundColor: palette.base, color: palette.text },
			'.cm-content': { caretColor: palette.rose },
			'.cm-cursor, .cm-dropCursor': { borderLeftColor: palette.rose },
			'&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
				backgroundColor: palette.highlightMed,
			},
			'.cm-activeLine': { backgroundColor: palette.surface },
			'.cm-activeLineGutter': { backgroundColor: palette.surface },
			'.cm-gutters': {
				backgroundColor: palette.base,
				color: palette.muted,
				border: 'none',
			},
			'.cm-matchingBracket, .cm-nonmatchingBracket': {
				backgroundColor: palette.highlightHigh,
				color: palette.text,
			},
		},
		{ dark: true },
	),
	syntaxHighlighting(rosePineHighlightStyle),
];
