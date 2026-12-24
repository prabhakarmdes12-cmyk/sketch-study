import type { Metadata } from "next";
import Link from "next/link";
import PainterCamera, { type Sample } from "@/components/camera/PainterCamera";
import { PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { isShared, openStore } from "@/lib/store";

export const metadata: Metadata = pageMeta({
  title: "Painter's camera: frame, values and guides for painting from life",
  description: "A free viewfinder for artists. See your sitter or landscape in the shape of your paper, with head and horizon guides, a grid, a level and live values.",
  path: "/camera",
});

export const dynamic = "force-dynamic";

const SAMPLES: { mode: Sample["mode"]; slug: string }[] = [
  { mode: "portrait", slug: "muse-citlali" },
  { mode: "scenery", slug: "place-bihar-courtyard" },
];

const FROM_LIFE = [
  {
    title: "Painting a person from life",
    steps: [
      "Seat the sitter beside one window and turn off the ceiling light. One light gives one clear shadow.",
      "Ask if a photo is fine. Then agree on 20 minutes of sitting and 5 minutes of rest.",
      "Choose your paper and fit the head in the oval. Take one photo before you start.",
      "Look in 3 values and draw only those shapes. No eyelashes yet.",
      "After each rest, press “Line up again” and guide the sitter back to the first pose.",
      "Paint what you see, not what the photo shows. Your eyes see more color in the shadows.",
    ],
  },
  {
    title: "Painting a view outdoors",
    steps: [
      "Walk for five minutes first. Look through the frame in three places before you sit down.",
      "Pick big sky or big land, and hold the phone level.",
      "Take one photo at the start. The shadows will move within the hour, so paint the ones you chose.",
      "Look in 2 values and make a sketch the size of a matchbox. If it reads there, it will read big.",
      "Tap the lightest and the darkest spot, so you know both ends before you mix any paint.",
      "Paint the big shapes first, then keep the last ten minutes for small dark marks.",
    ],
  },
];

export default async function CameraPage() {
  const store = await openStore();
  const refs = await Promise.all(SAMPLES.map(async (s) => ({ ...s, ref: await store.getRefBySlug(s.slug) })));
  const samples: Sample[] = refs.flatMap(({ mode, slug, ref }) => (ref ? [{ mode, slug, src: ref.src, title: ref.title }] : []));
  return (
    <>
      <PageHeader
        eyebrow="Painter's camera"
        title={
          <>
            See the picture <span className="text-brand-ink">before you paint it</span>
          </>
        }
        actions={
          <Link href="/learn" className="btn-outline">
            Drawing guides →
          </Link>
        }
      >
        Hold up your phone while you paint from life. It shows your sitter or your view in the shape of your paper, with guides for the head, the horizon and the light.
      </PageHeader>
      <div className="mx-auto max-w-shell space-y-10 px-4 py-6 sm:px-6 sm:py-10">
        <PainterCamera samples={samples} shared={isShared()} />
        <div className="grid gap-5 md:grid-cols-2">
          {FROM_LIFE.map((part) => (
            <section key={part.title} className="card p-6">
              <h2 className="font-display text-2xl">{part.title}</h2>
              <ol className="mt-4 list-decimal space-y-2 ps-5">
                {part.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
