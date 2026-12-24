/** Drafts for the first four study sets: hands, expressions, two people and places. See study-set-seeds.ts. */
export type StudyDraft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  credit: string;
  creditUrl: string | null;
  /** Shot, angle, lighting, difficulty. */
  view: [
    "close-up" | "head-shoulders" | "half-body" | "full-body" | "scene",
    "front" | "three-quarter" | "profile" | "lost-profile",
    "rembrandt" | "split" | "window" | "hard-sun" | "golden-hour" | "soft-studio" | "dramatic" | "warm-ambient",
    "beginner" | "intermediate" | "advanced",
  ];
  /** Leave out for places and mixed pairs. "none" for children, and where the picture doesn't show it. */
  who?: ["man" | "woman" | "none", "child" | "young-adult" | "adult" | "senior"];
  category?: "figure";
  /** Black and white, so pencil only. */
  mono?: boolean;
  featured?: boolean;
  tags: string[];
  focus: string;
  landmarks: string[];
};

export const pexels = (id: string) => ({
  file: `px-${id}.jpg`,
  credit: "Pexels contributor · Pexels (Pexels License)",
  creditUrl: `https://www.pexels.com/photo/${id}/`,
});

export const generated = (name: string) => ({
  file: `study-${name}.jpg`,
  credit: "Graphite & Wash study model (AI-generated)",
  creditUrl: null,
});

