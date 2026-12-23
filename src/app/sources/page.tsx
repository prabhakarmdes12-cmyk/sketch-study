import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArrowRight, ExternalLink, ImagePlus, Info, Search, Sparkles } from "lucide-react";
import { GalleryFinder } from "@/components/GalleryFinder";
import CommonsBrowser from "@/components/CommonsBrowser";
import OpenAccessGallery from "@/components/OpenAccessGallery";
import PerchanceStudio from "@/components/PerchanceStudio";
import { PageHeader } from "@/components/ui";
import { isShared } from "@/lib/store";

export const metadata: Metadata = pageMeta({
  title: "Find free portrait references to draw",
  description: "Open one search on free photo and museum galleries, import openly licensed portraits with their credit, or generate the exact pose and light you want to draw.",
  path: "/sources",
});

export const dynamic = "force-dynamic";

export default function SourcesPage() {
  const shared = isShared();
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
              {shared ? "Everyone who visits sees what you add, so add only" : "What you add is saved in this browser, where only you can see it. Add only"} images you created, public-domain or open-licensed files, or photographs you have permission to use. A picture appearing in a public AI gallery does <b>not</b> make it royalty-free.
            </p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              <a href="#galleries" className="btn-primary"><Search className="h-4 w-4" /> Search free galleries</a>
              <a href="#perchance" className="btn-outline"><Sparkles className="h-4 w-4" /> Make a picture</a>
              <Link href="/upload" className="btn-ghost"><ImagePlus className="h-4 w-4" /> Upload your own</Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-xl bg-surface-3 p-2">
            <Image src="/refs/painted-copper-hair.jpg" alt="AI-generated painted-pose portrait" width={864} height={1152} sizes="110px" className="h-full min-h-48 w-full rounded-lg object-cover" />
            <Image src="/refs/showpiece-split-indigo-amber.jpg" alt="AI-generated showpiece portrait in split light" width={832} height={1248} sizes="110px" className="h-full min-h-48 w-full rounded-lg object-cover" />
            <Image src="/refs/archive-gauhar-jaan-blue-sari.jpg" alt="Public-domain archive portrait of Gauhar Jaan in a sari" width={737} height={1200} sizes="110px" className="h-full min-h-48 w-full rounded-lg object-cover" />
          </div>
        </div>

        <section id="galleries" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">01 · Free galleries</p>
            <h2 className="mt-1 font-display text-3xl">Sixteen free galleries, one search box</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">
              Say what you want to draw, then open the same search on any site. Three have no search link and open at their start page. Download a picture you like and <Link href="/upload" className="font-semibold text-brand-ink underline">add it here</Link> to crop it and study it with every tool. Check the licence on the picture&apos;s own page, because it can differ from the site&apos;s.
            </p>
          </div>
          <GalleryFinder />
        </section>

        <section id="commons" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">02 · Import with the credit attached</p>
            <h2 className="mt-1 font-display text-3xl">Wikimedia Commons, with the license attached</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Search first, inspect the file&apos;s license, then import it into your study library with creator credit intact. A specific file URL can be looked up even when Commons search is busy.</p>
          </div>
          <CommonsBrowser shared={shared} />
        </section>

        <section id="open-access" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">03 · Import from more collections</p>
            <h2 className="mt-1 font-display text-3xl">Openverse &amp; the Art Institute of Chicago</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Search openly licensed photographs from many websites, or CC0 artworks from the museum. Imports are resolved by id and checked again before download.</p>
          </div>
          <OpenAccessGallery shared={shared} />
        </section>

        <section id="perchance" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">04 · Make a picture</p>
            <h2 className="mt-1 font-display text-3xl">Generate exactly what you need to draw</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Pick the subject, angle and light, and the prompt is written for you. Generated pictures are labelled AI wherever they appear. For anatomy and hands, a real photograph is still the safer teacher.</p>
          </div>
          <PerchanceStudio shared={shared} />
        </section>

        <section id="your-ai" className="scroll-mt-24">
          <div className="mb-5">
            <p className="eyebrow">05 · Bring your own creations</p>
            <h2 className="mt-1 font-display text-3xl">Made it elsewhere? Bring the file.</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">Download your own generated result, then add it from your gallery or camera. The editor extracts its palette and gives it every study tool. We don&apos;t scrape public AI galleries or treat other artists&apos; images as free stock.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="card flex flex-col p-5">
              <p className="eyebrow">Pollinations</p>
              <h3 className="mt-1 font-display text-xl">Free, no account</h3>
              <p className="mt-2 flex-1 text-sm text-muted">Use the generator above, or make a picture on its own site and upload it. Free pictures can carry a small logo.</p>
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

        <div className="flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
          <span><b className="text-fg">Note:</b> An open license covers copyright, not every privacy, publicity, trademark or model-release issue. Keep identifiable subjects in an art-study context and never imply endorsement. {shared && "Every visitor can see what you add."}</span>
        </div>
      </div>
    </>
  );
}
