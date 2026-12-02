// Header links shared by the Starlight header override, the phone menu and
// the custom 404 page. Must match website/src/lib/site.ts NAV_LINKS
// (studio/branding/DESIGN.md, Nav): Why GAIA, Features, Consulting, Docs,
// GitHub, then Get started.
export const WEB = 'https://gaiaharness.com';
export const GITHUB_URL = 'https://github.com/gaia-harness/gaia';
export const GET_STARTED_URL = `${WEB}/get-started/`;

export const NAV = [
	{ href: `${WEB}/why/`, label: 'Why GAIA' },
	{ href: `${WEB}/features/`, label: 'Features' },
	{ href: `${WEB}/consulting/`, label: 'Consulting' },
	{ href: '/', label: 'Docs', current: true },
	{ href: GITHUB_URL, label: 'GitHub', external: true },
];

// GitHub opens a new tab; Docs and the site pages open in the same tab.
export const linkTarget = (item) =>
	item.external ? { rel: 'noopener noreferrer', target: '_blank' } : {};