export const hands: StudyDraft[] = [
  {
    slug: "hand-open-palm-spread", title: "Open Palm, Fingers Spread", ...pexels("1257770"), featured: true, who: ["man", "adult"],
    description: "A bare forearm reaches in from the right and opens its palm to us, fingers spread and thumb up, on a pale wall.",
    view: ["close-up", "front", "soft-studio", "beginner"], tags: ["palm", "open-hand", "forearm", "plain-background"],
    focus: "Draw the palm as one square block before any finger. The base of the thumb is a separate wedge stuck to its side.",
    landmarks: ["The fingers spread from the wrist like the ribs of a fan", "The middle finger reaches furthest", "The thumb leaves from low on the palm, close to the wrist"],
  },
  {
    slug: "hand-flat-palm-offering", title: "Flat Palm, Side View", ...pexels("6801189"), who: ["none", "adult"],
    description: "A hand held out flat, palm up, seen from the side against plain beige.",
    view: ["close-up", "profile", "soft-studio", "beginner"], tags: ["palm-up", "side-view", "plain-background"],
    focus: "From the side a hand is a thin wedge: thick at the heel, thin at the fingertips. Get that taper first.",
    landmarks: ["The heel of the hand is the thickest part", "The fingers overlap, so you see mostly one", "The wrist is narrower than the heel of the hand"],
  },
  {
    slug: "hand-raised-relaxed", title: "Raised Hand, Soft Fingers", ...pexels("8753714"), who: ["none", "young-adult"],
    description: "A long pale forearm rises into a relaxed hand, each finger bent a little differently.",
    view: ["close-up", "three-quarter", "window", "beginner"], tags: ["relaxed-hand", "forearm", "gesture", "plain-background"],
    focus: "One curve runs from the forearm through the wrist to the fingertips. Draw it in a single stroke and hang the hand on it.",
    landmarks: ["The wrist is the narrowest point", "The fingers step back in order, each at its own angle", "The knuckles lie on an arc, never a straight line"],
  },
  {
    slug: "hand-crossed-wrists", title: "Crossed Wrists, Hands Open", ...pexels("8092708"), featured: true, who: ["none", "young-adult"],
    description: "Two raised arms cross at the wrists and the hands open outwards like a flower.",
    view: ["close-up", "front", "soft-studio", "advanced"], tags: ["two-hands", "gesture", "overlap", "plain-background"],
    focus: "Treat both hands as one shape first and copy its outline. Then decide which wrist is in front.",
    landmarks: ["The arms make a narrow X that crosses at the wrists", "The front wrist hides part of the back one", "The fingertips spread wider than both forearms together"],
  },
  {
    slug: "hand-index-raised", title: "One Finger Up", ...pexels("9017408"), who: ["none", "young-adult"],
    description: "A hand points straight up against pale blue, with the other fingers folded down.",
    view: ["close-up", "front", "soft-studio", "beginner"], tags: ["pointing", "folded-fingers", "plain-background", "gesture"],
    focus: "The folded fingers make one rounded box. Draw the box, add the thumb, then stand the index finger on top.",
    landmarks: ["The index finger continues the line of the forearm", "The thumb closes against the folded fingers", "The raised finger is about as long as the folded fist is tall"],
  },
  {
    slug: "hand-palms-pressed", title: "Palms Together on Black", ...pexels("16986214"), featured: true, mono: true, who: ["none", "adult"],
    description: "Two hands press together, fingers up, lit against pure black.",
    view: ["close-up", "profile", "dramatic", "intermediate"], tags: ["namaste", "prayer", "two-hands", "black-background"],
    focus: "The pair makes a tall pointed arch. Shade the black outside it first and let the hands appear as the paper that is left.",
    landmarks: ["The fingertips meet at the top of a narrow triangle", "The wrists swing outwards at the base", "The gap between the palms is the darkest line inside the shape"],
  },
  {
    slug: "hand-old-hands-crossed", title: "Old Hands, One Over the Other", ...pexels("7785175"), featured: true, mono: true, who: ["none", "senior"],
    description: "A very old hand folds over the other in hard side light that catches every wrinkle.",
    view: ["close-up", "three-quarter", "dramatic", "advanced"], tags: ["old-hands", "wrinkles", "texture", "two-hands"],
    focus: "Wrinkles wrap round the finger like rings on a tube. Place the big light and dark sides first, then add them.",
    landmarks: ["The upper fingers hang down in almost parallel bars", "The wrinkles bunch at each joint and stretch smooth between them", "The lower hand points to the left, across the upper one"],
  },
  {
    slug: "hand-working-hands-dark", title: "Resting Hands, Deep Skin", ...pexels("16801876"), featured: true, mono: true, who: ["man", "adult"],
    description: "A man's crossed hands hang relaxed, with small bright lights along the knuckles and nails.",
    view: ["close-up", "front", "dramatic", "advanced"], tags: ["deep-skin-tone", "relaxed-hand", "two-hands", "knuckles"],
    focus: "On dark skin the form is in the highlights. Lay an even dark tone, then lift the lights along each finger with an eraser.",
    landmarks: ["The upper hand crosses the lower one near the wrist", "The fingers fan out and hang down", "The highlights break at every joint"],
  },
  {
    slug: "hand-clasped-ring", title: "Clasped Hands with a Ring", ...pexels("4588211"), who: ["none", "senior"],
    description: "Interlocked older hands with a jewelled ring rise out of a dark background.",
    view: ["close-up", "three-quarter", "dramatic", "advanced"], tags: ["old-hands", "clasped", "ring", "two-hands", "dark-background"],
    focus: "Interlocked fingers are hard to count. Draw the row of knuckles as one zigzag, then follow each finger down from its knuckle.",
    landmarks: ["The fingers alternate, one from each hand", "The wrist comes in from the lower right", "The ring wraps round the finger, so its band is a curve"],
  },
  {
    slug: "hand-gentle-touch", title: "One Hand Resting on Another", ...pexels("4588209"), who: ["none", "senior"],
    description: "An older hand with gold rings lies lightly across the back of the other, on black.",
    view: ["close-up", "three-quarter", "dramatic", "intermediate"], tags: ["old-hands", "ring", "veins", "two-hands", "dark-background"],
    focus: "The veins are soft ridges, not lines. Shade the side away from the light and leave the other side alone.",
    landmarks: ["The lower fingers point down to the left", "The top hand rises like a low hill at the knuckles", "The dark cuff ends the wrist with a hard edge"],
  },
  {
    slug: "hand-hanging-checked-cuff", title: "Hanging Hand, Checked Cuff", ...pexels("9964646"), who: ["man", "senior"],
    description: "An older man's hand hangs half closed beside his jeans, below a blue checked cuff.",
    view: ["close-up", "three-quarter", "window", "intermediate"], tags: ["old-hands", "relaxed-hand", "veins", "cuff", "denim"],
    focus: "This is how a hand hangs when nobody poses it: half closed. Learn this shape for standing figures.",
    landmarks: ["The thumb points across the jeans", "The fingers curl under and mostly hide", "The skin is redder over the knuckles than on the back of the hand"],
  },
  {
    slug: "hand-pencil-drawing", title: "Hand Drawing with a Pencil", ...pexels("20849324"), featured: true, who: ["none", "young-adult"],
    description: "Fingers hold a pencil near its point above a line drawing on tilted paper.",
    view: ["close-up", "three-quarter", "warm-ambient", "intermediate"], tags: ["holding", "pencil-grip", "tools", "warm-cool"],
    focus: "Draw the pencil first as one straight line. The fingers then have something to wrap round.",
    landmarks: ["The thumb and index finger meet close to the point", "The bent index knuckle is the highest point", "The other fingers tuck in below the pencil"],
  },
  {
    slug: "hand-amber-cup", title: "Amber Cup in Sunlight", ...pexels("19499144"), who: ["woman", "young-adult"],
    description: "Two hands in full white sleeves hold a glowing amber cup and saucer in patchy sun.",
    view: ["close-up", "front", "hard-sun", "intermediate"], tags: ["holding", "tea", "glass", "white-sleeves", "two-hands"],
    focus: "The cup is the brightest colour and everything round it is pale. Keep the sleeves almost empty.",
    landmarks: ["One hand steadies the cup while the other holds the saucer", "The sleeves end in loose, wide cuffs", "The cup sits a little above the middle of the picture"],
  },
  {
    slug: "hand-tea-cup-handle", title: "Holding a Tea Cup by the Handle", ...pexels("1373916"), who: ["none", "young-adult"],
    description: "A hand with a thin ring reaches in from the left and lifts a full cup of tea.",
    view: ["close-up", "three-quarter", "window", "intermediate"], tags: ["holding", "tea", "ring", "ellipse"],
    focus: "Check the ellipse of the cup before the hand. If the cup tilts wrongly, the grip never looks right.",
    landmarks: ["The thumb presses on top of the handle", "The fingers stack below it, one behind another", "The tea surface is a second ellipse inside the rim"],
  },
  {
    slug: "hand-green-mug", title: "Two Hands Round a Green Mug", ...pexels("8330383"), who: ["none", "young-adult"],
    description: "Both hands wrap a round green mug of lemon tea, seen from above.",
    view: ["close-up", "front", "soft-studio", "beginner"], tags: ["holding", "tea", "two-hands", "ellipse", "green"],
    focus: "Both hands follow the curve of the mug. Draw the mug complete, then wrap the fingers round it.",
    landmarks: ["The two hands mirror each other round the mug", "The fingers come together under its front", "The rim is a wide ellipse because we look down on it"],
  },
  {
    slug: "hand-piano-from-above", title: "Piano Hands from Above", ...pexels("1246437"), who: ["none", "young-adult"],
    description: "Two hands press the keys of a red-brown upright piano, seen from above.",
    view: ["close-up", "three-quarter", "warm-ambient", "intermediate"], tags: ["piano", "music", "two-hands", "perspective"],
    focus: "The keys are ready-made perspective lines. Use them to check the angle of each finger.",
    landmarks: ["The arms come in from the left edge, one above the other", "The fingers curve and only the tips touch", "The black keys come in groups of two and three"],
  },
  {
    slug: "hand-piano-dark-keys", title: "One Hand on Dark Keys", ...pexels("10252595"), who: ["man", "adult"],
    description: "A long hand spreads across the keys in low brown light, with sheet music above.",
    view: ["close-up", "three-quarter", "window", "advanced"], tags: ["piano", "music", "low-key", "tendons"],
    focus: "The hand is a bridge: high at the knuckles, low at the wrist and the fingertips. Shade the space under it.",
    landmarks: ["The tendons fan from the wrist to each knuckle", "The fingers spread wide over several keys", "The keys lean across the picture as one diagonal band"],
  },
  {
    slug: "hand-potter-narrow-neck", title: "Potter Closing a Narrow Neck", ...pexels("40895363"), who: ["none", "adult"],
    description: "Two clay-covered hands hold the neck of a small pot on the wheel, seen from above.",
    view: ["close-up", "three-quarter", "window", "advanced"], tags: ["pottery", "craft", "two-hands", "clay", "ellipse"],
    focus: "The hands come from two sides and meet at the pot. Place the small dark opening first and measure both hands from it.",
    landmarks: ["One forearm comes from the top, the other from the right", "The fingers follow the round shape of the pot", "The wheel is a wide ellipse behind everything"],
  },
  {
    slug: "hand-potter-cylinder", title: "Clay Hands on a Cylinder", ...pexels("38737322"), featured: true, who: ["none", "adult"],
    description: "Hands thick with golden clay raise a cylinder, one inside and one outside the wall.",
    view: ["close-up", "profile", "warm-ambient", "advanced"], tags: ["pottery", "craft", "two-hands", "clay", "texture"],
    focus: "Clay hides the small forms, so only the big planes are left. Draw each hand as a glove made of blocks.",
    landmarks: ["The upper index finger points out over the rim", "The lower hand is flat and supports the wall from outside", "The throwing lines on the pot are level ellipses"],
  },
  {
    slug: "hand-potter-bowl", title: "Shaping a Bowl", ...pexels("9304550"), who: ["none", "adult"],
    description: "One hand dips over the rim of a wide bowl while the other steadies it from below.",
    view: ["close-up", "three-quarter", "window", "intermediate"], tags: ["pottery", "craft", "two-hands", "clay", "ellipse"],
    focus: "The top hand bends sharply at the wrist. Mark that corner first: it tells the whole action.",
    landmarks: ["The upper fingers point down to the bowl", "The lower hand lies almost level under the curve", "Bowl rim and wheel edge are two ellipses with nearly the same tilt"],
  },
];

