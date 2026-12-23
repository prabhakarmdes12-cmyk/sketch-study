import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ExternalLink, ImagePlus, Info, ShieldCheck, Sparkles } from "lucide-react";
import CommonsBrowser from "@/components/CommonsBrowser";
import OpenAccessGallery from "@/components/OpenAccessGallery";
import PerchanceStudio from "@/components/PerchanceStudio";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Find & create references",
  description: "Search freely licensed Wikimedia Commons images, try browser-based Perchance portraits, or bring your own Midjourney and Leonardo creations to the portrait study atelier.",
};

const externalGalleries = [
  { name: "Pexels", tag: "Free stock photography", href: "https://www.pexels.com/search/portrait/", note: "Check the Pexels License. Credit the photographer when possible; do not present a public collection as a competing stock-photo service." },
  { name: "Pixabay", tag: "Free stock photography", href: "https://pixabay.com/photos/search/woman%20portrait/", note: "Free to use and change under the Content License, no credit needed. Do not resell or share the untouched photo, and do not use a recognisable person in a misleading way." },
  { name: "Nappy", tag: "CC0 photos of Black and Brown people", href: "https://nappy.co/", note: "A smaller gallery with strong portraits and a wide range of deep skin tones to study. Photos are CC0." },
  { name: "PxHere", tag: "CC0 photography", href: "https://pxhere.com/en/photos?q=portrait", note: "Large CC0 collection, uploaded by its users. Check that the photo page looks genuine before you publish a study." },
  { name: "Burst", tag: "Licences vary by photo", href: "https://www.shopify.com/stock-photos", note: "Shopify's free gallery. Each photo page says whether it is CC0 or under the Burst License, which does not allow resale." },
  { name: "Unsplash", tag: "Free photography", href: "https://unsplash.com/s/photos/portrait-reference", note: "Free use under the Unsplash License, but not for compiling a competing photo service. Find individual images to study and credit their makers." },
  { name: "The Met Open Access", tag: "CC0 art collection", href: "https://www.metmuseum.org/hubs/open-access", note: "Look for the Open Access icon. Public-domain artwork images are available as CC0, with portraits across centuries." },
  { name: "Openverse", tag: "CC-licensed media from many sites", href: "https://openverse.org/search/image?q=portrait", note: "Openverse aggregates openly licensed images and supplies creator and license metadata. Its terms require independent verification; this app uses it without endorsement." },
  { name: "Art Institute of Chicago", tag: "CC0 museum artworks", href: "https://www.artic.edu/collection?search=portrait&is_public_domain=true", note: "No-key API and IIIF images. Only artworks marked is_public_domain are imported, with the museum caption retained." },
  { name: "Wikimedia Commons", tag: "Licenses vary by file", href: "https://commons.wikimedia.org/wiki/Category:Portrait_photographs", note: "Every file has its own rights statement. Use the verified importer below, or check the file page before downloading." },
];

