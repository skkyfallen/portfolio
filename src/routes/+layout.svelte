<script lang="ts">
  import "@fontsource-variable/geist";
  import "@fontsource-variable/geist-mono";
  import "../app.css";
  import RightNav from "$lib/components/layout/RightNav.svelte";
  import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "$lib/site";

  let { children } = $props();

  const title = "Kenechukwu Ekwonu — Cybersecurity Graduate Student";
  const keywords = [
    "cybersecurity",
    "information assurance",
    "security operations",
    "SIEM",
    "vulnerability assessment",
    "Active Directory",
    "AWS",
    "Python",
    "Next.js",
  ].join(", ");
  const ogImage = `${SITE_URL}/opengraph-image.png`;
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={SITE_DESCRIPTION} />
  <meta name="application-name" content={SITE_NAME} />
  <meta name="author" content={SITE_NAME} />
  <meta name="creator" content={SITE_NAME} />
  <meta name="keywords" content={keywords} />
  <meta name="robots" content="index, follow" />
  <meta
    name="googlebot"
    content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={SITE_DESCRIPTION} />
  <meta property="og:url" content={`${SITE_URL}/`} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={title} />
  <meta property="og:image:type" content="image/png" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={SITE_DESCRIPTION} />
  <meta name="twitter:image" content={ogImage} />
  <meta name="twitter:image:alt" content={title} />
</svelte:head>

<a
  href="#main"
  class="sr-only fixed left-4 top-4 z-[60] rounded-md bg-background px-4 py-2 text-small font-medium text-foreground ring-1 ring-border focus:not-sr-only focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
>
  Skip to content
</a>
<RightNav />
<div class="min-h-full pb-20 md:pb-0 md:pr-16">
  <main id="main">
    {@render children()}
  </main>
</div>
