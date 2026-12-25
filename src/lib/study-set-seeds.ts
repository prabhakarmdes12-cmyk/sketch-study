import dims from "./ref-dims.json";
import { pickedFigures, pickedHands, pickedPlaces } from "./art-director-seeds";
import { lightAndPose } from "./light-seeds";
import { everyAge, muses } from "./muse-seeds";
import { myths } from "./myth-seeds";
import { paintingAges } from "./painting-age-seeds";
import { masterworks } from "./masterworks-seeds";
import { fromLife } from "./from-life-seeds";
import { rajasthan } from "./rajasthan-seeds";
import { elodie } from "./elodie-seeds";
import { juno } from "./juno-seeds";
import { rareAnimals } from "./rare-animal-seeds";
import { tribes } from "./tribe-seeds";
import { vesna } from "./vesna-seeds";
import { expressions, generated, hands, pairs, pexels, places, type StudyDraft } from "./study-set-drafts";
import { onePerson, ordinaryFaces } from "./ordinary-face-drafts";
import { defaultNotes } from "./taxonomy";

/**
 * Study sets: references that fill the thin parts of the library. Hands, strong
 * expressions, two people, places, Rembrandt and split light, older figures, heads turned
 * away, action, one person from several angles, and ordinary faces. Most are photographs under the Pexels License, three are paintings by
 * Rembrandt, and ten were generated for subjects no free photo covered well.
 */
const met = (id: string) => ({
  file: `met-${id}.jpg`,
  credit: "The Metropolitan Museum of Art · Rembrandt van Rijn (Open Access, CC0)",
  creditUrl: `https://www.metmuseum.org/art/collection/search/${id}`,
});