export default function SourcesPage() {
  return (
    <>
      <PageHeader eyebrow="Find & create references" title={<>A good reference starts <span className="text-brand-ink">with its source</span></>}>
        Search open-access portraits, generate your own practice image, or bring a photograph you have permission to use. Then study it with the paper frame, grids, values and timed sessions.
      </PageHeader>
      <div className="mx-auto max-w-shell space-y-16 px-4 py-10 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div className="wash -top-16 -right-12 h-56 w-56 bg-amber/40" />
            <p className="eyebrow">Your own study shelf</p>
            <h2 className="relative mt-2 max-w-xl font-display text-3xl">Find a face. Know the rights. Make it yours to study.</h2>
            <p className="relative mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              The library is shared, not private. Please add only images you created, public-domain or open-licensed files, or photographs you have express permission to republish. A picture appearing in a public AI gallery does <b>not</b> make it royalty-free.
            </p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              <a href="#commons" className="btn-primary"><ShieldCheck className="h-4 w-4" /> Search free gallery</a>
              <a href="#perchance" className="btn-outline"><Sparkles className="h-4 w-4" /> Try Perchance</a>
              <Link href="/upload" className="btn-ghost"><ImagePlus className="h-4 w-4" /> Upload your own</Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-xl bg-surface-3 p-2">
            <Image src="/refs/painted-copper-hair.jpg" alt="AI-generated painted-pose portrait" width={864} height={1152} sizes="110px" className="h-full min-h-48 w-full rounded-lg object-cover" />
            <Image src="/refs/showpiece-split-indigo-amber.jpg" alt="AI-generated showpiece portrait in split light" width={832} height={1248} sizes="110px" className="h-full min-h-48 w-full rounded-lg object-cover" />
            <Image src="/refs/archive-gauhar-jaan-blue-sari.jpg" alt="Public-domain archive portrait of Gauhar Jaan in a sari" width={737} height={1200} sizes="110px" className="h-full min-h-48 w-full rounded-lg object-cover" />
          </div>
        </div>

        <section id="commons" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">01 · Free-licensed image search</p>
            <h2 className="mt-1 font-display text-3xl">Wikimedia Commons, with the license attached</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Search first, inspect the file&apos;s license, then import it into your study library with creator credit intact. A specific file URL can be looked up even when Commons search is busy.</p>
          </div>
          <CommonsBrowser />
        </section>

        <section id="open-access" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">02 · More external galleries</p>
            <h2 className="mt-1 font-display text-3xl">Openverse &amp; the Art Institute of Chicago</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Search openly licensed photographs from many websites, or CC0 artworks from the museum. Imports are resolved by id and checked again before download.</p>
          </div>
          <OpenAccessGallery />
        </section>

        <section id="perchance" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">03 · Optional image generators</p>
            <h2 className="mt-1 font-display text-3xl">Perchance or Pollinations: generate a portrait to study</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Choose Perchance for its documented browser iframe API, or Pollinations for its anonymous classic API (rate-limited and watermarked). If either embed fails, open the service directly and upload your saved result instead.</p>
          </div>
          <PerchanceStudio />
        </section>

        <section id="your-ai" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">04 · Bring your own creations</p>
            <h2 className="mt-1 font-display text-3xl">Made it elsewhere? Bring the file.</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Download your own generated result, then add it from your gallery or camera. The editor extracts its palette and gives it every study tool. We don&apos;t scrape public AI galleries or treat other artists&apos; images as free stock.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="card flex flex-col p-5">
              <p className="eyebrow">Pollinations</p>
              <h3 className="mt-1 font-display text-xl">Try the free classic API</h3>
              <p className="mt-2 flex-1 text-sm text-muted">Anonymous image generation is available with a 45-second network limit and a small logo. Use the generator above, or download your own result and upload it.</p>
              <div className="mt-4 flex flex-wrap gap-2"><Link className="btn-primary" href="/upload?source=pollinations">Upload mine <ArrowRight className="h-4 w-4" /></Link><a className="btn-outline" href="https://pollinations.ai/terms" target="_blank" rel="noreferrer">Terms <ExternalLink className="h-3.5 w-3.5" /></a></div>
            </div>
            <div className="card flex flex-col p-5">
              <p className="eyebrow">Perchance</p>
              <h3 className="mt-1 font-display text-xl">Your own free generations</h3>
              <p className="mt-2 flex-1 text-sm text-muted">Perchance says it places no restrictions on using images you generate, and attribution isn&apos;t required. Its service is for adults (18+). The in-page generator above is optional.</p>
              <div className="mt-4 flex flex-wrap gap-2"><Link className="btn-primary" href="/upload?source=perchance">Upload mine <ArrowRight className="h-4 w-4" /></Link><a className="btn-outline" href="https://perchance.org/terms-of-service" target="_blank" rel="noreferrer">Terms <ExternalLink className="h-3.5 w-3.5" /></a></div>
            </div>
            <div className="card flex flex-col p-5">
              <p className="eyebrow">Midjourney</p>
              <h3 className="mt-1 font-display text-xl">Use images you created</h3>
              <p className="mt-2 flex-1 text-sm text-muted">A public Explore image still belongs to its creator under Midjourney&apos;s terms. Upload only your own creation or a file whose creator gave you permission; being visible publicly is not a reuse license.</p>
              <div className="mt-4 flex flex-wrap gap-2"><Link className="btn-primary" href="/upload?source=midjourney">Upload mine <ArrowRight className="h-4 w-4" /></Link><a className="btn-outline" href="https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service" target="_blank" rel="noreferrer">Terms <ExternalLink className="h-3.5 w-3.5" /></a></div>
            </div>
            <div className="card flex flex-col p-5">
              <p className="eyebrow">Leonardo AI</p>
              <h3 className="mt-1 font-display text-xl">Your output, your license</h3>
              <p className="mt-2 flex-1 text-sm text-muted">Leonardo grants creators a license to use free generations they make, while its paid-plan rights differ. Public creations by other users aren&apos;t automatically yours to redistribute.</p>
              <div className="mt-4 flex flex-wrap gap-2"><Link className="btn-primary" href="/upload?source=leonardo">Upload mine <ArrowRight className="h-4 w-4" /></Link><a className="btn-outline" href="https://leonardo.ai/terms-of-service" target="_blank" rel="noreferrer">Terms <ExternalLink className="h-3.5 w-3.5" /></a></div>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">More places to look</p>
            <h2 className="mt-1 font-display text-3xl">Browse at the source</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">These are outbound links, not scraped galleries. Re-check each site&apos;s terms and the individual image before adding it to a shared library.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {externalGalleries.map((g) => (
              <article key={g.name} className="card flex flex-col p-5">
                <p className="eyebrow">{g.tag}</p>
                <h3 className="mt-2 font-display text-xl">{g.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{g.note}</p>
                <a href={g.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">Explore source <ExternalLink className="h-3.5 w-3.5" /></a>
              </article>
            ))}
          </div>
        </section>

        <div className="flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
          <span><b className="text-fg">Note:</b> An open license covers copyright, not every privacy, publicity, trademark or model-release issue. Keep identifiable subjects in an art-study context and never imply endorsement. All uploads and imported images are visible to other visitors on this site.</span>
        </div>
      </div>
    </>
  );
}
