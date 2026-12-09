<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		class?: string;
		/** Transition delay in milliseconds. */
		delay?: number;
		children: Snippet;
	}

	let { class: className = undefined, delay = 0, children }: Props = $props();

	/*
	 * Parity with the React sections (e.g. AboutSection revealVariants +
	 * MotionProvider):
	 *
	 *   hidden:  { opacity: 0, y: 24 }
	 *   visible: { opacity: 1, y: 0,
	 *              transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
	 *   viewport: { once: true, margin: "-100px" }
	 *
	 * MotionProvider set MotionConfig reducedMotion="user": for visitors
	 * who prefer reduced motion, transform/layout animation is disabled
	 * while opacity still crossfades. Replicated here by dropping the
	 * translateY (leaving opacity to animate) when the OS setting is on.
	 */
	const DURATION_MS = 600;
	const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

	let element = $state<HTMLDivElement | undefined>(undefined);
	let visible = $state(false);
	let reducedMotion = $state(false);

	$effect(() => {
		if (!element) return;

		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		reducedMotion = motionQuery.matches;
		const onMotionChange = (event: MediaQueryListEvent) => {
			reducedMotion = event.matches;
		};
		motionQuery.addEventListener("change", onMotionChange);

		// No IntersectionObserver (very old browser): show immediately
		// rather than leaving content stuck at opacity 0.
		if (typeof IntersectionObserver === "undefined") {
			visible = true;
			return () => motionQuery.removeEventListener("change", onMotionChange);
		}

		// viewport={{ once: true, margin: "-100px" }} — the -100px margin
		// shrinks the root on every side, hence the negative rootMargin.
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						visible = true;
						observer.disconnect();
						break;
					}
				}
			},
			{ threshold: 0, rootMargin: "-100px 0px -100px 0px" },
		);
		observer.observe(element);

		return () => {
			observer.disconnect();
			motionQuery.removeEventListener("change", onMotionChange);
		};
	});

	const transform = $derived(
		reducedMotion ? "none" : visible ? "translateY(0)" : "translateY(24px)",
	);
	const transition = $derived(
		`opacity ${DURATION_MS}ms ${EASE} ${delay}ms, ` +
			`transform ${DURATION_MS}ms ${EASE} ${delay}ms`,
	);
</script>

<div
	bind:this={element}
	class={className}
	style:opacity={visible ? 1 : 0}
	style:transform={transform}
	style:transition={transition}
>
	{@render children()}
</div>
