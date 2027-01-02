import type { SeedRef } from "./seed-data";
import dims from "./ai-people-dims.json";

/**
 * Fictional adults made with an image generator: no real person is shown or named.
 * Fully clothed and opaque. Each has the shared AI credit and an `ai-generated` tag, so the AI switch hides them.
 */
const AI = "Graphite & Wash study model (AI-generated)";
const both = ["pencil", "watercolor"];
const pencilOnly = ["pencil"];

type Row = [file: string, title: string, description: string, shot: string, angle: string, lighting: string, difficulty: string, mono: boolean, focus: string];

const STAR_ROWS: Row[] = [
  ["ai-star-01-golden-age-glamour.jpg", "Glamour Studio, Satin Gown", "A calm three-quarter head turn in a draped satin gown under soft key light.", "half-body", "three-quarter", "soft-studio", "intermediate", true, "Block the wave of the hair as one shape, then the turn of the head."],
  ["ai-star-02-silent-film-diva.jpg", "Silent-Film Diva", "Chin down and eyes lifted in a beaded high-necked dress with a jewelled headband.", "head-shoulders", "front", "dramatic", "advanced", true, "The chin is down, so the brow and eyelids shade most of the eyes."],
  ["ai-star-03-cinema-close-up.jpg", "Cinema Close-Up", "A warm amber close-up with a direct gaze and a shallow focus.", "close-up", "front", "warm-ambient", "intermediate", false, "Keep the edges soft on the far side of the face and firm on the near side."],
  ["ai-star-04-hollywood-hat.jpg", "Hollywood Hat", "A wide-brimmed hat and a buttoned wool jacket under soft front light.", "half-body", "three-quarter", "soft-studio", "beginner", false, "Draw the hat's shadow on the forehead before any of the features."],
  ["ai-star-05-red-carpet-gown.jpg", "Premiere Gown", "A full-length dark green gown, standing on a red carpet at night.", "full-body", "front", "hard-sun", "intermediate", false, "Find the long line from the shoulder to the hem first."],
  ["ai-star-06-vintage-microphone.jpg", "Radio-Era Singer", "Beside a vintage microphone, in a tailored dress with a sweetheart neckline.", "half-body", "three-quarter", "dramatic", "intermediate", false, "The microphone gives a strong vertical to set the figure against."],
  ["ai-star-07-dance-hall-1930s.jpg", "Dance Hall, 1930s", "Sequinned long sleeves and a feathered fan against an art-deco wall.", "half-body", "three-quarter", "soft-studio", "advanced", false, "Sequins break up the light, so block the dress in two or three values only."],
  ["ai-star-08-stage-spotlight.jpg", "Stage Spotlight", "A single spotlight on a figure in a long black gown beside a velvet curtain.", "full-body", "front", "dramatic", "advanced", false, "Most of the picture is dark, so the light falls where the drawing starts."],
  ["ai-star-09-garden-portrait.jpg", "Garden Portrait", "A relaxed three-quarter turn with a flower in the hair, in soft morning light.", "half-body", "three-quarter", "golden-hour", "beginner", false, "Follow the wave of the hair down to the shoulder."],
  ["ai-star-10-mid-century-sofa.jpg", "Mid-Century Sofa", "Seated on a velvet sofa, legs crossed, hands in the lap, under warm lamp light.", "full-body", "front", "warm-ambient", "intermediate", false, "Seated poses hide the hip under the leg, so find the knee first."],
  ["ai-star-11-drama-profile.jpg", "Drama in Profile", "A high-necked satin blouse seen from the side, lit sharply against grey.", "head-shoulders", "profile", "dramatic", "advanced", true, "A clean profile is one long edge: the brow, nose, lip and chin."],
  ["ai-star-12-musical-stage-hat.jpg", "Musical-Theatre Blue", "A pale blue dress, pillbox hat and white gloves under warm stage light.", "half-body", "three-quarter", "warm-ambient", "intermediate", false, "Light blue on blue: work out the value of the dress against the backdrop."],
  ["ai-star-13-library-reading.jpg", "Library Reading", "Reading a book in a wood-panelled library, with glasses pushed up in the hair.", "half-body", "three-quarter", "warm-ambient", "intermediate", false, "The head is bent, so the top of the head and the brow are the main planes."],
  ["ai-star-14-train-platform.jpg", "Platform 3", "A camel wool coat and matching hat on a wet platform, with steam behind.", "full-body", "three-quarter", "dramatic", "advanced", false, "The wet floor reflects light, so the shadow on the ground carries the figure."],
  ["ai-star-15-art-deco-hall.jpg", "Art-Deco Hall", "A floor-length emerald gown with gold lines, in a marble hall under wall lamps.", "full-body", "front", "warm-ambient", "advanced", false, "The gold lines follow the form, so they show where the body turns."],
  ["ai-star-16-autumn-park.jpg", "Autumn Park", "A rust wool coat and a knitted scarf among fallen leaves at golden hour.", "half-body", "front", "golden-hour", "beginner", false, "Warm leaves on the ground give a simple, even light to draw by."],
  ["ai-star-17-velvet-chaise.jpg", "Velvet Chaise", "Reclining on a velvet chaise in a navy high-necked dress against a dark ground.", "full-body", "three-quarter", "dramatic", "advanced", false, "Draw the arm on the chaise back as one continuous line from the shoulder."],
  ["ai-star-18-cinema-marquee.jpg", "Cinema Marquee", "Under a lit cinema marquee at dusk, in a belted trench coat over a high-necked dress.", "full-body", "front", "hard-sun", "intermediate", false, "The wet pavement reflects the sign, so the reflections get the lightest marks."],
  ["ai-star-19-pearl-portrait.jpg", "Pearl Portrait", "A calm, high-key head-and-shoulders portrait in an ivory high-necked dress and pearls.", "head-shoulders", "front", "soft-studio", "beginner", false, "Keep the light areas nearly white, and place the pearls with a few strokes."],
  ["ai-star-20-rain-umbrella.jpg", "Rain and Umbrella", "A night street, with an umbrella and rain beading on a dark coat.", "half-body", "three-quarter", "dramatic", "advanced", false, "The rain is many small points of light, so leave them as bare paper."],
];

