<script lang="ts">
	import { Mail, MapPin, Phone } from "lucide-svelte";
	import {
		contactDetails,
		socialLinks,
		type ContactDetailId,
	} from "$lib/data/contact";
	import Reveal from "$lib/components/motion/Reveal.svelte";
	import ContactForm from "$lib/components/contact/ContactForm.svelte";
	import SocialIcons from "$lib/components/contact/SocialIcons.svelte";

	const detailIcons: Record<ContactDetailId, typeof Mail> = {
		email: Mail,
		phone: Phone,
		location: MapPin,
	};
</script>

<section
	id="contact"
	class="scroll-mt-8 border-t border-border px-6 py-24 md:px-12 lg:px-20"
>
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-16 lg:grid-cols-[360px_1fr]">
			<Reveal class="overflow-hidden">
				<p
					class="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground"
				>
					[Reach out]
				</p>
				<div class="mt-4 flex items-end justify-between gap-4">
					<h2 class="text-h1 font-bold tracking-tight text-foreground">
						Contact
					</h2>
					<span
						class="font-mono text-display font-bold leading-[0.8] text-muted-foreground"
						aria-hidden="true"
					>
						04
					</span>
				</div>
				<div class="mt-6 h-1 w-12 bg-accent" aria-hidden="true"></div>
			</Reveal>

			<div class="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
				<Reveal>
					<p class="max-w-md text-body leading-relaxed text-muted-foreground">
						Send a message with the form, or reach me directly through any of
						the details below.
					</p>

					<address class="not-italic mt-10">
						<ul class="space-y-0">
							{#each contactDetails as detail (detail.id)}
								{@const Icon = detailIcons[detail.id]}
								<li
									class="flex items-start gap-4 border-t border-border py-6 first:border-t-0 first:pt-0"
								>
									<Icon
										class="mt-1 h-5 w-5 shrink-0 text-muted-foreground"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
									<span class="flex min-w-0 flex-col">
										<span
											class="font-mono text-micro uppercase tracking-[0.15em] text-muted-foreground"
										>
											{detail.label}
										</span>
										{#if detail.href}
											<a
												href={detail.href}
												class="flex min-h-11 flex-col justify-center break-all text-h3 font-semibold text-foreground underline-offset-4 transition-colors duration-200 ease-out hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
											>
												{detail.value}
											</a>
										{:else}
											<span
												class="flex min-h-11 flex-col justify-center break-all text-h3 font-semibold text-foreground"
											>
												{detail.value}
											</span>
										{/if}
									</span>
								</li>
							{/each}
						</ul>
					</address>

					<div class="mt-10">
						<h3
							class="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground"
						>
							[Elsewhere]
						</h3>
						<ul class="mt-4 flex flex-wrap items-center gap-3">
							{#each socialLinks as social (social.id)}
								<li>
									<a
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${social.label} (opens in a new tab)`}
										title={social.handle}
										class="inline-flex h-12 w-12 items-center justify-center border border-border bg-background text-foreground transition-all duration-200 ease-out hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95"
									>
										<SocialIcons icon={social.id} class="h-5 w-5" />
									</a>
								</li>
							{/each}
						</ul>
					</div>
				</Reveal>

				<Reveal>
					<ContactForm />
				</Reveal>
			</div>
		</div>
	</div>
</section>
