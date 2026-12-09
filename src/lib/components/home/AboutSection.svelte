<script lang="ts">
	import { GraduationCap, Award, Shield } from "lucide-svelte";
	import Reveal from "$lib/components/motion/Reveal.svelte";

	const skillCategories = [
		{
			title: "Cybersecurity and Security Operations",
			items: [
				"Security operations",
				"SIEM concepts",
				"Active Directory management",
				"Linux security",
				"Vulnerability assessment",
				"Incident response readiness",
			],
		},
		{
			title: "Networking",
			items: [
				"TCP/IP",
				"DNS",
				"DHCP",
				"HTTP/HTTPS",
				"SSH",
				"FTP",
				"VPN",
				"SMB",
			],
		},
		{
			title: "Security Tools and Labs",
			items: ["Nmap", "Hack The Box", "picoCTF"],
		},
		{
			title: "Programming and Web",
			items: ["Python scripting", "JavaScript", "React", "Next.js", "Supabase", "Firebase"],
		},
		{
			title: "Cloud, DevOps, and Systems",
			items: [
				"AWS",
				"GitHub",
				"CI/CD",
				"Linux",
				"Windows Server",
				"Network troubleshooting",
				"Diagnostic remediation",
				"AI and agentic automation",
			],
		},
	] as const;

	type EducationEntry = {
		degree: string;
		school: string;
		location: string;
		date: string;
		note?: string;
	};

	const education: EducationEntry[] = [
		{
			degree: "M.S. Cybersecurity, Information Assurance",
			school: "Eastern Michigan University",
			location: "Ypsilanti, MI",
			date: "Expected December 2027",
			note: "Offensive Security, Defensive Security, Cloud Fundamentals",
		},
		{
			degree: "B.Sc. Software Engineering",
			school: "Babcock University",
			location: "Lagos, Nigeria",
			date: "August 2024",
		},
	];

	const certifications = [
		{ name: "CompTIA Security+", year: "2025" },
		{ name: "eJPT v2", year: "2026" },
		{ name: "AWS Solutions Architect Associate", year: "In progress, 2026" },
	] as const;
</script>

<section
	id="about"
	class="scroll-mt-8 border-t border-border px-6 py-24 md:px-12 lg:px-20"
>
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-16 lg:grid-cols-[360px_1fr]">
			<!-- Section index / heading -->
			<Reveal class="overflow-hidden">
				<p
					class="font-mono text-micro uppercase tracking-[0.2em] text-muted-foreground"
				>
					[Profile]
				</p>
				<div class="mt-4 flex items-end justify-between gap-4">
					<h2 class="text-h1 font-bold tracking-tight text-foreground">
						About
					</h2>
					<span
						class="font-mono text-display font-bold leading-[0.8] text-muted-foreground"
						aria-hidden="true"
					>
						01
					</span>
				</div>
				<div class="mt-6 h-1 w-12 bg-accent" aria-hidden="true"></div>
			</Reveal>

			<!-- Content -->
			<div class="space-y-16">
				<Reveal>
					<p class="max-w-[68ch] text-body leading-relaxed text-foreground">
						Cybersecurity graduate student pursuing an M.S. in Information
						Assurance with foundational experience in security operations,
						Security Information and Event Management (SIEM) concepts, Active
						Directory, Linux security, networking, vulnerability assessment,
						and cloud and DevOps practices. Hands-on background in Python
						scripting, continuous integration and continuous deployment
						(CI/CD), technical troubleshooting, event operations, and
						documentation. CompTIA Security+ and eJPT v2 certified; seeking a
						cybersecurity internship, an entry-level security operations
						role, or an entry-level cloud and IT help desk role.
					</p>
				</Reveal>

				<div class="grid gap-12 md:grid-cols-2">
					<Reveal>
						<h3
							class="flex items-center gap-2 text-h3 font-semibold text-foreground"
						>
							<GraduationCap
								class="h-5 w-5 text-muted-foreground"
								aria-hidden="true"
								strokeWidth={1.75}
							/>
							Education
						</h3>
						<ul class="mt-6 space-y-0">
							{#each education as entry (entry.degree)}
								<li
									class="border-t border-border py-5 first:border-t-0 first:pt-0"
								>
									<p class="font-medium text-foreground">
										{entry.degree}
									</p>
									<p class="mt-1 text-small text-muted-foreground">
										{entry.school} — {entry.location}
									</p>
									<p
										class="mt-1 font-mono text-micro uppercase tracking-wider text-muted-foreground"
									>
										{entry.date}
									</p>
									{#if entry.note}
										<p class="mt-2 text-small text-muted-foreground">
											{entry.note}
										</p>
									{/if}
								</li>
							{/each}
						</ul>
					</Reveal>

					<Reveal>
						<h3
							class="flex items-center gap-2 text-h3 font-semibold text-foreground"
						>
							<Award
								class="h-5 w-5 text-muted-foreground"
								aria-hidden="true"
								strokeWidth={1.75}
							/>
							Certifications
						</h3>
						<ul class="mt-6 space-y-0">
							{#each certifications as cert (cert.name)}
								<li
									class="flex items-center justify-between gap-4 border-t border-border py-5 first:border-t-0 first:pt-0"
								>
									<span class="text-foreground">{cert.name}</span>
									<span
										class="shrink-0 font-mono text-micro uppercase tracking-wider text-muted-foreground"
									>
										{cert.year}
									</span>
								</li>
							{/each}
						</ul>
					</Reveal>
				</div>

				<Reveal>
					<h3
						class="flex items-center gap-2 text-h3 font-semibold text-foreground"
					>
						<Shield
							class="h-5 w-5 text-muted-foreground"
							aria-hidden="true"
							strokeWidth={1.75}
						/>
						Skills
					</h3>
					<div class="mt-6 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
						{#each skillCategories as category (category.title)}
							<div class="bg-background p-5">
								<h4 class="text-small font-semibold text-foreground">
									{category.title}
								</h4>
								<p
									class="mt-2 text-small leading-relaxed text-muted-foreground"
								>
									{category.items.join(", ")}
								</p>
							</div>
						{/each}
					</div>
				</Reveal>
			</div>
		</div>
	</div>
</section>
