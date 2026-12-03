import Lenis from 'lenis';

export interface ScrollEngineHandle {
	scrollTo: (target: string | number | HTMLElement, options?: { immediate?: boolean; offset?: number }) => void;
	resize: () => void;
	destroy: () => void;
}

let activeLenis: Lenis | null = null;

/**
 * Smooth scroll engine matching ASTHA Studio's Lenis physics.
 * Respects `prefers-reduced-motion: reduce` and leaves nested `[data-lenis-prevent]` containers native.
 */
export function initScrollEngine(): ScrollEngineHandle {
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	let destroyed = false;
	let rafId = 0;

	const lenis = new Lenis({
		duration: prefersReduced ? 0.01 : 1.05,
		smoothWheel: !prefersReduced,
		touchMultiplier: 1.8,
		easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
		infinite: false
	});

	activeLenis = lenis;

	const raf = (time: number) => {
		if (destroyed) return;
		lenis.raf(time);
		rafId = requestAnimationFrame(raf);
	};
	rafId = requestAnimationFrame(raf);

	return {
		scrollTo(target, options) {
			if (destroyed) return;
			lenis.scrollTo(target, {
				duration: options?.immediate ? 0 : 1.0,
				immediate: options?.immediate ?? false,
				offset: options?.offset ?? 0
			});
		},
		resize() {
			if (!destroyed) lenis.resize();
		},
		destroy() {
			if (destroyed) return;
			destroyed = true;
			cancelAnimationFrame(rafId);
			if (activeLenis === lenis) activeLenis = null;
			lenis.destroy();
		}
	};
}

/** Smoothly scroll using the active Lenis instance, falling back to native scroll if unmounted. */
export function smoothScrollTo(
	target: number | HTMLElement,
	options?: { immediate?: boolean; offset?: number }
): void {
	if (activeLenis) {
		activeLenis.scrollTo(target, {
			duration: options?.immediate ? 0 : 0.9,
			immediate: options?.immediate ?? false,
			offset: options?.offset ?? 0
		});
		return;
	}
	const top =
		typeof target === 'number'
			? target
			: target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
	window.scrollTo({ top, behavior: options?.immediate ? 'auto' : 'smooth' });
}