const rembrandt: StudyDraft[] = [
  {
    slug: "rembrandt-man-with-ruff-1632", title: "Man with a White Ruff, 1632", ...met("437387"), featured: true, who: ["man", "adult"],
    description: "Rembrandt's oval portrait of a man in black with a crisp white ruff.",
    view: ["half-body", "three-quarter", "rembrandt", "advanced"], tags: ["painting", "old-master", "ruff", "beard", "oval"],
    focus: "Here is the pattern from its own painter. Find the small patch of light on the dark cheek and the shadow all round it.",
    landmarks: ["The light patch sits under the eye on the far side", "The nose shadow runs into the cheek shadow", "The ruff is the brightest shape and sets the top of your value scale"],
  },
  {
    slug: "rembrandt-man-in-hat", title: "Man in a Broad Hat", ...met("437400"), who: ["man", "adult"],
    description: "A man in a wide black hat and white collar, painted by Rembrandt around 1655 to 1660.",
    view: ["half-body", "three-quarter", "rembrandt", "advanced"], tags: ["painting", "old-master", "hat", "low-key", "long-hair"],
    focus: "The far cheek almost disappears, so the triangle is lost. Compare it with \"Man with a White Ruff\", where it is clear.",
    landmarks: ["The nose and near cheek hold the brightest light", "The brim is a wide flat ellipse", "The white collar points up to the face"],
  },
  {
    slug: "rembrandt-self-portrait-1659", title: "Rembrandt, Self-Portrait of 1659", featured: true, who: ["man", "adult"],
    file: "rembrandt-self-1659.jpg", credit: "Rembrandt van Rijn, Self-Portrait, 1659 · Wikimedia Commons (public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Rembrandt_van_Rijn_-_Self-Portrait_(1659).jpg",
    description: "The painter looks out from under a dark beret with a creased brow, his body lost in brown shadow.",
    view: ["half-body", "three-quarter", "rembrandt", "advanced"], tags: ["painting", "old-master", "self-portrait", "beret", "wrinkles", "low-key"],
    focus: "Thick light, thin dark. Save your strongest marks for the forehead and nose, and barely touch the coat.",
    landmarks: ["The light falls from above, onto the forehead, nose and cheek", "The brows pull together into short upright creases", "The beret is one dark shape over the face"],
  },
  {
    slug: "rembrandt-light-farmer", title: "Farmer in a Cream Turban", ...generated("rembrandt-farmer"), featured: true, who: ["man", "senior"],
    description: "A weathered man with a white moustache and a cream turban, lit from the left against brown.",
    view: ["head-shoulders", "three-quarter", "rembrandt", "intermediate"], tags: ["turban", "moustache", "india", "wrinkles", "deep-skin-tone"],
    focus: "The light on the far cheek is soft, more a glow than a hard triangle. Shade round it and leave it alone.",
    landmarks: ["The nose shadow joins the shadow beside the mouth", "The turban wraps in slanting bands from the forehead", "The moustache is the brightest shape in the face"],
  },
  {
    slug: "rembrandt-light-blacksmith", title: "Blacksmith, Steady Gaze", ...generated("rembrandt-blacksmith"), featured: true, who: ["man", "adult"],
    description: "A bald man with a short beard and leather apron looks straight out, one side of his face in shadow.",
    view: ["half-body", "front", "rembrandt", "intermediate"], tags: ["deep-skin-tone", "beard", "bald", "apron", "direct-gaze"],
    focus: "On deep skin the triangle is a mid tone, not white. Compare it with the lit cheek before you decide how light to go.",
    landmarks: ["The triangle hangs below the eye on the left", "The skull has a soft highlight high on the forehead", "The beard edge follows the jaw into the shadow"],
  },
  {
    slug: "rembrandt-light-weaver", title: "Silver-Haired Weaver", ...generated("rembrandt-weaver"), featured: true, who: ["woman", "senior"],
    description: "An older woman in a maroon sari looks past us, her face lined and her silver hair tied back.",
    view: ["head-shoulders", "three-quarter", "rembrandt", "advanced"], tags: ["sari", "india", "silver-hair", "nose-ring", "wrinkles"],
    focus: "The shadow side is the wide side, near to us. Find the pale patch on that cheek, then keep the wrinkles inside it soft.",
    landmarks: ["The light comes from the right, the way she looks", "The hair sweeps back over the ear", "The folds run from the nose wings to the mouth corners"],
  },
  {
    slug: "rembrandt-light-musician", title: "Musician in a Black Turtleneck", ...generated("rembrandt-musician"), who: ["man", "adult"],
    description: "A man with chin-length black hair turns towards the light on a blue-grey background.",
    view: ["head-shoulders", "three-quarter", "rembrandt", "intermediate"], tags: ["east-asian", "long-hair", "turtleneck", "cool-background"],
    focus: "The near side of the face falls into shadow except for one shape on the cheek. Draw that shape as carefully as an eye.",
    landmarks: ["The triangle narrows down towards the mouth", "The hair closes in both sides of the face", "The turtleneck and hair are the two big darks"],
  },
  {
    slug: "rembrandt-light-fisherman", title: "Red Beard and Flat Cap", ...generated("rembrandt-fisherman"), who: ["man", "adult"],
    description: "A man with a ginger beard, a wool cap and a thick jumper almost smiles.",
    view: ["head-shoulders", "front", "rembrandt", "intermediate"], tags: ["beard", "red-hair", "flat-cap", "knitwear", "smile"],
    focus: "The triangle is wide here because the light is soft. Close it with a gentle edge at the side and a firmer one by the nose.",
    landmarks: ["The cap brim drops a shadow on the forehead", "The nose shadow reaches the moustache", "The beard is redder in light and browner in shade"],
  },
];