const MODEL_ROWS: Row[] = [
  ["ai-model-01-studio-editorial.jpg", "Studio Editorial, Black Suit", "A tailored black trouser suit and a white high-necked shirt on a grey backdrop.", "full-body", "three-quarter", "hard-sun", "intermediate", false, "Dark clothes on a light ground: the suit's folds carry the drawing."],
  ["ai-model-02-runway-walk.jpg", "Runway, Camel Coat", "Mid-stride in a long camel coat over a ribbed knit dress.", "full-body", "front", "dramatic", "intermediate", false, "The stride shows in the hem and the shoe, so draw the feet early."],
  ["ai-model-03-street-style.jpg", "Street Style, Denim", "An oversized denim jacket, pleated midi skirt and boots on a city pavement.", "full-body", "three-quarter", "golden-hour", "beginner", false, "Pleats are regular lines that get narrower toward the hem."],
  ["ai-model-04-seated-knitwear.jpg", "Seated in Knitwear", "A chunky cream roll-neck jumper, seated on a wooden stool against a white wall.", "full-body", "front", "soft-studio", "beginner", false, "The knit is a texture, not outlines. Use the light to show the bulk."],
  ["ai-model-05-tailored-coat.jpg", "Tailored Navy Coat", "A buttoned navy coat over a high-necked black top, looking past the camera.", "half-body", "three-quarter", "window", "intermediate", false, "The lapels frame the face, so draw them as one shape with the collar."],
  ["ai-model-06-linen-summer.jpg", "Linen by the Sea", "A sage linen midi dress with a tie belt, walking on a sandy coastal path.", "full-body", "three-quarter", "golden-hour", "intermediate", false, "The belt bow sits at the waist, so place it before the skirt."],
  ["ai-model-07-monochrome-portrait.jpg", "Monochrome Portrait", "Black-and-white head and shoulders, a high-necked jumper and a fine pendant.", "head-shoulders", "front", "dramatic", "advanced", true, "Strong contrast on the face: block the three dark masses first."],
  ["ai-model-08-evening-wear.jpg", "Evening Burgundy", "A floor-length burgundy gown with a high neck, in a marble hall.", "full-body", "front", "warm-ambient", "advanced", false, "The gown falls in soft folds, so keep the edges of the folds light."],
  ["ai-model-09-athleisure-outdoor.jpg", "Morning Walk", "A grey zip jacket over navy leggings and white trainers on a park path.", "full-body", "three-quarter", "golden-hour", "beginner", false, "Use the long shadows on the path to set the stride."],
  ["ai-model-10-cafe-seated.jpg", "Café Window", "Holding a cup by a window, in a ribbed cream turtleneck and a long wool skirt.", "half-body", "three-quarter", "window", "intermediate", false, "The hands hold the cup together, so draw them as one shape first."],
  ["ai-model-11-denim-studio.jpg", "Denim and White", "An oversized white shirt tucked into high-waisted denim, on a pale blue backdrop.", "half-body", "front", "soft-studio", "beginner", false, "Two blues side by side: the jeans are darker and warmer than the backdrop."],
  ["ai-model-12-wool-coat-city.jpg", "Dusk Crossing", "A long grey wool coat buttoned to the neck, crossing a city street at dusk.", "full-body", "front", "dramatic", "intermediate", false, "The zebra crossing gives strong lines that lead toward the figure."],
  ["ai-model-13-ivory-blazer-set.jpg", "Ivory Tailoring", "An ivory double-breasted blazer and wide-leg trousers over a high-necked top.", "half-body", "front", "soft-studio", "intermediate", false, "Ivory on beige: the edges are the only thing that separates the shapes."],
  ["ai-model-14-rust-knit-cafe.jpg", "Rust Cardigan", "A rust fine-knit cardigan, arms folded on a wooden table by a window.", "half-body", "three-quarter", "window", "intermediate", false, "The folded arms make a strong horizontal under the head."],
  ["ai-model-15-maxi-skirt-beach.jpg", "Pleats at Dusk", "A white shirt and a navy pleated maxi skirt, walking on a pebbled shore at dawn.", "full-body", "three-quarter", "golden-hour", "intermediate", false, "The pleats move with the wind, so draw them from the waist down."],
  ["ai-model-16-black-tailoring-profile.jpg", "Profile in Black", "A high-necked black top, hand at the collar, in a black-and-white profile.", "half-body", "profile", "soft-studio", "advanced", true, "The hand at the collar is a second focus, so get its angle right."],
  ["ai-model-17-emerald-satin-hall.jpg", "Emerald Satin", "A satin emerald gown with a gold belt, in a marble hall under a chandelier.", "full-body", "three-quarter", "warm-ambient", "advanced", false, "Satin reflects the light, so the shine is the lightest value in the dress."],
  ["ai-model-18-ribbed-dress-urban.jpg", "Brick Wall", "A charcoal ribbed midi dress under a denim jacket, leaning against brick.", "full-body", "three-quarter", "hard-sun", "intermediate", false, "Brick texture behind the figure: keep the wall quieter than the dress."],
  ["ai-model-19-linen-set-garden.jpg", "Linen Set in the Garden", "A matching oatmeal linen shirt and wide-leg trousers among green hedges.", "full-body", "front", "hard-sun", "beginner", false, "Dappled light on the hedges is a useful test of value patterns."],
  ["ai-model-20-winter-scarf-portrait.jpg", "Winter Scarf", "A knitted turtleneck and a long wool scarf, with snow falling in a pine wood.", "head-shoulders", "three-quarter", "window", "intermediate", false, "Snow adds small light flecks, so leave them as paper."],
];

