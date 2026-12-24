import Link from "next/link";
import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Listen } from "@/components/Listen";
import { PriceCalculator } from "@/components/PriceCalculator";
import { PageHeader, RefImage } from "@/components/ui";
import { OtherLanguage } from "@/components/OtherLanguage";
import { LESSON_GUIDES } from "@/lib/artist-lessons";
import { BUSINESS_GUIDES, BUSINESS_PATH } from "@/lib/business-guides";
import { guideIn, localPath } from "@/lib/hi";
import { WORDS, type Lang } from "@/lib/i18n";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const SPLIT = [0, 3, 5, 8, 12];

const EN = {
  meta: "Earn from your art: a free guide for new artists",
  description: "Free guide for new artists in India: pricing, clients, commissions, tax and a 90-day plan, plus six lessons from working artists, with messages to copy.",
  eyebrow: "Art as work",
  title: "Earn from your art",
  intro: "From “I can draw” to paid work, in simple steps. Start with six lessons from real artists, or read the twelve chapters in order. All free, with messages to copy.",
  hurry: "Short of time? Do these three things",
  three: [
    ["Know your price", "Most new artists charge for paper and forget their hours."],
    ["Take half before you start", "It ends most problems before they begin."],
    ["Write down who owns the copyright", "In India, a client who pays for a portrait owns it unless you agree otherwise."],
  ],
  alt: "AI-generated study: a puppet maker paints a wooden king's face",
  lessons: "Lessons from working artists",
  lessonsAbout: "What they did, what it teaches, and what you can do this week. Each story links to its source.",
  parts: [
    ["Get ready", "Decide what to sell, prove you can do it and know your price."],
    ["Find clients", "People you know first, then places near you, then online."],
    ["Do the work well", "Clear steps, a written agreement and safe delivery."],
    ["Make it last", "Money, more income, hard days and a plan you can follow."],
  ],
  price: "Price calculator",
  priceAbout: "Change the numbers to your own. They stay on your device.",
  note: "Prices, tax and law here are for India and were checked in December 2026. They are general information, not legal or tax advice. Nobody can promise you an income from art, and this guide doesn't.",
  more: "",
};

const TEXT: Record<Lang, typeof EN> = {
  en: EN,
  hi: {
    meta: "कला से कमाई: नए कलाकारों के लिए मुफ़्त गाइड",
    description: "भारत के नए कलाकारों के लिए मुफ़्त हिन्दी गाइड: दाम, ग्राहक, ऑर्डर, टैक्स और 90 दिन की योजना, काम करते कलाकारों की छह सीख और कॉपी करने लायक मैसेज।",
    eyebrow: "कला, काम के रूप में",
    title: "कला से कमाई",
    intro: "“मुझे चित्र बनाना आता है” से पैसे वाले काम तक, आसान कदमों में। असली कलाकारों की छह सीख से शुरू कीजिए, या बारह अध्याय क्रम से पढ़िए। सब मुफ़्त, कॉपी करने लायक मैसेज के साथ। हर पेज को आप सुन भी सकते हैं।",
    hurry: "समय कम है? ये तीन काम कीजिए",
    three: [
      ["अपना दाम जानिए", "ज़्यादातर नए कलाकार कागज़ के पैसे लेते हैं और अपने घंटे भूल जाते हैं।"],
      ["शुरू करने से पहले आधे पैसे लीजिए", "इससे ज़्यादातर मुश्किलें शुरू होने से पहले ही खत्म हो जाती हैं।"],
      ["लिखिए कि कॉपीराइट किसका है", "भारत में पोर्ट्रेट के पैसे देने वाला ग्राहक ही कॉपीराइट का मालिक होता है, जब तक आप कुछ और तय न करें।"],
    ],
    alt: "AI से बना चित्र: कठपुतली बनाने वाली लकड़ी के राजा का चेहरा रंग रही हैं",
    lessons: "काम करते कलाकारों की सीख",
    lessonsAbout: "उन्होंने क्या किया, उससे क्या सीख मिलती है, और आप इस हफ़्ते क्या कर सकते हैं। हर कहानी के साथ उसका स्रोत है।",
    parts: [
      ["तैयारी", "क्या बेचना है यह तय कीजिए, दिखाइए कि आप कर सकते हैं, और अपना दाम जानिए।"],
      ["ग्राहक ढूँढिए", "पहले जान-पहचान के लोग, फिर आसपास की जगहें, फिर ऑनलाइन।"],
      ["काम अच्छे से कीजिए", "साफ़ कदम, लिखित समझौता और सुरक्षित डिलीवरी।"],
      ["इसे टिकाऊ बनाइए", "पैसे, और कमाई, मुश्किल दिन, और एक योजना जिस पर आप चल सकें।"],
    ],
    price: "दाम का कैलकुलेटर",
    priceAbout: "आँकड़े बदलकर अपने डालिए। ये आपके फ़ोन या कंप्यूटर में ही रहते हैं।",
    note: "यहाँ के दाम, टैक्स और कानून भारत के लिए हैं और दिसंबर 2026 में जाँचे गए हैं। यह सामान्य जानकारी है, कानूनी या टैक्स की सलाह नहीं। कला से कमाई का वादा कोई नहीं कर सकता, और यह गाइड भी नहीं करती।",
    more: "चित्र बनाना सीखने की गाइड और बाकी साइट अभी अंग्रेज़ी में है।",
  },
};

