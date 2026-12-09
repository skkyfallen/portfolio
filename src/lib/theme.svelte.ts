/**
 * Theme state — Svelte 5 runes replacement for the parts of `next-themes`
 * the React app used (app/layout.tsx):
 *
 *   attribute="class"         -> the resolved theme is the `dark` class on
 *                                <html> (documentElement)
 *   defaultTheme="dark"       -> with no stored preference, resolve dark
 *   enableSystem              -> only a stored "system" value follows
 *                                `prefers-color-scheme` (and live OS changes)
 *   disableTransitionOnChange -> suppress CSS transitions for one frame
 *                                while the class flips
 *   storage key               -> localStorage["theme"]
 *
 * The pre-paint script in app.html (Lane 1) runs before first paint and
 * sets the theme class from (stored preference, else "dark"; a stored
 * "system" resolves via `prefers-color-scheme`). This
 * module therefore treats the class already on documentElement as the
 * source of truth on init, so the reactive state can never disagree with
 * what was painted.
 *
 * SSR/prerender safety: no browser global is touched during module
 * evaluation. Every function guards on `document`/`window` existing, and
 * the initial state is the `dark` default again — prerendered markup is
 * identical to the pre-mount client render (ThemeToggle's `mounted`
 * guard handles the rest).
 */

export type Theme = "light" | "dark";

/** localStorage key, identical to the next-themes default the React app used. */
export const THEME_STORAGE_KEY = "theme";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

/**
 * Shared reactive state. Recommended Svelte 5 pattern for module state:
 * mutate a property of an exported $state object rather than reassigning
 * an exported `let`.
 */
export const themeState = $state<{ current: Theme }>({
	current: "dark",
});

/** Alias so consumers can use whichever name reads better at the call site. */
export const theme = themeState;

let initialized = false;
/** Explicit stored preference, or "system" while following the OS. */
let preference: Theme | "system" = "system";

function isBrowser(): boolean {
	return typeof document !== "undefined" && typeof window !== "undefined";
}

function storedPreference(): Theme | "system" | null {
	if (!isBrowser()) return null;
	try {
		const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
		if (raw === "light" || raw === "dark") return raw;
		if (raw === "system") return "system";
		return null;
	} catch {
		// Storage can throw (privacy mode, disabled cookies) — treat as unset.
		return null;
	}
}

function systemTheme(): Theme {
	if (!isBrowser() || typeof window.matchMedia !== "function") {
		return "dark";
	}
	return window.matchMedia(DARK_MEDIA_QUERY).matches ? "dark" : "light";
}

/**
 * Resolve from the class the app.html pre-paint script already applied.
 * Returns null when neither `dark` nor `light` is present on <html>.
 */
function themeFromDocumentClass(): Theme | null {
	if (!isBrowser()) return null;
	const root = document.documentElement;
	if (root.classList.contains("dark")) return "dark";
	if (root.classList.contains("light")) return "light";
	return null;
}

function resolveInitialTheme(): Theme {
	const painted = themeFromDocumentClass();
	if (painted) return painted;

	// No class was set (mirror the app.html script): a stored explicit
	// choice wins, a stored "system" follows the OS, and no stored value
	// at all resolves to the "dark" defaultTheme.
	const stored = storedPreference();
	if (stored === "light" || stored === "dark") return stored;
	if (stored === "system") return systemTheme();
	return "dark";
}

/** next-themes' disableTransitionOnChange: one frame of `transition: none`. */
function disableTransitionsTemporarily(): void {
	if (!isBrowser()) return;
	const style = document.createElement("style");
	style.textContent =
		"*,*::before,*::after{-webkit-transition:none!important;transition:none!important}";
	document.head.appendChild(style);
	const remove = () => style.remove();
	if (typeof window.requestAnimationFrame === "function") {
		window.requestAnimationFrame(() =>
			window.requestAnimationFrame(remove),
		);
	} else {
		window.setTimeout(remove, 0);
	}
}

function applyTheme(next: Theme, disableTransitions: boolean): void {
	themeState.current = next;
	if (!isBrowser()) return;
	if (disableTransitions) disableTransitionsTemporarily();
	const root = document.documentElement;
	// Mirror the app.html pre-paint script / next-themes: the resolved
	// theme is an explicit class ("dark" or "light"), never absent.
	root.classList.toggle("dark", next === "dark");
	root.classList.toggle("light", next === "light");
	// Match the app.html pre-paint script.
	root.style.colorScheme = next;
}

function persistTheme(next: Theme): void {
	if (!isBrowser()) return;
	try {
		window.localStorage.setItem(THEME_STORAGE_KEY, next);
	} catch {
		// Non-fatal: the class (and therefore the paint) still updates.
	}
}

function onSystemThemeChange(event: MediaQueryListEvent): void {
	if (preference !== "system") return;
	applyTheme(event.matches ? "dark" : "light", false);
}

/**
 * Sync reactive state with whatever app.html already painted, and start
 * following OS changes while the preference is still "system".
 * Idempotent — ThemeToggle is mounted twice (desktop rail + mobile bar).
 * No-op on the server / during prerender.
 */
export function initTheme(): Theme {
	if (!isBrowser()) return themeState.current;
	if (initialized) return themeState.current;
	initialized = true;

	// Unset storage means the resolved "dark" default, not "system" —
	// only an explicit stored "system" follows live OS changes.
	preference = storedPreference() ?? "dark";
	themeState.current = resolveInitialTheme();

	if (typeof window.matchMedia === "function") {
		window
			.matchMedia(DARK_MEDIA_QUERY)
			.addEventListener("change", onSystemThemeChange);
	}

	return themeState.current;
}

/** Set an explicit theme, persist it, and update the <html> class. */
export function setTheme(next: Theme): void {
	preference = next;
	persistTheme(next);
	applyTheme(next, true);
}

/** Flip dark <-> light (next-themes `setTheme(resolved === "dark" ? ...)`). */
export function toggleTheme(): void {
	setTheme(themeState.current === "dark" ? "light" : "dark");
}

/** Short alias for toggleTheme. */
export const toggle = toggleTheme;

/** Current resolved theme ("light" | "dark"). */
export function getTheme(): Theme {
	return themeState.current;
}