const split: StudyDraft[] = [
  {
    slug: "split-light-red-turban", title: "Half in Light, Red Turban", ...generated("split-turban"), featured: true, who: ["man", "adult"],
    description: "A man with a curled black moustache faces us, one half of his face and turban lit and the other half black.",
    view: ["head-shoulders", "front", "split", "beginner"], tags: ["turban", "moustache", "india", "chiaroscuro", "direct-gaze"],
    focus: "This is the textbook case: the dividing line follows the centre of the face. Draw that line first and fill one side.",
    landmarks: ["The line runs down the turban, forehead, nose and chin", "It bends out at the nose and in under the lip", "The far eye is only just visible"],
  },
  {
    slug: "split-light-out-of-dark", title: "Out of the Dark", ...pexels("2819152"), featured: true, mono: true, who: ["man", "young-adult"],
    description: "Half of a young man's face comes out of violet-black, with small lights on the brow, cheek and lip.",
    view: ["close-up", "front", "split", "advanced"], tags: ["deep-skin-tone", "low-key", "lost-edges", "chiaroscuro"],
    focus: "Half the head isn't there, and it still reads as a head. Resist drawing the missing side.",
    landmarks: ["The nose is the border of the light", "The ear marks the outer edge", "The brightest marks sit round the eye and cheekbone"],
  },
  {
    slug: "split-light-wet-hair", title: "Wet Hair, Gold Light", ...pexels("30229236"), featured: true, who: ["man", "adult"],
    description: "A bearded man with dripping hair looks out from under his brow, half his face lit in gold.",
    view: ["head-shoulders", "three-quarter", "split", "advanced"], tags: ["beard", "wet-hair", "gold", "low-key", "necklace"],
    focus: "Wet skin gives small hard highlights. Put them in last, and only on the lit side.",
    landmarks: ["The dark side swallows one eye completely", "The hair hangs in separate points over the forehead", "The chain makes a second light curve down the chest"],
  },
  {
    slug: "split-light-blue-tee", title: "Blue Light, Lowered Brow", ...pexels("26698087"), who: ["man", "young-adult"],
    description: "A man in a pale blue T-shirt lowers his head and looks out from cold side light.",
    view: ["half-body", "three-quarter", "split", "intermediate"], tags: ["beard", "blue", "low-key", "direct-gaze", "cool-light"],
    focus: "The shirt is a bigger light than the face. Keep it simple, or it steals the picture.",
    landmarks: ["The head tips down, so the brows come close to the eyes", "The light stops near the bridge of the nose", "The far ear is a small separate light"],
  },
  {
    slug: "split-light-orange-black-shirt", title: "Low Sun on a Black Shirt", ...pexels("37092560"), who: ["man", "young-adult"],
    description: "Orange light cuts across a man's face and throat, and the rest is black.",
    view: ["half-body", "three-quarter", "split", "intermediate"], tags: ["beard", "orange", "black-shirt", "low-key", "black-background"],
    focus: "There is almost no middle tone. Try it as two values only: paper and your softest pencil.",
    landmarks: ["The light stays on the front of the face and throat", "The side of the head is nearly lost", "A thin line of light marks the sleeve edge"],
  },
  {
    slug: "split-light-long-beard", title: "Long Beard, Looking Aside", ...pexels("38582966"), mono: true, who: ["man", "adult"],
    description: "A man with a long black beard looks into the light, his shirt a set of thin grey folds.",
    view: ["half-body", "three-quarter", "split", "advanced"], tags: ["beard", "black-shirt", "low-key", "looking-away", "black-background"],
    focus: "The light meets the front of the face and leaves the side dark. The edge follows the cheekbone, then the beard.",
    landmarks: ["The beard is a long triangle that ends on the chest", "The shoulder slopes as one broad curve", "The shirt folds run from the shoulder to the bent elbow"],
  },
];