export const expressions: StudyDraft[] = [
  {
    slug: "expression-rage-close", title: "Rage, Very Close", ...pexels("5089721"), featured: true, mono: true, who: ["man", "adult"],
    description: "A bearded man shouts at us with glaring eyes and a pulled-down brow, in black and white.",
    view: ["close-up", "three-quarter", "dramatic", "advanced"], tags: ["anger", "shouting", "beard", "open-mouth", "frown"],
    focus: "Anger pulls the brows down and together. Place that dark V first; the eyes sit right under it.",
    landmarks: ["The brows press on the upper lids", "The folds run from the nose wings round the open mouth", "The upper lip lifts and squares off to show the teeth"],
  },
  {
    slug: "expression-shout-profile", title: "Shout in Profile", ...pexels("31750370"), mono: true, who: ["man", "adult"],
    description: "A man with short hair yells to the left in a dark top against white.",
    view: ["half-body", "profile", "soft-studio", "intermediate"], tags: ["anger", "shouting", "beard", "open-mouth", "white-background"],
    focus: "In a shout the whole jaw swings down from a hinge in front of the ear. Lower the chin, don't just open the lips.",
    landmarks: ["The jaw drops and the face gets longer", "The head pushes forward of the shoulders", "The cheek folds into one deep line beside the mouth"],
  },
  {
    slug: "expression-fear-man", title: "Fear and Pleading", ...pexels("15944549"), featured: true, mono: true, who: ["man", "adult"],
    description: "A man with a moustache and goatee cries out, brows lifted in the middle and forehead creased.",
    view: ["head-shoulders", "front", "soft-studio", "advanced"], tags: ["fear", "distress", "open-mouth", "wrinkles", "goatee"],
    focus: "In fear the inner ends of the brows go up. That one slope is the difference between this face and an angry one.",
    landmarks: ["The brows make a roof shape over the nose", "Creases cross the middle of the forehead", "The mouth corners pull sideways and down"],
  },
  {
    slug: "expression-startled-side-look", title: "Startled Side Look", ...pexels("3958832"), who: ["woman", "young-adult"],
    description: "A woman with big dark curls turns her head and stares at something out of the picture, lips apart.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["surprise", "curly-hair", "looking-away", "red-lips"],
    focus: "The surprise is quiet here: open lips and lifted lids. Keep both small, or it turns into a cartoon.",
    landmarks: ["The head turns away while the shoulders stay towards us", "The parted lips are the darkest small shape in the face", "The curls make one round mass, much wider than the face"],
  },
  {
    slug: "expression-shock-hand-cheek", title: "Shock, Hand on Cheek", ...pexels("15396983"), featured: true, who: ["woman", "young-adult"],
    description: "Pale eyes open wide and red lips part as a woman presses one hand to her face.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["surprise", "shock", "hands", "red-lips", "dark-hair"],
    focus: "The eyes are the target. Leave a little white round each iris and keep everything else quieter.",
    landmarks: ["The fingers point up towards one eye", "The mouth is a tall oval, not a wide one", "The hair covers one side of the face"],
  },
  {
    slug: "expression-astonished-hands-up", title: "Astonished, Hands Up", ...pexels("6605132"), who: ["woman", "adult"],
    description: "A woman holds both open hands beside her face with raised brows and a wide-open mouth, on black.",
    view: ["head-shoulders", "front", "soft-studio", "advanced"], tags: ["surprise", "shock", "hands", "open-mouth", "dark-background"],
    focus: "Hands and face say the same thing. Block in three shapes, two hands and a head, before any feature.",
    landmarks: ["Each hand is nearly as tall as the face", "One brow climbs higher than the other", "The fingers spread like rays away from the head"],
  },
  {
    slug: "expression-delighted-surprise", title: "Delighted Surprise", ...pexels("10855248"), who: ["woman", "young-adult"],
    description: "A tilted close crop of a smiling, open-mouthed woman with a chunky silver earring.",
    view: ["close-up", "three-quarter", "soft-studio", "intermediate"], tags: ["surprise", "joy", "open-mouth", "earring", "tilted-head"],
    focus: "This is a smile and a gasp together. The cheeks go up even though the mouth is open.",
    landmarks: ["The head tilts, so the eye line runs downhill", "The upper teeth show at the top of the open mouth", "The lids open wide without pulling the brows together"],
  },
  {
    slug: "expression-quiet-tear", title: "A Quiet Tear", ...pexels("8963516"), featured: true, who: ["man", "young-adult"],
    description: "A man lowers his eyes, with a wet line down one cheek, in soft outdoor light.",
    view: ["close-up", "front", "window", "intermediate"], tags: ["sadness", "tear", "eyes-closed", "natural-light"],
    focus: "Almost nothing moves in this face. The feeling comes from the lowered lids and one small wet highlight.",
    landmarks: ["The upper lids come down to meet the lower ones", "The mouth is closed and level", "The tear follows the round of the cheek, so its path is a curve"],
  },
  {
    slug: "expression-weeping-hand-face", title: "Weeping Behind a Hand", ...pexels("4584163"), featured: true, who: ["man", "adult"],
    description: "A man in a blue denim shirt cries openly, one hand covering part of his face.",
    view: ["head-shoulders", "front", "soft-studio", "advanced"], tags: ["sadness", "grief", "crying", "hands", "denim"],
    focus: "Crying squeezes the features towards the middle. Shorten the space between brow and cheek until the eye is only a fold.",
    landmarks: ["The visible eye closes to a crease", "The mouth corners pull down and the chin bunches", "The fingers cover one eye and rest on the forehead"],
  },
  {
    slug: "expression-disbelief-hands-head", title: "Disbelief, Hands on Head", ...pexels("13581712"), who: ["man", "young-adult"],
    description: "A bearded man in a cream jumper grabs his head with both hands and gasps.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["surprise", "shock", "hands", "beard", "deep-skin-tone"],
    focus: "The arms make a diamond round the head. Draw the two empty triangles between arm and face to get it right.",
    landmarks: ["The elbows point out to the sides, below the hands", "The dark open mouth sits inside the dark beard", "The sleeves bunch at the elbow and stretch over the upper arm"],
  },
  {
    slug: "expression-alarm-hands-cheeks", title: "Alarm, Hands on Cheeks", ...pexels("13529141"), who: ["man", "young-adult"],
    description: "A bearded man in a cream jumper presses his hands to his cheeks and stares to one side.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["fear", "worry", "hands", "beard", "deep-skin-tone"],
    focus: "Compare this with \"Disbelief, Hands on Head\". The arms close in and the body gets smaller: that reads as fear.",
    landmarks: ["The elbows tuck in against the chest", "The gaze goes out of the picture to the left", "The hands frame the open mouth"],
  },
  {
    slug: "expression-amazed-plaid", title: "Amazed in a Plaid Shirt", ...pexels("15835599"), who: ["man", "young-adult"],
    description: "A man in a red plaid shirt holds the back of his head, brows high and mouth round.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["surprise", "shock", "hands", "beard", "plaid"],
    focus: "The plaid is a free map of the body. Let its lines bend round the chest and arms.",
    landmarks: ["The elbows open wide on both sides", "The brows lift and leave more room above the eyes", "The lips push forward into a small O"],
  },
];

