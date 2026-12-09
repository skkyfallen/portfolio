<script lang="ts">
	import { Moon, Sun } from "lucide-svelte";
	import { initTheme, themeState, toggleTheme } from "../../theme.svelte";

	// Parity with the React version: nothing theme-dependent renders until
	// after mount, so prerendered markup never disagrees with the client.
	let mounted = $state(false);

	$effect(() => {
		initTheme();
		mounted = true;
	});

	const isDark = $derived(themeState.current === "dark");
</script>

<button
	type="button"
	onclick={toggleTheme}
	aria-label={mounted
		? isDark
			? "Switch to light mode"
			: "Switch to dark mode"
		: "Toggle theme"}
	class="inline-flex h-12 w-12 items-center justify-center text-foreground transition-colors duration-200 ease-out hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
>
	<span class="relative h-5 w-5">
		<Sun
			class={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out ${
				mounted && isDark
					? "rotate-90 scale-0 opacity-0"
					: "rotate-0 scale-100 opacity-100"
			}`}
			aria-hidden="true"
		/>
		<Moon
			class={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out ${
				mounted && isDark
					? "rotate-0 scale-100 opacity-100"
					: "-rotate-90 scale-0 opacity-0"
			}`}
			aria-hidden="true"
		/>
	</span>
</button>
