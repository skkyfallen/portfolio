<script lang="ts">
	import Reveal from "$lib/components/motion/Reveal.svelte";
</script>

<section
	id="home"
	class="relative flex min-h-dvh flex-col justify-center px-6 py-24 md:px-12 lg:px-20"
>
	<div class="relative mx-auto w-full max-w-6xl">
		<div class="grid gap-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
			<!-- Main copy -->
			<div class="relative">
				<!-- Cobalt structural rule. Classes go on Reveal itself: nesting
				     the absolute rule inside Reveal's wrapper div would size it
				     against that wrapper (height 0), not this relative parent.
				     Reveal accepts no aria-* props; the rule is an empty
				     decorative div, so nothing is announced either way. -->
				<Reveal
					class="absolute left-0 top-0 hidden h-full w-1 origin-top bg-accent md:block"
					delay={100}><div aria-hidden="true" class="h-full w-full"></div></Reveal
				>

				<div class="md:pl-8">
					<Reveal delay={180}>
						<p
							class="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground"
						>
							[Cybersecurity Graduate Student]
						</p>
					</Reveal>

					<Reveal delay={260}>
						<h1
							class="mt-6 break-words text-display font-bold leading-[0.85] tracking-tighter text-foreground"
						>
							Kenechukwu<br />
							Ekwonu
						</h1>
					</Reveal>

					<Reveal delay={340}>
						<p
							class="mt-8 max-w-2xl text-h2 font-medium tracking-tight text-foreground md:text-h1"
						>
							Security Operations, Cloud and Technical Support
						</p>
					</Reveal>

					<Reveal delay={420}>
						<p
							class="mt-6 max-w-2xl text-body leading-relaxed text-muted-foreground"
						>
							Security operations, SIEM, vulnerability assessment, and cloud
							fundamentals. CompTIA Security+ and eJPT v2 certified.
						</p>
					</Reveal>

					<Reveal class="mt-10 flex flex-wrap items-center gap-4" delay={500}>
						<a
							href="#about"
							class="inline-flex h-12 items-center gap-2 bg-primary px-6 text-small font-medium text-primary-foreground transition-colors duration-200 ease-out hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
						>
							Read profile
						</a>
						<a
							href="#projects"
							class="inline-flex h-12 items-center gap-2 border border-border bg-background px-6 text-small font-medium text-foreground transition-colors duration-200 ease-out hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
						>
							View work
						</a>
					</Reveal>
				</div>
			</div>

			<!-- Metadata column -->
			<Reveal
				class="flex flex-col gap-0 md:flex-row md:gap-12 lg:flex-col lg:gap-0"
				delay={580}
			>
				<div class="border-t border-border py-5 lg:py-6">
					<p
						class="font-mono text-micro uppercase tracking-[0.15em] text-muted-foreground"
					>
						Location
					</p>
					<p class="mt-1 text-small font-medium text-foreground">
						Superior Township, MI
					</p>
				</div>
				<div class="border-t border-border py-5 lg:py-6">
					<p
						class="font-mono text-micro uppercase tracking-[0.15em] text-muted-foreground"
					>
						Contact
					</p>
					<p class="mt-1 text-small font-medium text-foreground">
						kekwonu@emich.edu
					</p>
					<p class="mt-1 text-small font-medium text-foreground">
						(734) 465-6296
					</p>
				</div>
				<div class="border-t border-b border-border py-5 lg:py-6">
					<p
						class="font-mono text-micro uppercase tracking-[0.15em] text-muted-foreground"
					>
						Certifications
					</p>
					<p class="mt-1 text-small font-medium text-foreground">
						CompTIA Security+
					</p>
					<p class="mt-1 text-small font-medium text-foreground">eJPT v2</p>
				</div>
			</Reveal>
		</div>
	</div>
</section>