export const pairs: StudyDraft[] = [
  {
    slug: "pair-mother-sleeping-baby", title: "Mother and Sleeping Baby", ...generated("mother-baby"), featured: true, who: ["woman", "adult"],
    description: "A mother in a mustard sari sits by a barred window and rests her face against her sleeping baby.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["mother-and-child", "baby", "sari", "seated", "embrace"],
    focus: "Two heads, one shape. Draw the mother's head, the baby and both arms as a single oval, then divide it.",
    landmarks: ["Her face touches the top of the baby's head", "One hand holds the head, the other the weight", "The sari falls from the knees in long folds"],
  },
  {
    slug: "pair-grandfather-storybook", title: "Grandfather and the Storybook", ...generated("grandfather-book"), featured: true, who: ["man", "senior"],
    description: "An old man in white and his grandson share a picture book on a rope bed outside a mud-walled house.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["grandfather", "child", "reading", "seated", "charpai", "older-figure"],
    focus: "Both look at the same page, so both gazes meet there. Draw the two lines of sight before the faces.",
    landmarks: ["The top of the boy's head is about level with the man's nose", "The book is where the hands gather", "The rope bed gives you one long level line"],
  },
  {
    slug: "pair-tango-dip-red", title: "Tango Dip in Red", ...pexels("7070225"), featured: true,
    description: "A man in black supports a woman in a red dress who bends back until her hair hangs free.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: ["dance", "tango", "red-dress", "gesture", "couple"],
    focus: "Her body is one long arc from foot to head. Draw it in a single stroke, then stand him beside it as the support.",
    landmarks: ["Her head hangs far to the right of her feet", "His legs step wide to hold both weights", "Their joined hands sit above the top of her arc"],
  },
  {
    slug: "pair-tango-spotlight", title: "Tango in the Spotlight", ...pexels("13945027"),
    description: "Two dancers in black lunge together on a wooden floor, lit from one side.",
    view: ["full-body", "profile", "dramatic", "advanced"], tags: ["dance", "tango", "low-key", "gesture", "couple"],
    focus: "His suit sinks into the black. Draw only the edges the light touches and let the rest be missing.",
    landmarks: ["Her back leg and their raised arms make one long diagonal", "The heads almost touch", "Their joined hands are the highest point"],
  },
  {
    slug: "pair-tango-arcade", title: "Tango Under the Arches", ...pexels("18812923"),
    description: "A couple hold a low tango pose in a sunlit stone arcade, her leg hooked over his.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["dance", "tango", "architecture", "perspective", "couple"],
    focus: "The arches shrink towards one point. Find it first, then place the dancers against the lines.",
    landmarks: ["They stand in the lower two thirds of the picture", "His back leg stretches out behind him to the right", "The paving lines run to the same point as the arches"],
  },
  {
    slug: "pair-lake-sunset-embrace", title: "Embrace by the Lake", ...pexels("8795806"), who: ["none", "senior"],
    description: "An older couple hold each other beside still water with the low sun behind them.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["embrace", "older-figure", "couple", "backlight", "water"],
    focus: "The sun is behind them, so their hair is the brightest edge and their faces stay in soft shadow.",
    landmarks: ["The top of her head reaches about to his mouth", "Both faces turn in towards each other", "Her hand rests high on his chest"],
  },
  {
    slug: "pair-snow-coat-embrace", title: "Warm Coats, White Snow", ...pexels("7243369"), featured: true, who: ["none", "senior"],
    description: "A bearded man in a dark coat wraps his arms round a smiling woman with a yellow scarf, on snow.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["embrace", "older-figure", "couple", "winter", "beard"],
    focus: "Three big shapes: dark coat, yellow scarf, white ground. If those three read, the picture is nearly done.",
    landmarks: ["Her head tucks in beside his beard", "His arm crosses her front as one dark band", "White hair against a pale sky: that edge can vanish"],
  },
  {
    slug: "pair-slow-dance-dim", title: "Slow Dance in a Dim Room", ...pexels("6848336"), featured: true, who: ["none", "senior"],
    description: "A white-haired couple hold each other close in a dark room with one small lamp.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["embrace", "dance", "older-figure", "couple", "low-key"],
    focus: "The hair, hands and his sleeve are the only real lights. Put every other shape into one connected dark.",
    landmarks: ["Her head rests against his chest, her face towards us", "His chin lifts above her hair", "The hands across each back show how tight the hug is"],
  },
  {
    slug: "pair-sofa-conversation", title: "Friends on the Sofa", ...pexels("7490944"), who: ["woman", "young-adult"],
    description: "Two women turn towards each other on a grey sofa and talk in a bright room.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["friends", "conversation", "seated", "interior", "deep-skin-tone"],
    focus: "The empty space between them is what makes it a conversation. Measure that gap before you draw either woman.",
    landmarks: ["The two bodies turn in towards each other", "One head sits a little higher than the other", "The sofa back runs level behind both"],
  },
  {
    slug: "pair-laughing-over-drinks", title: "Laughing Over Drinks", ...pexels("12676029"), who: ["woman", "adult"],
    description: "Two friends lean over a table and laugh, one in blue and one in zebra print.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["friends", "laughing", "table", "stripes", "sunglasses"],
    focus: "Both heads tip down to the table. Copy the two tilts exactly and the laugh is there.",
    landmarks: ["One hand props a chin", "The eyes close to curves above lifted cheeks", "The stripes bend over the shoulder and show its shape"],
  },
];

