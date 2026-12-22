import Head from "next/head";
import { useRouter } from "next/router";
import { absoluteUrl, resolveSeo, SITE } from "../app/seo/site";

function normalizePath(asPath: string) {
  const path = asPath.split("#")[0].split("?")[0] || "/";
  return path === "" ? "/" : path;
}

export default function NextSeoHead() {
  const router = useRouter();
  const path = normalizePath(router.asPath || router.pathname || "/");
  const seo = resolveSeo(path);
  const canonical = absoluteUrl(seo.path);
  const english = router.locale === "en";
  const image = seo.image || SITE.defaultOgImage;
  const robots = seo.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large";

  return (
    <Head>
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, viewport-fit=cover"
        key="viewport"
      />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {seo.keywords?.length ? <meta name="keywords" content={seo.keywords.join(", ")} /> : null}
      <meta name="robots" content={robots} />
      <meta name="author" content={SITE.name} />
      <meta name="geo.region" content="CZ-10" />
      <meta name="geo.placename" content={SITE.city} />
      <meta name="theme-color" content="#111111" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="shortcut icon" href="/favicon.svg" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="language" content={english ? "en" : "cs"} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={english ? "en_GB" : "cs_CZ"} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={seo.title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={image} />
      <link rel="preconnect" href="https://cdn.builder.io" />
      <link rel="preconnect" href="https://images.unsplash.com" />
      <link rel="preconnect" href="https://images.pexels.com" />
      <link rel="dns-prefetch" href="https://cdn.builder.io" />
      <link rel="dns-prefetch" href="https://images.unsplash.com" />
      <link rel="dns-prefetch" href="https://images.pexels.com" />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="cs" href={absoluteUrl(seo.path, "cs")} />
      <link rel="alternate" hrefLang="en" href={absoluteUrl(seo.path, "en")} />
      <link rel="alternate" hrefLang="x-default" href={absoluteUrl(seo.path, "cs")} />
      {seo.jsonLd?.map((item, idx) => (
        <script
          key={`jsonld-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </Head>
  );
}
