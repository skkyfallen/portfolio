<script lang="ts">
	import { ScanLine, Download } from "lucide-svelte";
	import Reveal from "$lib/components/motion/Reveal.svelte";
	import ResumeModal from "$lib/components/resume/ResumeModal.svelte";

	let open = $state(false);
</script>

<section
	id="resume"
	class="scroll-mt-8 border-t border-border px-6 py-24 md:px-12 lg:px-20"
>
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-16 lg:grid-cols-[360px_1fr]">
			<Reveal class="overflow-hidden">
				<p
					class="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground"
				>
					[Experience]
				</p>
				<div class="mt-4 flex items-end justify-between gap-4">
					<h2 class="text-h1 font-bold tracking-tight text-foreground">
						Resume
					</h2>
					<span
						class="font-mono text-display font-bold leading-[0.8] text-muted-foreground"
						aria-hidden="true"
					>
						02
					</span>
				</div>
				<div class="mt-6 h-1 w-12 bg-accent" aria-hidden="true"></div>
			</Reveal>

			<Reveal
				class="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
			>
				<div class="max-w-2xl">
					<p class="text-body leading-relaxed text-foreground">
						View or download the full resume as a PDF. It covers
						education, certifications, skills, and hands-on project
						experience in security operations and cloud support.
					</p>
					<div class="mt-8 flex flex-wrap items-center gap-4">
						<button
							type="button"
							onclick={() => (open = true)}
							class="inline-flex h-14 items-center gap-2 bg-accent px-8 text-small font-semibold text-accent-foreground transition-colors duration-200 ease-out hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
						>
							<ScanLine
								class="h-4 w-4"
								aria-hidden="true"
								strokeWidth={1.75}
							/>
							Open resume
						</button>
						<a
							href="/resume.pdf"
							download="Kenechukwu-Ekwonu-Resume.pdf"
							class="inline-flex h-14 items-center gap-2 border border-border bg-background px-8 text-small font-semibold text-foreground transition-colors duration-200 ease-out hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
						>
							<Download
								class="h-4 w-4"
								aria-hidden="true"
								strokeWidth={1.75}
							/>
							Download PDF
						</a>
					</div>
				</div>

				<div class="hidden lg:block">
					<div
						class="flex h-36 w-28 flex-col items-center justify-center border border-border bg-background text-muted-foreground"
					>
						<ScanLine
							class="h-10 w-10"
							aria-hidden="true"
							strokeWidth={1.5}
						/>
						<span
							class="mt-3 font-mono text-micro uppercase tracking-widest"
						>
							PDF
						</span>
					</div>
				</div>
			</Reveal>
		</div>
	</div>
</section>

<ResumeModal bind:open />