const older: StudyDraft[] = [
  {
    slug: "elder-seated-shawl", title: "Seated Man with a Shawl", ...pexels("7290279"), featured: true, who: ["man", "senior"],
    description: "A turbaned man sits against a stone wall with his legs folded, one hand hanging over his raised knee.",
    view: ["full-body", "front", "hard-sun", "advanced"], tags: ["turban", "seated", "shawl", "india", "drapery", "hands"],
    focus: "The pose is a wide triangle with the turban on top. Fix the three corners before the folds.",
    landmarks: ["The knees are far wider than the shoulders", "The upper hand hangs from a bent wrist on the raised knee", "The shawl wraps the neck and shoulders as one dark mass"],
  },
  {
    slug: "elder-orange-turban-smile", title: "Orange Turban, Easy Smile", ...pexels("6472469"), featured: true, who: ["man", "senior"],
    description: "A smiling man in an orange turban leans forward on his arms in front of a flaking blue wall.",
    view: ["half-body", "front", "hard-sun", "intermediate"], tags: ["turban", "smile", "india", "orange-blue", "leaning"],
    focus: "Orange against blue does the colour work. Keep the skin and shirt quiet between them.",
    landmarks: ["The head sits well right of centre", "The arms spread along the bottom edge as a base", "The smile lifts the cheeks and folds the outer eye corners"],
  },
  {
    slug: "elder-white-turban-green", title: "White Turban on Green", ...pexels("16112703"), who: ["man", "senior"],
    description: "A man in a white turban and long shirt turns his head to us in front of a leafy green hillside.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["turban", "white-beard", "india", "green-background", "standing"],
    focus: "White cloth is never plain white. Look for the green reflected into its shadows.",
    landmarks: ["The body faces sideways while the head turns to us", "The turban is wider than the face below it", "The shirt falls straight from the shoulder with few folds"],
  },
  {
    slug: "elder-yellow-sari-walk", title: "Yellow Sari, Market Walk", ...pexels("41457623"), featured: true, who: ["woman", "senior"],
    description: "A grey-haired woman in a yellow and orange sari walks through a market with a bag on her arm.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["sari", "india", "walking", "yellow", "drapery", "market"],
    focus: "The sari is one big yellow shape with an orange edge. Draw its outline, then only the folds that show the step.",
    landmarks: ["The raised hand sits level with the shoulder", "The folds pull down from the shoulder across the body", "The orange border swings out near the hem"],
  },
  {
    slug: "elder-fruit-seller", title: "Fruit Seller at Rest", ...pexels("11091391"), featured: true, who: ["man", "senior"],
    description: "A grey-haired man in pale pink sits on a crate beside a pyramid of oranges in a dark shop front.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["seated", "india", "market", "fruit", "sandals"],
    focus: "The pale figure sits against dark crates. Draw the dark behind him and he appears without an outline.",
    landmarks: ["The forearms rest across the thighs", "The knees are as high as the hips on the low seat", "The oranges stack in a triangle beside his head"],
  },
  {
    slug: "elder-park-walk-cane", title: "Park Walk with a Cane", ...pexels("18220850"), who: ["man", "senior"],
    description: "A white-bearded man in a dark suit and cap walks through a park with a long pale cane.",
    view: ["full-body", "front", "window", "intermediate"], tags: ["walking", "cane", "suit", "cap", "park", "flags"],
    focus: "The figure is small in the frame, so think silhouette: cap, jacket, two legs, one cane.",
    landmarks: ["The cane reaches out to the left and makes a third leg", "The white beard is the lightest spot against the dark suit", "The jacket is one straight dark shape"],
  },
  {
    slug: "elder-harbour-walk", title: "Harbour Walk in a Brown Coat", ...pexels("31631200"), who: ["man", "senior"],
    description: "A man in a brown coat and flat cap walks towards us across a sunny square, leaning on a stick.",
    view: ["full-body", "front", "golden-hour", "intermediate"], tags: ["walking", "cane", "coat", "flat-cap", "street"],
    focus: "A walk seen from the front is all about the feet: one is lower and larger. Place both before the legs.",
    landmarks: ["The coat ends about halfway down the figure", "The stick leans out from the hand to the ground", "The other hand comes up to hold the strap of his bag"],
  },
  {
    slug: "elder-white-hat-stroll", title: "White Hat, Side View", ...pexels("12738659"), featured: true, who: ["man", "senior"],
    description: "A man in a white hat, pale shirt and brown trousers walks past stone doorways with a cane and shoulder bag.",
    view: ["full-body", "profile", "window", "intermediate"], tags: ["walking", "cane", "hat", "bag", "street"],
    focus: "Age shows in the line of the back. Draw one curve from hat to heel and compare it with a straight pencil.",
    landmarks: ["The head sits forward of the shoulders", "The cane drops straight down below the hand", "The bag strap crosses the back as a clear diagonal"],
  },
];

