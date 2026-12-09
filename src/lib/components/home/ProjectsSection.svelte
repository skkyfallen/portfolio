<script lang="ts">
	import { ArrowUpRight } from "lucide-svelte";
	import Reveal from "$lib/components/motion/Reveal.svelte";
	import { projects, type Project } from "$lib/data/projects";
</script>

{#snippet projectTitle(project: Project)}
	<span class="inline-flex items-center gap-3">
		{project.title}
		{#if project.href}
			<ArrowUpRight
				class="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-background"
				aria-hidden="true"
				strokeWidth={1.75}
			/>
		{/if}
	</span>
{/snippet}

<section
	id="projects"
	class="scroll-mt-8 border-t border-border px-6 py-24 md:px-12 lg:px-20"
>
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-16 lg:grid-cols-[360px_1fr]">
			<Reveal class="overflow-hidden">
				<p
					class="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground"
				>
					[Work]
				</p>
				<div class="mt-4 flex items-end justify-between gap-4">
					<h2 class="text-h1 font-bold tracking-tight text-foreground">
						Projects
					</h2>
					<span
						class="font-mono text-display font-bold leading-[0.8] text-muted-foreground"
						aria-hidden="true"
					>
						03
					</span>
				</div>
				<div class="mt-6 h-1 w-12 bg-accent" aria-hidden="true"></div>
			</Reveal>

			<div class="space-y-6">
				{#each projects as project (project.id)}
					<Reveal
						class="group border border-border bg-background p-6 transition-colors duration-200 ease-out hover:bg-foreground hover:text-background md:p-8"
					>
						<article>
							<div
								class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between"
							>
								<div class="max-w-2xl">
									<h3
										class="text-h2 font-semibold tracking-tight text-foreground group-hover:text-background"
									>
										{#if project.href}
											<a
												href={project.href}
												target="_blank"
												rel="noopener noreferrer"
												class="inline-flex min-h-11 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
											>
												{@render projectTitle(project)}
												<span class="sr-only"> (opens in a new tab)</span>
											</a>
										{:else}
											{@render projectTitle(project)}
										{/if}
									</h3>

									<p
										class="mt-4 text-body leading-relaxed text-foreground group-hover:text-background"
									>
										{project.description}
									</p>

									<div class="mt-6 flex flex-wrap gap-2">
										{#each project.tags as tag (tag)}
											<span
												class="inline-flex items-center border border-border px-2.5 py-1 font-mono text-micro uppercase tracking-wider text-muted-foreground transition-colors duration-200 group-hover:border-background group-hover:text-background"
											>
												{tag}
											</span>
										{/each}
									</div>
								</div>

								<div class="flex shrink-0 flex-col gap-2 md:text-right">
									<p
										class="font-mono text-micro uppercase tracking-widest text-muted-foreground group-hover:text-background"
									>
										{project.kind}
									</p>
									{#if project.period}
										<p
											class="font-mono text-micro uppercase tracking-wider text-muted-foreground group-hover:text-background"
										>
											{project.period}
										</p>
									{/if}
								</div>
							</div>
						</article>
					</Reveal>
				{/each}
			</div>
		</div>
	</div>
</section>