/** Fictional Indian adults, in the "Stars & models in India" collection. Fully clothed, opaque fabric. */
const INDIA_ROWS: Row[] = [
  ["ai-india-01-kerala-cream-sari.jpg", "Cream Cotton Sari", "A cream cotton sari with a thin gold border, hair in a low bun, soft window light.", "head-shoulders", "three-quarter", "window", "intermediate", false, "Cream on grey: the sari's folds are the lightest large shape."],
  ["ai-india-02-rajasthan-bandhani.jpg", "Bandhani at Sunset", "A magenta bandhani odhni over the head, silver jhumka earrings, sandstone behind.", "half-body", "three-quarter", "golden-hour", "advanced", false, "The dot pattern reads as texture: draw the fold shapes, not each dot."],
  ["ai-india-03-bengal-red-border.jpg", "White Sari, Red Border", "A white cotton sari with a red border, a small red bindi, looking off-camera.", "head-shoulders", "three-quarter", "soft-studio", "beginner", false, "The red bindi and border are the only saturated accents."],
  ["ai-india-04-punjab-phulkari.jpg", "Saffron Kurta, Wooden Porch", "A saffron embroidered kurta under a cream waistcoat, grey beard, a carved wooden porch.", "half-body", "three-quarter", "golden-hour", "intermediate", false, "Orange and cream: find the value gap between them, not just the hue."],
  ["ai-india-05-tamil-maroon-zari.jpg", "Maroon Silk and Jasmine", "A maroon silk sari with a gold zari border, a jasmine flower in the hair, green backdrop.", "head-shoulders", "front", "window", "beginner", false, "The gold zari border is the lightest edge, so keep it clean."],
  ["ai-india-06-kashmir-wool-coat.jpg", "Navy Coat in the Snow", "A navy wool coat with embroidered cuffs over a grey high-necked shirt, snowy mountains behind.", "half-body", "three-quarter", "soft-studio", "intermediate", false, "Navy wool against snow: the coat is the darkest large shape."],
  ["ai-india-07-odisha-ikat.jpg", "Teal Ikat by the Sea", "A teal ikat top with a geometric pattern, a small nose stud, a grey coastline behind.", "half-body", "three-quarter", "soft-studio", "intermediate", false, "Pattern on a curved surface: let the lines bend with the shoulder."],
  ["ai-india-08-gujarat-mirror-lehenga.jpg", "Mirror-Work Lehenga", "A teal lehenga with mirror-work, a matching dupatta and gold jewellery, dark backdrop.", "half-body", "front", "dramatic", "advanced", false, "Mirror work is small bright points: leave them as bare paper."],
  ["ai-india-09-assam-golden-muga.jpg", "Golden Muga Silk", "A golden-beige muga silk sari and shawl, a small gold earring, bamboo screen light.", "half-body", "three-quarter", "window", "intermediate", false, "Gold silk on beige: find where the shadow folds meet the light."],
  ["ai-india-10-maharashtra-green-sari.jpg", "Green Kurta and Shawl", "A pale green kurta with a cream shawl, round spectacles, a whitewashed wall.", "head-shoulders", "three-quarter", "window", "beginner", false, "Thin spectacles are a fine edge: draw them after the head shape."],
  ["ai-india-11-karnataka-silk-kurta.jpg", "Red Sari, Gold Border", "A deep red silk sari with a gold border, a gold necklace and a long braid, in window light.", "half-body", "three-quarter", "window", "intermediate", false, "The gold border is the lightest edge: keep it crisp against the red."],
  ["ai-india-12-kerala-mundu-shawl.jpg", "White Mundu and Shawl", "A white mundu with a gold border and a cream shawl, a grey beard, standing in a sunlit courtyard.", "full-body", "three-quarter", "window", "intermediate", false, "The white cloth is mostly one value: find its folds through the shadows, not the outline."],
  ["ai-india-13-bihar-madhubani-border.jpg", "Yellow Sari, Folk Wall", "A mustard sari with a printed border and a red bindi, seated beside a wall with painted peacock and flower motifs.", "half-body", "three-quarter", "window", "intermediate", false, "Hands folded in the lap: draw them as one shape before the fingers."],
  ["ai-india-14-goa-cotton-dress.jpg", "Blue Dress, Painted Door", "A long blue cotton dress with a white embroidered yoke and a pale headscarf, before a wooden door and blue shutters.", "full-body", "front", "soft-studio", "intermediate", false, "The blue dress is one large shape; the shutters set the verticals and horizontals."],
  ["ai-india-15-hyderabad-pearl-necklace.jpg", "Pearl Necklace, Green Silk", "A deep green silk kameez with a gold dupatta, layered pearls and chandelier earrings on a dark backdrop.", "half-body", "three-quarter", "dramatic", "advanced", false, "Dark green against dark grey: find the shoulder edge by value, not colour."],
  ["ai-india-16-sikkim-woollen-tunic.jpg", "Woollen Tunic, Pine Hillside", "A maroon woollen tunic with a striped woven apron and silver jewellery, by a pine hillside in grey light.", "half-body", "three-quarter", "soft-studio", "intermediate", false, "The pines repeat the vertical: break them up so they do not compete with the figure."],
  ["ai-india-17-punjab-phulkari-dupatta.jpg", "Orange Phulkari, Tiled Court", "A pink cotton suit with an orange phulkari dupatta over the head, seated beside blue tiles in a courtyard.", "half-body", "three-quarter", "golden-hour", "advanced", false, "The dupatta pattern is busy: block the big orange shape first, then add pattern only where it turns."],
  ["ai-india-18-delhi-achkan.jpg", "Ivory Achkan, Blue Wall", "An ivory silk achkan buttoned to the neck, a cream turban and a thin moustache, against a pale blue wall.", "half-body", "three-quarter", "soft-studio", "intermediate", false, "Ivory on pale blue: the jacket folds are the only strong shadows."],
  ["ai-india-19-tripura-handloom-shawl.jpg", "Striped Shawl, Bamboo Screen", "A handwoven red and white striped shawl over a dark blouse, a small nose ring, before a bamboo screen.", "half-body", "three-quarter", "window", "beginner", false, "The stripes bend with the shoulder: follow each one round the form."],
  ["ai-india-20-uttarakhand-wool-coat.jpg", "Green Coat, Snow Village", "A dark green wool coat with a grey knitted scarf and cap, with snowy mountains and a village behind.", "half-body", "three-quarter", "soft-studio", "intermediate", false, "The dark coat against light snow: its edge is the main contour."],
];

