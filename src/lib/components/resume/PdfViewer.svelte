<script lang="ts">
	let loaded = $state(false);
	let failed = $state(false);
</script>

<div class="relative h-full min-h-[60vh]">
	{#if failed}
		<div
			class="flex h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center text-small text-muted-foreground"
		>
			<p>Could not load the resume.</p>
			<a
				href="/resume.pdf"
				download="Kenechukwu-Ekwonu-Resume.pdf"
				class="inline-flex h-11 items-center rounded-md bg-primary px-4 text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
			>
				Download PDF
			</a>
		</div>
	{:else}
		<!-- Native PDF viewer replaces the previous canvas-based viewer. The width cap mirrors the
		     previous usePageWidth() (min(800, viewport - 64)): the modal body
		     already supplies the viewport-based limit via its padding, and
		     max-w-[800px] preserves the desktop cap. No window access here,
		     so this prerenders safely; it only mounts once the dialog opens. -->
		<iframe
			title="Kenechukwu Ekwonu resume"
			src="/resume.pdf"
			class="mx-auto block h-full min-h-[60vh] w-full max-w-[800px]"
			onload={() => (loaded = true)}
			onerror={() => (failed = true)}
		></iframe>
		{#if !loaded}
			<div
				class="absolute inset-0 flex items-center justify-center text-small text-muted-foreground"
			>
				Loading resume…
			</div>
		{/if}
	{/if}
</div>
