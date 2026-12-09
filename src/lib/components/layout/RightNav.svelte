<script lang="ts">
	import {
		CircuitBoard,
		Fingerprint,
		Home,
		Mail,
		ScanLine,
	} from "lucide-svelte";
	import { cn } from "../../utils";
	import ThemeToggle from "./ThemeToggle.svelte";

	const navItems = [
		{ id: "home", label: "Home", icon: Home },
		{ id: "about", label: "About", icon: Fingerprint },
		{ id: "resume", label: "Resume", icon: ScanLine },
		{ id: "projects", label: "Projects", icon: CircuitBoard },
		{ id: "contact", label: "Contact", icon: Mail },
	] as const;

	const ITEM_HEIGHT = 48;
	const EXPAND_DELAY = 200;
	const COLLAPSE_DELAY = 150;

	let expanded = $state(false);
	let activeId = $state<string>("home");
	let wrapperRef = $state<HTMLDivElement | undefined>(undefined);
	let prefersReducedMotion = $state(false);
	let hoverTimer: ReturnType<typeof setTimeout> | null = null;

	const activeIndex = $derived(
		navItems.findIndex((item) => item.id === activeId),
	);

	const clearHoverTimer = () => {
		if (hoverTimer) {
			clearTimeout(hoverTimer);
			hoverTimer = null;
		}
	};

	const expand = () => {
		expanded = true;
	};
	const collapse = () => {
		expanded = false;
	};

	const handleMouseEnter = () => {
		clearHoverTimer();
		hoverTimer = setTimeout(
			expand,
			prefersReducedMotion ? 0 : EXPAND_DELAY,
		);
	};

	const handleMouseLeave = () => {
		clearHoverTimer();
		hoverTimer = setTimeout(
			collapse,
			prefersReducedMotion ? 0 : COLLAPSE_DELAY,
		);
	};

	const handleFocusCapture = () => expand();

	const handleBlurCapture = (event: FocusEvent) => {
		if (
			!wrapperRef?.contains((event.relatedTarget as Node | null) ?? null)
		) {
			collapse();
		}
	};

	// `useReducedMotion()` in React, kept reactive for OS changes.
	$effect(() => {
		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		prefersReducedMotion = motionQuery.matches;
		const onChange = (event: MediaQueryListEvent) => {
			prefersReducedMotion = event.matches;
		};
		motionQuery.addEventListener("change", onChange);
		return () => motionQuery.removeEventListener("change", onChange);
	});

	// Clear a pending hover timer on unmount (React parity).
	$effect(() => {
		return () => clearHoverTimer();
	});

	/*
	 * Active-section highlighting. The section occupying the viewport
	 * midpoint is active — the React version computed this from a
	 * scroll/resize listener, here an IntersectionObserver with a -50%
	 * vertical rootMargin (i.e. the midpoint line) does the same job.
	 * The React rAF scroll pass is retained for the two edge cases an
	 * observer alone misses: forcing the last section at the very bottom
	 * of the page, and re-deriving the midpoint section when scrolling
	 * back up out of that bottom state (no new intersection fires then).
	 */
	$effect(() => {
		const sections = navItems
			.map((item) => document.getElementById(item.id))
			.filter((element): element is HTMLElement => element !== null);

		if (sections.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeId = entry.target.id;
					}
				}
			},
			{ threshold: 0, rootMargin: "-50% 0px -50% 0px" },
		);
		for (const section of sections) observer.observe(section);

		let frame = 0;

		const update = () => {
			frame = 0;
			const midpoint = window.innerHeight / 2;
			let current = sections[0].id;

			for (const section of sections) {
				if (section.getBoundingClientRect().top <= midpoint) {
					current = section.id;
				}
			}

			const atBottom =
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 2;
			if (atBottom) current = sections[sections.length - 1].id;

			if (activeId !== current) activeId = current;
		};

		const onScroll = () => {
			if (!frame) frame = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (frame) window.cancelAnimationFrame(frame);
		};
	});
</script>

<!-- Desktop: hard rectangular rail -->
<div
	bind:this={wrapperRef}
	onmouseenter={handleMouseEnter}
	onmouseleave={handleMouseLeave}
	onfocusin={handleFocusCapture}
	onfocusout={handleBlurCapture}
	class="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 flex-row-reverse items-center md:flex"
>
	<nav
		aria-label="Sections"
		data-expanded={expanded}
		class={cn(
			"relative flex h-fit flex-col overflow-hidden border-y border-l border-border bg-background",
			"transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
			expanded ? "w-40" : "w-14",
		)}
	>
		<ul class="relative flex flex-1 flex-col">
			<!-- Active block -->
			<div
				class="absolute left-0 top-0 h-12 w-full bg-accent text-accent-foreground"
				aria-hidden="true"
				style:transform={`translateY(${activeIndex >= 0 ? activeIndex * ITEM_HEIGHT : 0}px)`}
				style:transition={`transform ${prefersReducedMotion ? 0 : 250}ms cubic-bezier(0.16, 1, 0.3, 1)`}
			></div>

			{#each navItems as item (item.id)}
				{@const Icon = item.icon}
				{@const isActive = activeId === item.id}
				<li>
					<a
						href={`#${item.id}`}
						aria-label={item.label}
						aria-current={isActive ? "location" : undefined}
						class={cn(
							"group relative flex h-12 w-full items-center gap-3 px-4 text-muted-foreground transition-colors duration-200 ease-out",
							"hover:bg-foreground hover:text-background",
							"focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
							isActive && "text-accent-foreground",
						)}
					>
						<Icon class="h-5 w-5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
						<span
							class={cn(
								"overflow-hidden text-ellipsis whitespace-nowrap font-mono text-micro uppercase tracking-widest transition-opacity duration-200",
								expanded ? "w-auto opacity-100" : "w-0 opacity-0",
							)}
						>
							{item.label}
						</span>
					</a>
				</li>
			{/each}
		</ul>

		<div class="border-t border-border">
			<div class="flex justify-center">
				<ThemeToggle />
			</div>
		</div>
	</nav>

	<!-- Hover invitation -->
	<div
		class="pointer-events-auto flex h-28 w-8 cursor-default flex-col items-end justify-center"
		aria-hidden="true"
	>
		<div
			class="nav-pointer flex h-full w-5 items-center justify-center border border-r-0 border-border bg-background px-1"
		>
			<span
				class="whitespace-nowrap font-mono text-micro uppercase tracking-[0.12em] text-muted-foreground"
				style="transform: rotate(-90deg);"
			>
				Menu
			</span>
		</div>
	</div>
</div>

<!-- Mobile: bottom tab bar -->
<nav
	aria-label="Sections"
	class="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background md:hidden"
>
	<ul class="flex items-center justify-around">
		{#each navItems as item (item.id)}
			{@const Icon = item.icon}
			{@const isActive = activeId === item.id}
			<li class="flex-1">
				<a
					href={`#${item.id}`}
					aria-label={item.label}
					aria-current={isActive ? "location" : undefined}
					class={cn(
						"relative flex h-14 flex-col items-center justify-center gap-1 px-1 text-muted-foreground transition-colors duration-200 ease-out",
						"hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
						isActive && "bg-accent text-accent-foreground",
					)}
				>
					<Icon class="h-5 w-5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
					<span
						class="max-w-full truncate font-mono text-micro uppercase tracking-wider leading-none"
					>
						{item.label}
					</span>
				</a>
			</li>
		{/each}
		<li class="flex shrink-0 items-center justify-center">
			<ThemeToggle />
		</li>
	</ul>
</nav>