/** One image's notes, drawn from its shot. The pencil and watercolour notes are the same plan for every study. */
function landmarksFor(shot: string): string[] {
  if (shot === "full-body") return ["The head is about one-seventh to one-eighth of the figure's height", "The shoulders set the width of the upper body", "The weight shows in where the hips and knees sit"];
  if (shot === "half-body") return ["The eye line sits near the middle of the head", "The shoulders and collar set the width of the figure", "The hands are the smallest and most-checked shapes"];
  return ["The eye line sits near the middle of the head", "The ears line up with the brow and the base of the nose", "The jaw and the neck meet at a clear angle"];
}

const pencilTips = (mono: boolean) => [
  "Block the big shapes lightly, then check the proportions before any detail.",
  mono ? "Build the darks in layers and keep the lights clean." : "Use the side of the lead for the shadow, and a sharp point for the edges.",
];
const watercolorTips = [
  "Paint the lightest wash first, and leave the highlights as bare paper.",
  "Add the shadow in one wet wash, then darken the deepest places once it is dry.",
];

const INDIA_MEN = new Set(["ai-india-04-punjab-phulkari.jpg", "ai-india-06-kashmir-wool-coat.jpg", "ai-india-10-maharashtra-green-sari.jpg", "ai-india-12-kerala-mundu-shawl.jpg", "ai-india-18-delhi-achkan.jpg", "ai-india-20-uttarakhand-wool-coat.jpg"]);