export const places: StudyDraft[] = [
  {
    slug: "place-bihar-courtyard", title: "Village Courtyard, Bihar", ...generated("bihar-courtyard"), featured: true,
    description: "A swept earth courtyard with painted mud walls, a tiled veranda, a rope bed and a tulsi plant on its platform.",
    view: ["scene", "front", "golden-hour", "intermediate"], tags: ["bihar", "india", "village", "courtyard", "tulsi", "charpai"],
    focus: "The ground is a stage: plain and light. Keep it empty so a seated or standing figure can go there later.",
    landmarks: ["The roof edge and the wall base lean towards one point", "The posts divide the veranda into bays", "The rope bed is a little below knee height, so use it for scale"],
  },
  {
    slug: "place-market-lane", title: "Vegetable Market at Dawn", ...generated("market-lane"), featured: true,
    description: "A wet market lane runs between heaps of tomatoes, aubergines and chillies under striped cloth, with nobody there yet.",
    view: ["scene", "front", "warm-ambient", "advanced"], tags: ["india", "market", "vegetables", "perspective", "wet-street", "marigold"],
    focus: "Everything points at the light at the end. Find that point and rule four lines from it before drawing one vegetable.",
    landmarks: ["The horizon is at the bright end of the lane", "The awnings make a dark roof that frames the light", "The wet stones repeat the light as an upright stripe"],
  },
  {
    slug: "place-varanasi-boats", title: "Boats at the Ghat, Varanasi", ...pexels("16747080"), featured: true,
    description: "Painted wooden boats float in dark green water below the steps and towers of Varanasi.",
    view: ["scene", "three-quarter", "golden-hour", "advanced"], tags: ["india", "varanasi", "ghat", "river", "boats", "reflections"],
    focus: "The boats are pointed ovals that get flatter with distance. Draw the nearest one well and simplify the rest.",
    landmarks: ["The river bank runs back along the left side", "The buildings lose detail towards the horizon", "Each reflection drops straight down, whatever the boat's angle"],
  },
  {
    slug: "place-varanasi-yellow-boat", title: "Yellow Boat, River Steps", ...pexels("39121734"),
    description: "Bright yellow boats rest by a busy river bank under trees and old towers.",
    view: ["scene", "front", "golden-hour", "advanced"], tags: ["india", "varanasi", "ghat", "river", "boats", "yellow"],
    focus: "Stack the picture in level bands: water, boats, steps, buildings, sky. Give each band one main value.",
    landmarks: ["The waterline is the longest level line", "The round tower is the tallest shape on the left", "The yellow boat is the strongest colour, so place it with care"],
  },
  {
    slug: "place-haveli-through-arch", title: "Carved Haveli Through an Arch", ...pexels("37415403"), featured: true,
    description: "Balconies of carved sandstone glow beyond a dark archway.",
    view: ["scene", "three-quarter", "window", "advanced"], tags: ["india", "haveli", "carving", "frame", "balcony", "architecture"],
    focus: "The dark arch does half the work. Make it one flat tone and the carving behind will glow without much detail.",
    landmarks: ["The arch frames the view on both sides", "The balconies sit in levels, one above another", "The carving repeats, so draw one unit and hint at the rest"],
  },
  {
    slug: "place-yellow-palace-courtyard", title: "Yellow Palace Courtyard", ...pexels("36562003"),
    description: "Rows of arches surround a black-and-white checked floor, seen from an upper corner.",
    view: ["scene", "three-quarter", "hard-sun", "advanced"], tags: ["india", "palace", "courtyard", "arches", "checkerboard", "high-view"],
    focus: "The checked floor is a perspective grid already drawn for you. Use it to place anything standing in the court.",
    landmarks: ["Both walls meet in the far corner", "The arches get narrower towards that corner", "We look down, so the floor fills the lower part"],
  },
  {
    slug: "place-sandstone-gateway", title: "Courtyard Seen from the Gate", ...pexels("39141927"), featured: true,
    description: "A pointed arch in shadow opens on a wide pink sandstone courtyard and a big cloudy sky.",
    view: ["scene", "front", "window", "beginner"], tags: ["india", "courtyard", "arch", "frame", "sky", "symmetry"],
    focus: "Only three values: black arch, mid stone, light sky. A good first background, because it works even with no detail.",
    landmarks: ["The arch is almost symmetrical about a centre line", "The side walls slope down to a low horizon", "The sky takes up more than half of the opening"],
  },
  {
    slug: "place-sunlit-lounge-window", title: "Armchairs by a Tall Window", ...pexels("26932519"),
    description: "Two soft armchairs and a small table stand by tall windows, with sun lying across the floor.",
    view: ["scene", "front", "hard-sun", "intermediate"], tags: ["interior", "window-seat", "armchair", "sunlight", "window-shadows"],
    focus: "The sun patches on the floor follow the window's perspective. Copy their slant and the room gets its light.",
    landmarks: ["The window bars give you true uprights", "The chairs are two boxes on either side of the table", "The seats are the right height for a sitting figure"],
  },
  {
    slug: "place-leather-chair-evening", title: "Leather Chair, Evening Sun", ...pexels("34018950"),
    description: "A round leather armchair with one cushion sits below a lamp while low sun streaks the wall.",
    view: ["scene", "three-quarter", "golden-hour", "beginner"], tags: ["interior", "window-seat", "armchair", "sunlight", "leather"],
    focus: "One chair, one light. Draw the chair as a box with rounded corners, then the streaks of sun over the wall.",
    landmarks: ["The seat front is the nearest edge", "The arms wrap round in one curve", "The light patches slope across the wall"],
  },
  {
    slug: "place-forest-window-chair", title: "Reading Chair, Forest Window", ...pexels("9220873"), featured: true,
    description: "A dark wing chair and a tripod lamp stand in a wooden corner beside a tall view of pines.",
    view: ["scene", "three-quarter", "hard-sun", "intermediate"], tags: ["interior", "window-seat", "armchair", "forest", "cast-shadow"],
    focus: "The dark chair stands against the bright window. Get that contrast right and the trees need only a few pale stripes.",
    landmarks: ["The corner of the room is the main upright", "The lamp's three legs land on an ellipse", "The boards on the wall and floor give you the perspective"],
  },
];
