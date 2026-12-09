<script lang="ts">
	import { z } from "zod";
	import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-svelte";
	import { cn } from "$lib/utils";
	import { submitContactForm } from "$lib/contactSubmit";

	const contactSchema = z.object({
		name: z.string().trim().min(1, "Please enter your name."),
		email: z
			.string()
			.trim()
			.min(1, "Please enter your email address.")
			// Top-level `z.email()` (Zod v4) after the required check, so an empty
			// field reports "required" rather than "invalid".
			.pipe(z.email("Please enter a valid email address.")),
		message: z.string().trim().min(1, "Please enter a message."),
	});

	type ContactFormValues = z.infer<typeof contactSchema>;

	type SubmitState =
		| { status: "idle" }
		| { status: "success"; delivered: boolean }
		| { status: "error"; message: string };

	let submitState: SubmitState = $state({ status: "idle" });

	// Honeypot is intentionally OUTSIDE the zod schema so it can never fail
	// validation and block a real submission. Read on submit. Its payload
	// semantics (`honeypot` -> Web3Forms `botcheck`) live in contactSubmit.ts.
	let honeypot = $state("");

	let name = $state("");
	let email = $state("");
	let message = $state("");

	type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;
	let errors: FieldErrors = $state({});
	let isSubmitting = $state(false);
	// react-hook-form defaults: validate on submit, then revalidate on change
	// after the first submit attempt.
	let hasSubmitted = $state(false);

	const busy = $derived(isSubmitting);

	const inputClasses =
		"h-12 w-full border border-border bg-background px-4 text-body text-foreground transition-colors duration-200 ease-out placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

	const textareaClasses =
		"min-h-36 w-full resize-y border border-border bg-background px-4 py-3 text-body leading-relaxed text-foreground transition-colors duration-200 ease-out placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

	function validate(values: ContactFormValues) {
		const result = contactSchema.safeParse(values);
		if (result.success) {
			return { data: result.data, fieldErrors: {} as FieldErrors };
		}
		const flattened = z.flattenError(result.error);
		return {
			data: null,
			fieldErrors: {
				name: flattened.fieldErrors.name?.[0],
				email: flattened.fieldErrors.email?.[0],
				message: flattened.fieldErrors.message?.[0],
			} as FieldErrors,
		};
	}

	function revalidate() {
		if (!hasSubmitted) return;
		errors = validate({ name, email, message }).fieldErrors;
	}

	async function onSubmit() {
		submitState = { status: "idle" };
		hasSubmitted = true;

		const { data, fieldErrors } = validate({ name, email, message });
		errors = fieldErrors;
		if (!data) return;

		isSubmitting = true;
		try {
			const result = await submitContactForm({
				...data,
				honeypot,
			});

			if (result.ok) {
				name = "";
				email = "";
				message = "";
				honeypot = "";
				errors = {};
				hasSubmitted = false;
				submitState = { status: "success", delivered: result.delivered };
			} else {
				submitState = { status: "error", message: result.message };
			}
		} finally {
			isSubmitting = false;
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		void onSubmit();
	}
</script>

<section aria-labelledby="contact-form-heading">
	<h3
		id="contact-form-heading"
		class="text-h3 font-semibold tracking-tight text-foreground"
	>
		Send a message
	</h3>
	<p class="mt-3 max-w-md text-small leading-relaxed text-muted-foreground">
		All fields are required.
	</p>

	<form noValidate onsubmit={handleSubmit} class="relative mt-8 space-y-6">
		<!-- Honeypot: hidden from humans and assistive tech, ignored off-screen. -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden opacity-0"
		>
			<label for="contact-company">Company</label>
			<input
				id="contact-company"
				name="company"
				type="text"
				tabindex="-1"
				autocomplete="off"
				bind:value={honeypot}
			/>
		</div>

		<div>
			<label
				for="contact-name"
				class="text-small font-medium text-foreground"
			>
				Name
			</label>
			<input
				id="contact-name"
				name="name"
				type="text"
				autocomplete="name"
				aria-invalid={errors.name ? true : undefined}
				aria-describedby={errors.name ? "contact-name-error" : undefined}
				class={cn(inputClasses, "mt-2", errors.name && "border-foreground")}
				bind:value={name}
				oninput={revalidate}
			/>
			{#if errors.name}
				<p
					id="contact-name-error"
					role="alert"
					class="mt-2 flex items-center gap-1.5 text-small text-foreground"
				>
					<AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
					{errors.name}
				</p>
			{/if}
		</div>

		<div>
			<label
				for="contact-email"
				class="text-small font-medium text-foreground"
			>
				Email
			</label>
			<input
				id="contact-email"
				name="email"
				type="email"
				autocomplete="email"
				aria-invalid={errors.email ? true : undefined}
				aria-describedby={errors.email ? "contact-email-error" : undefined}
				class={cn(inputClasses, "mt-2", errors.email && "border-foreground")}
				bind:value={email}
				oninput={revalidate}
			/>
			{#if errors.email}
				<p
					id="contact-email-error"
					role="alert"
					class="mt-2 flex items-center gap-1.5 text-small text-foreground"
				>
					<AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
					{errors.email}
				</p>
			{/if}
		</div>

		<div>
			<label
				for="contact-message"
				class="text-small font-medium text-foreground"
			>
				Message
			</label>
			<textarea
				id="contact-message"
				name="message"
				rows={6}
				aria-invalid={errors.message ? true : undefined}
				aria-describedby={errors.message ? "contact-message-error" : undefined}
				class={cn(
					textareaClasses,
					"mt-2",
					errors.message && "border-foreground",
				)}
				bind:value={message}
				oninput={revalidate}
			></textarea>
			{#if errors.message}
				<p
					id="contact-message-error"
					role="alert"
					class="mt-2 flex items-center gap-1.5 text-small text-foreground"
				>
					<AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
					{errors.message}
				</p>
			{/if}
		</div>

		{#if submitState.status === "success"}
			<div
				role="status"
				aria-live="polite"
				class="flex items-start gap-3 border border-border bg-background p-4"
			>
				<CheckCircle2
					class="mt-0.5 h-5 w-5 shrink-0 text-foreground"
					aria-hidden="true"
				/>
				<div>
					<p class="text-small font-medium text-foreground">
						{submitState.delivered ? "Message sent" : "Form not connected"}
					</p>
					<p class="mt-1 text-small leading-relaxed text-muted-foreground">
						{submitState.delivered
							? "Thanks — your message is on its way. I will get back to you soon."
							: "This is a placeholder — no message was sent. Configure a provider in src/lib/contactSubmit.ts to enable delivery."}
					</p>
				</div>
			</div>
		{/if}

		{#if submitState.status === "error"}
			<div
				role="alert"
				class="flex items-start gap-3 border border-border bg-background p-4"
			>
				<AlertCircle
					class="mt-0.5 h-5 w-5 shrink-0 text-foreground"
					aria-hidden="true"
				/>
				<div>
					<p class="text-small font-medium text-foreground">Message not sent</p>
					<p class="mt-1 text-small leading-relaxed text-muted-foreground">
						{submitState.message}
					</p>
				</div>
			</div>
		{/if}

		<button
			type="submit"
			disabled={busy}
			class="inline-flex h-12 items-center gap-2 bg-primary px-6 text-small font-semibold text-primary-foreground transition-all duration-200 ease-out hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100"
		>
			{#if busy}
				<Loader2 class="h-4 w-4 animate-spin" aria-hidden="true" />
				Sending…
			{:else}
				<Send class="h-4 w-4" aria-hidden="true" />
				Send message
			{/if}
		</button>
	</form>
</section>