const FIRST_THREE = ["/learn/art-pricing", "/learn/art-commission-steps", "/learn/art-agreement-rights"];

export const earnMeta = (lang: Lang): Metadata => pageMeta({ title: TEXT[lang].meta, description: TEXT[lang].description, path: BUSINESS_PATH, lang });

function GuideCard({ slug, label, lang }: { slug: string; label: string; lang: Lang }) {
  const guide = guideIn(slug, lang)!;
  return (
    <Link href={localPath(`/learn/${slug}`, lang)} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5">
      <span className="flex items-center justify-between text-xs text-muted">
        <span className="chip">{label}</span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {guide.minutes} {WORDS[lang].guide.min}
        </span>
      </span>
      <h3 className="mt-3 font-display text-xl group-hover:text-brand-ink">{guide.title}</h3>
      <p className="mt-2 text-sm text-muted">{guide.summary}</p>
    </Link>
  );
}

export function EarnView({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const { lesson, chapter } = WORDS[lang].guide;
  return (
    <>
      <JsonLd data={[breadcrumbs(["Learn", "/learn"], [t.title, localPath(BUSINESS_PATH, lang)])]} />
      <PageHeader eyebrow={t.eyebrow} title={t.title} actions={
          <>
            <Listen target="read-aloud" lang={lang} />
            <OtherLanguage path={BUSINESS_PATH} lang={lang} />
          </>
        }>
        {t.intro}
      </PageHeader>
      <div id="read-aloud" className="mx-auto max-w-shell space-y-12 px-4 py-10 sm:px-6">
        <section className="card grid overflow-hidden md:grid-cols-[1fr_280px]">
          <div className="p-6">
            <h2 className="font-display text-2xl">{t.hurry}</h2>
            <ol className="mt-4 space-y-3">
              {t.three.map(([title, why], i) => (
                <li key={title} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <span>
                    <Link href={localPath(FIRST_THREE[i], lang)} className="font-semibold text-brand-ink hover:underline">
                      {title}
                    </Link>
                    <span className="block text-sm text-muted">{why}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <Link href="/library/muse-chanda" className="relative block h-64 md:h-auto">
            <RefImage src="/refs/muse-chanda.jpg" alt={t.alt} width={864} height={1152} sizes="(max-width: 768px) 100vw, 280px" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
          </Link>
        </section>

        <section id="lessons">
          <h2 className="font-display text-2xl">{t.lessons}</h2>
          <p className="mt-1 text-sm text-muted">{t.lessonsAbout}</p>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LESSON_GUIDES.map((g, i) => (
              <li key={g.slug}>
                <GuideCard slug={g.slug} label={lesson(i + 1)} lang={lang} />
              </li>
            ))}
          </ol>
        </section>

        {t.parts.map(([title, about], part) => (
          <section key={title}>
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="mt-1 text-sm text-muted">{about}</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" start={SPLIT[part] + 1}>
              {BUSINESS_GUIDES.slice(SPLIT[part], SPLIT[part + 1]).map((g, i) => (
                <li key={g.slug}>
                  <GuideCard slug={g.slug} label={chapter(SPLIT[part] + i + 1)} lang={lang} />
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="price">
          <h2 className="font-display text-2xl">{t.price}</h2>
          <p className="mt-1 text-sm text-muted">{t.priceAbout}</p>
          <PriceCalculator lang={lang} />
        </section>
        <p className="text-sm text-muted">{t.note}</p>
        {t.more && (
          <p className="text-sm text-muted">
            {t.more}{" "}
            <Link href="/learn" className="text-brand-ink underline">
              Learn to draw
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
