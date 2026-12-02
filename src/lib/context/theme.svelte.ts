import { getContext, setContext } from 'svelte';

export type Theme = 'light' | 'dark';

const THEME_KEY = Symbol('theme');

export class ThemeState {
	current = $state<Theme>('light');
	mounted = $state(false);

	init() {
		if (typeof window === 'undefined') return;
		const stored = window.localStorage.getItem('theme');
		const initial: Theme = stored === 'dark' ? 'dark' : 'light';
		this.current = initial;
		document.documentElement.classList.toggle('dark', initial === 'dark');
		this.mounted = true;
	}

	set(next: Theme) {
		this.current = next;
		if (typeof window !== 'undefined') {
			window.localStorage.setItem('theme', next);
			document.documentElement.classList.toggle('dark', next === 'dark');
		}
	}

	toggle() {
		this.set(this.current === 'dark' ? 'light' : 'dark');
	}
}

export function createThemeContext(): ThemeState {
	const state = new ThemeState();
	return setContext(THEME_KEY, state);
}

export function useTheme(): ThemeState {
	return getContext<ThemeState>(THEME_KEY);
}