function rows(list: Row[], prefix: "star" | "model" | "india", tags: string[]): SeedRef[] {
  return list.map(([file, title, description, shot, angle, lighting, difficulty, mono, focus]) => {
    const [width, height] = (dims as Record<string, number[]>)[file] ?? [800, 1200];
    const slug = file.replace(/\.jpg$/, "");
    return {
      slug,
      title,
      description,
      file,
      width,
      height,
      category: shot === "full-body" ? "figure" : "face",
      shot,
      angle,
      lighting,
      gender: prefix === "india" && INDIA_MEN.has(file) ? "man" : "woman",
      ageGroup: "adult",
      difficulty,
      mediums: mono ? pencilOnly : both,
      tags: ["ai-generated", ...tags, prefix === "star" ? "likeness" : "model", ...(mono ? ["monochrome"] : [])],
      credit: AI,
      creditUrl: undefined,
      notes: {
        focus,
        landmarks: landmarksFor(shot),
        pencil: pencilTips(mono),
        watercolor: mono ? [] : watercolorTips,
      },
    };
  });
}

export function makeAiPeopleReferences(): SeedRef[] {
  return [
    ...rows(STAR_ROWS, "star", ["star", "fictional"]),
    ...rows(MODEL_ROWS, "model", ["fictional"]),
    ...rows(INDIA_ROWS, "india", ["india-portrait", "india", "fictional"]),
  ];
}