const away: StudyDraft[] = [
  {
    slug: "away-hand-over-head", title: "Hand Over the Head", ...pexels("27947482"), featured: true, mono: true, category: "figure", who: ["none", "young-adult"],
    description: "Seen from behind, an arm folds over the head and the fingers press into short dark hair.",
    view: ["half-body", "lost-profile", "hard-sun", "advanced"], tags: ["back-view", "shoulder-blade", "arm", "hands", "white-background"],
    focus: "The white space inside the bent arm is a clear shape. Draw it first and the arm falls into place.",
    landmarks: ["The elbow points out to the right, level with the head", "The raised shoulder climbs towards the ear", "The bones at the base of the neck mark the centre line"],
  },
  {
    slug: "away-hands-behind-back", title: "Hands Behind the Back", ...pexels("29606418"), featured: true, mono: true, category: "figure", who: ["man", "young-adult"],
    description: "A man stands with his back to us, head bowed and hands joined at the waist.",
    view: ["half-body", "lost-profile", "dramatic", "intermediate"], tags: ["back-view", "back-muscles", "standing", "hands", "low-key"],
    focus: "The back is a wedge: wide shoulders, narrow waist. Shade the groove of the spine down its middle.",
    landmarks: ["The head drops forward, so you see mostly the neck and hair", "The elbows stick out on both sides like handles", "The hands meet just above the waistband"],
  },
  {
    slug: "away-bald-head-suit", title: "Bald Head, Dark Suit", ...pexels("31483565"), featured: true, who: ["man", "adult"],
    description: "The back of a shaved head glows softly above a thin white collar and a black jacket.",
    view: ["head-shoulders", "lost-profile", "dramatic", "beginner"], tags: ["back-view", "bald", "suit", "red-background", "low-key"],
    focus: "This is the plain egg of the skull with no hair in the way. Shade it as a ball and learn how it meets the neck.",
    landmarks: ["The ears stick out on both sides, low on the skull", "The neck is nearly as wide as the head", "The white collar is one thin curve"],
  },
  {
    slug: "away-hand-on-neck", title: "Hand on the Nape", ...pexels("7892872"), mono: true, category: "figure", who: ["man", "adult"],
    description: "A man reaches over his shoulder to touch the back of his neck, his back half lost in black.",
    view: ["half-body", "lost-profile", "dramatic", "advanced"], tags: ["back-view", "back-muscles", "shoulder-blade", "hands", "black-background"],
    focus: "The raised arm lifts one shoulder and leaves the other hanging. That difference is the whole study.",
    landmarks: ["The spine curves gently down from the neck", "The hand crosses the top of the spine", "The head almost vanishes into the dark"],
  },
  {
    slug: "away-white-shirt-shadow", title: "White Shirt and Its Shadow", ...pexels("8860349"), who: ["woman", "young-adult"],
    description: "A woman in a white shirt faces a pale wall, and her hard shadow stands beside her.",
    view: ["half-body", "lost-profile", "hard-sun", "beginner"], tags: ["back-view", "cast-shadow", "bun", "white-shirt", "plain-background"],
    focus: "The shadow is a second portrait. Draw figure and shadow as two flat shapes and compare their outlines.",
    landmarks: ["The shadow falls to the left at about the same height", "The collar cuts across the neck", "The shirt seam runs straight across the shoulders"],
  },
  {
    slug: "away-half-up-bun", title: "Half-Up Bun, Black Hair", ...pexels("5796767"), featured: true, who: ["none", "young-adult"],
    description: "The back of a dark-haired head, with a small knot on top and loose ends curling at the neck.",
    view: ["head-shoulders", "lost-profile", "soft-studio", "beginner"], tags: ["back-view", "bun", "black-hair", "plain-background"],
    focus: "Hair from behind has a direction. Follow it: up into the knot from above the ears, down from below them.",
    landmarks: ["The knot sits close to the centre line", "Both ears show, at about the same height", "The shine crosses the head as one curved band"],
  },
  {
    slug: "away-messy-bun-glasses", title: "Messy Bun and Glasses", ...pexels("557843"), featured: true, who: ["woman", "young-adult"],
    description: "A woman with brown hair in a loose bun looks away, only the edge of her glasses showing past her cheek.",
    view: ["head-shoulders", "lost-profile", "window", "intermediate"], tags: ["back-view", "bun", "glasses", "brown-hair", "blurred-background"],
    focus: "The face is hidden, so the ear and the arm of the glasses tell you where it points. Place those two first.",
    landmarks: ["The glasses run forward from the top of the ear", "Only a thin strip of cheek shows", "The strands sweep up from the neck to the bun"],
  },
  {
    slug: "away-bun-by-river", title: "Grey Coat by the River", ...pexels("7911966"), who: ["woman", "adult"],
    description: "A woman in a grey coat, hair pinned up in a bun, looks out over pale rippling water.",
    view: ["half-body", "lost-profile", "window", "intermediate"], tags: ["back-view", "bun", "coat", "water", "blonde-hair"],
    focus: "A back can hold a mood. Keep the water pale and empty so the eye goes where she is looking.",
    landmarks: ["The bun sits high and left of centre", "The bag strap crosses the back from the left shoulder to the right hip", "The shoulders are nearly twice as wide as the head and hair"],
  },
];

