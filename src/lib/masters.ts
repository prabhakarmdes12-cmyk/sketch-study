// Photographers and painters worth studying. We link out to their own pages and never
// host their copyrighted work; "practice" links open license-free references in a similar vein.

export type Master = {
  name: string;
  aka?: string;
  origin: string;
  known: string;
  style: string;
  study: string[];
  link?: { href: string; label: string };
  note?: string;
  practice?: { label: string; q: string };
};

export type MasterGroup = { id: string; title: string; intro: string; people: Master[] };

const find = (name: string) => ({
  href: `https://duckduckgo.com/?q=${encodeURIComponent(name + " photographer portfolio")}`,
  label: "Find their work",
});

export const MASTER_GROUPS: MasterGroup[] = [
  {
    id: "requested",
    title: "Light, colour and story",
    intro: "Four very different ways of making a portrait. Look at how each one handles light before you look at anything else.",
    people: [
      {
        name: "Sean Archer",
        aka: "Stanislav Puchkovsky",
        origin: "Yekaterinburg, Russia",
        known: "Natural-light portraits, widely followed on 500px since 2012.",
        style: "One window, a plain wall and no reflectors or studio lights. Soft, warm, directional light with retouching that keeps real skin texture; colour grading decided afterwards, warm, cool or black and white.",
        study: [
          "Find the single light direction: which cheek is lit, where the shadow side begins",
          "Notice how little contrast there is in the skin and how much in the eyes",
          "Copy the pose as a 5-minute block-in, then spend your time on the gradients",
        ],
        link: { href: "https://fstoppers.com/photoshop/stanislav-puchkovsky-aka-sean-archer-master-natural-light-portraits-9584", label: "Fstoppers interview" },
        practice: { label: "Natural-light references", q: "natural-light-study" },
      },
      {
        name: "Steve McCurry",
        origin: "United States · Magnum Photos",
        known: "“Afghan Girl” (National Geographic cover, June 1985) and decades of colour work across India and South Asia.",
        style: "Direct eye contact, saturated colour and soft open-shade light. Faces fill the frame; clothing and background supply one or two strong colour notes.",
        study: [
          "Squint: his portraits usually reduce to three or four big colour shapes",
          "Look for complementary pairs, such as a red veil against a green wall",
          "Place the eyes first; everything else in the picture serves them",
        ],
        link: { href: "https://www.stevemccurry.com/", label: "stevemccurry.com" },
        practice: { label: "Travel-portrait references", q: "travel-portrait" },
      },
      {
        name: "Kseniya Vetrova",
        aka: "V by Vetrova",
        origin: "Moscow, Russia",
        known: "Beauty and fashion photography and beauty advertising films.",
        style: "Clean beauty lighting, polished skin, bold lips and controlled colour palettes; often flowers or retro styling as a single concept per image.",
        study: [
          "Study the highlight shapes on lips, eyelids and cheekbones: they describe the planes",
          "Note the restricted palette: usually skin, one accent colour and a neutral",
          "Good practice for smooth watercolor glazes and reserved highlights",
        ],
        link: { href: "https://www.behance.net/kseniyavetrova", label: "Behance portfolio" },
        practice: { label: "Fine-art beauty references", q: "fine-art-beauty" },
      },
      {
        name: "David Dubnitsky",
        aka: "Dubnitskiy David",
        origin: "Dnipro, Ukraine (1977–2025)",
        known: "Staged genre scenes with soft, painterly light and nostalgic interiors.",
        style: "Each picture is a small story set in a kitchen, garden or old apartment, with props and light arranged like a film still.",
        study: [
          "Read the scene like a painting: where does the light enter, where does the eye travel?",
          "Sketch the composition as five or six flat shapes before any figure detail",
          "Borrow the idea, not the image: stage your own scene with a lamp and a window",
        ],
        note: "Most of his portfolio is fine-art nude (18+), so it is not linked here. The staged-scene references below practise the same compositional ideas with clothed sitters.",
        practice: { label: "Staged-scene references", q: "cinematic-scene" },
      },
    ],
  },
  {
    id: "russian",
    title: "Russian photographers and painters",
    intro: "From 19th-century realist painters to contemporary fine-art photographers. The painters' works are public domain and are in the library.",
    people: [
      {
        name: "Katerina Plotnikova",
        origin: "Moscow, Russia",
        known: "Fairy-tale portraits made with live animals.",
        style: "Muted forest palettes, soft overcast light and a single surreal idea in each frame.",
        study: ["Treat the animal and sitter as one connected silhouette", "Keep the background low in contrast"],
        link: find("Katerina Plotnikova"),
      },
      {
        name: "Kristina Makeeva",
        origin: "Moscow, Russia",
        known: "Figures in sweeping gowns set in grand landscapes.",
        style: "Small figure, huge setting; the dress becomes a shape of pure colour against snow, ice or architecture.",
        study: ["Practise placing a full figure at one-fifth of the frame height", "Paint the dress as one wet-in-wet shape"],
        link: find("Kristina Makeeva"),
      },
      {
        name: "Andrey Yakovlev & Lili Aleeva",
        origin: "Moscow, Russia",
        known: "A photographer and art director duo making painterly fashion series.",
        style: "Carefully art-directed sets, costume and makeup; each series has its own colour world.",
        study: ["Identify the two or three colours that run through a whole series", "Study how costume shapes echo the pose"],
        link: find("Andrey Yakovlev Lili Aleeva"),
      },
      {
        name: "Alexander Vinogradov",
        origin: "Russia",
        known: "Low-key portraits with direct, unsmiling gazes.",
        style: "Dark backgrounds, desaturated colour and faces emerging from shadow.",
        study: ["Start with a toned ground and pull the lights out", "Let the far side of the face merge with the background"],
        link: find("Alexander Vinogradov"),
        practice: { label: "Dramatic-light references", q: "low-key" },
      },
      {
        name: "Sergey Prokudin-Gorsky",
        origin: "Russian Empire (1863–1944)",
        known: "Pioneering colour photographs of the Russian Empire, 1905–1915.",
        style: "Three-colour separation plates give his portraits an unusual, saturated stillness. The collection is held by the Library of Congress.",
        study: ["Look at how costume colour identifies each sitter", "Good source for full-figure standing poses in traditional dress"],
        link: { href: "https://www.loc.gov/collections/prokudin-gorskii/", label: "Library of Congress collection" },
      },
      {
        name: "Kramskoi, Repin, Serov, Tropinin",
        origin: "Russian realist painters, 19th–early 20th century",
        known: "Portraits that define Russian painting: “Unknown Woman”, Tolstoy, Mussorgsky, Yermolova, “The Lacemaker”.",
        style: "Strong silhouettes, restrained palettes and hands painted with as much care as faces.",
        study: ["Copy one in pencil as a value study before trying colour", "Compare how each painter handles the edge between figure and ground"],
        practice: { label: "Russian masters in the library", q: "russian-masters" },
      },
    ],
  },
  {
    id: "indian",
    title: "Indian photographers and painters",
    intro: "Documentary, colour, fashion and court portraiture from India.",
    people: [
      {
        name: "Raghu Rai",
        origin: "India · Magnum Photos",
        known: "Decades of documentary photography of India, including portraits of Mother Teresa and Indira Gandhi.",
        style: "Layered black-and-white frames with several things happening at once, anchored by one strong face or gesture.",
        study: ["Find the anchor figure, then see how the secondary figures frame it", "Practise crowded scenes as simple light and dark masses"],
        link: find("Raghu Rai Magnum"),
        practice: { label: "Monochrome India references", q: "sadhu" },
      },
      {
        name: "Raghubir Singh",
        origin: "India (1942–1999)",
        known: "A pioneer of colour street photography in India.",
        style: "Dense, colourful street scenes where colour, not light and shade, organises the picture.",
        study: ["Map a picture by colour patches before values", "Notice how figures are cut by the frame edge"],
        link: find("Raghubir Singh colour"),
      },
      {
        name: "Dayanita Singh",
        origin: "New Delhi, India",
        known: "Black-and-white portraits and photo-books such as “Myself Mona Ahmed”.",
        style: "Quiet interiors, available light and sitters shown in their own rooms.",
        study: ["Draw the room first, then the person", "Study how window light falls across furniture and figure alike"],
        link: find("Dayanita Singh"),
      },
      {
        name: "Prabuddha Dasgupta",
        origin: "India (1956–2012)",
        known: "Black-and-white fashion and fine-art photography.",
        style: "Grainy, intimate monochrome with strong shapes and soft focus.",
        study: ["Reduce a figure to three values", "Let edges dissolve where tone matches the background"],
        link: find("Prabuddha Dasgupta"),
      },
      {
        name: "Rohit Chawla",
        origin: "India",
        known: "Conceptual portrait series, including photographic re-creations of Raja Ravi Varma paintings.",
        style: "Painting-inspired staging: pose, costume and light borrowed from art history.",
        study: ["Compare a re-creation with its source painting", "Try the reverse: paint from a photograph using Ravi Varma's palette"],
        link: find("Rohit Chawla Raja Ravi Varma"),
      },
      {
        name: "Homai Vyarawalla",
        origin: "India (1913–2012)",
        known: "India's first woman photojournalist.",
        style: "Clear, well-timed black-and-white press photographs of public life.",
        study: ["Study group poses and how people stand when they are not posing"],
        link: find("Homai Vyarawalla"),
      },
      {
        name: "Lala Deen Dayal",
        origin: "India (1844–1905)",
        known: "Court photographer to the Nizam of Hyderabad.",
        style: "Formal 19th-century studio and court portraits with elaborate dress.",
        study: ["Good source for seated formal poses, turbans and jewelry"],
        practice: { label: "Indian masters in the library", q: "indian-masters" },
      },
      {
        name: "Raja Ravi Varma",
        origin: "India (1848–1906)",
        known: "Paintings that joined Indian subjects with European oil technique.",
        style: "Idealised figures, glowing saris and gold jewelry in soft, directional light.",
        study: ["Trace the sari's border to understand the drape", "Note how jewelry is painted as a few bright touches"],
        practice: { label: "Ravi Varma in the library", q: "ravi-varma" },
      },
    ],
  },
];