const action: StudyDraft[] = [
  {
    slug: "action-leap-open-shirt", title: "Leap with a High Kick", ...pexels("1701203"), featured: true, who: ["man", "young-adult"],
    description: "A dancer in jeans floats above a grey floor, one leg stretched out and his shirt flying open.",
    view: ["full-body", "three-quarter", "soft-studio", "advanced"], tags: ["jump", "dance", "denim", "plain-background", "barefoot"],
    focus: "The line of action runs from the raised hand to the bent knee. The straight leg cuts across it.",
    landmarks: ["The stretched foot is higher than the hips", "The bent knee is the lowest point", "The gap down to the floor shadow shows how high he is"],
  },
  {
    slug: "action-split-leap", title: "Split Leap", ...pexels("1701197"), featured: true, who: ["man", "young-adult"],
    description: "A dancer crosses the air in a wide split, arms thrown up and head down.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: ["jump", "dance", "split", "plain-background", "barefoot"],
    focus: "The legs make one long wave across the picture. Draw them together in one stroke before you separate them.",
    landmarks: ["The back knee bends and the front leg stretches", "The front foot is lower than the back one", "The arms go up and back, against the dive of the head"],
  },
  {
    slug: "action-sprinter-front", title: "Sprinter, Coming Straight On", ...pexels("13940068"), featured: true, who: ["man", "young-adult"],
    description: "A runner in blue shorts drives towards us down the track, one hand up near his chin.",
    view: ["full-body", "front", "window", "advanced"], tags: ["running", "athlete", "deep-skin-tone", "foreshortening", "track"],
    focus: "A run seen from the front hides the stride. The back shin is foreshortened, so trust the short shape you see.",
    landmarks: ["One fist is at the chin while the other is at the hip", "The feet land almost on one line", "The lane lines all run to one point behind him"],
  },
  {
    slug: "action-runner-side", title: "Runner, Side View", ...pexels("8533205"), featured: true, who: ["man", "adult"],
    description: "A bearded man in a grey vest and blue shorts runs across a track with bent elbows.",
    view: ["half-body", "profile", "hard-sun", "intermediate"], tags: ["running", "athlete", "beard", "track", "vest"],
    focus: "The body leans before the legs move. Draw the tilt from ear to hip first.",
    landmarks: ["Both elbows stay bent", "One elbow is behind the back while the other fist is in front", "The gaze stays level although the chest leans"],
  },
  {
    slug: "action-ballerina-on-pointe", title: "Ballerina on Pointe, from Behind", ...pexels("11423545"), featured: true, mono: true, who: ["woman", "young-adult"],
    description: "A dancer in black balances on one toe with her arms in a ring overhead and one foot at her knee.",
    view: ["full-body", "lost-profile", "soft-studio", "advanced"], tags: ["ballet", "dance", "balance", "back-view", "plain-background"],
    focus: "All the weight is on one point. Drop a plumb line from the head and see how close it falls to the toe.",
    landmarks: ["The arms make an oval above the head", "The bent knee points out to the right", "The standing leg is one nearly straight line from hip to toe"],
  },
  {
    slug: "action-karate-knee-lift", title: "Karate Knee Lift", ...pexels("7045746"), featured: true, who: ["man", "adult"],
    description: "A man in a white karate suit balances on one leg and lifts his knee high, with bars of sun on the floor.",
    view: ["full-body", "front", "hard-sun", "advanced"], tags: ["martial-arts", "karate", "balance", "white-clothes", "deep-skin-tone"],
    focus: "The raised thigh is foreshortened, so it is short and wide. Trust the shape you see, not the length you know.",
    landmarks: ["The raised knee is about chest height", "The raised foot hangs in front of the standing knee", "One hand guards the chin and the other hangs low"],
  },
  {
    slug: "action-dunk-from-far", title: "Flying to the Hoop", ...pexels("11755663"), who: ["man", "young-adult"],
    description: "A basketball player hangs in a blue sky with the ball drawn far back in one hand.",
    view: ["full-body", "profile", "hard-sun", "advanced"], tags: ["jump", "basketball", "athlete", "sky", "sports"],
    focus: "He is small against the sky, which makes the jump look high. Leave that space empty.",
    landmarks: ["The two arms stretch in opposite directions", "The legs trail out to the right, behind the body", "The head is about level with the hoop"],
  },
  {
    slug: "action-gathered-jump", title: "Gathered in the Air", ...pexels("15233594"), featured: true, who: ["man", "young-adult"],
    description: "A player in yellow and red folds his legs under him in mid-jump, the ball held out in both hands.",
    view: ["full-body", "profile", "hard-sun", "intermediate"], tags: ["jump", "basketball", "athlete", "deep-skin-tone", "locs", "sports"],
    focus: "The pose is a tight Z: chest, thighs, shins. Draw three straight lines and check the two corners.",
    landmarks: ["The knees come up in front of the hips", "The head tips back to look at the hoop", "The ball is about level with the shoulders"],
  },
  {
    slug: "action-one-hand-reach", title: "One-Hand Reach", ...pexels("5586411"), featured: true, who: ["man", "young-adult"],
    description: "A player in a white T-shirt stretches one arm to its limit with the ball, just below the net.",
    view: ["full-body", "profile", "window", "intermediate"], tags: ["jump", "basketball", "athlete", "reaching", "sports"],
    focus: "One stretched line runs from the ball down through the shoulder to the hip. The folds in the shirt pull along it.",
    landmarks: ["The ball is almost straight above the hip", "The shins fold back behind the knees", "The free arm swings out for balance"],
  },
  {
    slug: "action-hanging-on-rim", title: "Hanging from the Rim", ...pexels("35703215"), who: ["man", "young-adult"],
    description: "A player hangs from the hoop with both hands against dark trees and a blue sky.",
    view: ["full-body", "lost-profile", "window", "intermediate"], tags: ["hanging", "basketball", "athlete", "sports"],
    focus: "Hanging is the opposite of standing: the weight pulls down from the hands. Make every line a little longer.",
    landmarks: ["Both arms go up to the rim beside the head", "The body hangs at a slight slant from the hands", "The loose trousers sag at the knee and gather at the ankle"],
  },
];

const dimMap = dims as Record<string, number[]>;

function sourceTags(credit: string) {
  if (credit.includes("AI-generated")) return ["ai-generated"];
  if (credit.includes("CC0")) return ["public-domain", "cc0"];
  return credit.includes("public domain") ? ["public-domain"] : [];
}

export function makeStudySetReferences() {
  const sets = [
    { drafts: hands, tag: "hand-study", category: "hands" },
    { drafts: expressions, tag: "expression", category: "face" },
    { drafts: pairs, tag: "two-people", category: "figure" },
    { drafts: places, tag: "background", category: "setting" },
    { drafts: rembrandt, tag: "rembrandt-light", category: "face" },
    { drafts: split, tag: "split-light", category: "face" },
    { drafts: older, tag: "older-figure", category: "figure" },
    { drafts: away, tag: "turned-away", category: "face" },
    { drafts: action, tag: "action-pose", category: "figure" },
    { drafts: onePerson, tag: "same-person", category: "face" },
    { drafts: ordinaryFaces, tag: "ordinary-face", category: "face" },
    { drafts: pickedFigures, tag: "figure-study", category: "figure" },
    { drafts: pickedHands, tag: "hand-study", category: "hands" },
    { drafts: pickedPlaces, tag: "background", category: "setting" },
    { drafts: muses, tag: "muse", category: "face" },
    { drafts: everyAge, tag: "every-age", category: "face" },
    { drafts: lightAndPose, tag: "light-and-pose", category: "face" },
    { drafts: vesna, tag: "vesna", category: "face" },
    { drafts: juno, tag: "juno", category: "face" },
    { drafts: elodie, tag: "elodie", category: "face" },
    { drafts: myths, tag: "myth", category: "figure" },
    { drafts: rareAnimals, tag: "rare-animal", category: "figure" },
    { drafts: paintingAges, tag: "painting-ages", category: "figure" },
    { drafts: masterworks, tag: "masterworks", category: "figure" },
    { drafts: fromLife, tag: "from-life", category: "figure" },
    { drafts: rajasthan, tag: "rajasthan-life", category: "face" },
    { drafts: tribes, tag: "world-tribes", category: "face" },
  ];
  return sets.flatMap((set) => {
    const isPlace = set.category === "setting";
    return set.drafts.map(({ view: [shot, angle, lighting, difficulty], who, category = set.category, mono, tags, focus, landmarks, ...ref }) => {
      const { pencil, watercolor } = defaultNotes(lighting, category);
      const [width, height] = dimMap[ref.file] ?? [500, 750];
      return {
        ...ref,
        width,
        height,
        category,
        shot,
        angle,
        lighting,
        gender: who?.[0] ?? "none",
        ageGroup: who?.[1] ?? (isPlace ? "none" : "adult"),
        difficulty,
        mediums: mono ? ["pencil"] : ["pencil", "watercolor"],
        tags: [set.tag, ...tags, ...(isPlace ? ["no-person"] : []), ...sourceTags(ref.credit), ...(mono ? ["monochrome"] : [])],
        notes: { focus, landmarks, pencil, watercolor },
      };
    });
  });
}
