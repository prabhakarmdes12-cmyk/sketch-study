import { CANDIDATE_CREATORS } from "./candidate-creators";

export type CandidateGroup = {
  id: string;
  label: string;
  category: "face" | "figure" | "hands";
  candidateAngle: "front" | "three-quarter" | "profile" | "multi";
  candidateLighting: "window" | "soft-studio" | "dramatic" | "golden-hour" | "split" | "hard-sun" | "warm-ambient";
  guideSlug: string;
  /** Saved reviews are keyed by candidate id; these keep ids stable when a group is split. */
  idPrefix?: string;
  firstIndex?: number;
  /** Title and individual source page, as supplied in the brief. */
  photos: [title: string, sourceUrl: string][];
};

/**
 * Source pages supplied in the discovery brief. These are candidates, not imported
 * references: never use a source page as an image `src`, and never guess a CDN address.
 * Angle and lighting are starting guesses for a whole group until someone looks at the photo.
 */
export const CANDIDATE_GROUPS: CandidateGroup[] = [
  {
    id: "indian-editorial", label: "Indian editorial portraits", category: "face", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "head-proportions",
    photos: [
      ["Portrait of Woman in Veil and with Golden Jewelry", "https://www.pexels.com/photo/portrait-of-woman-in-veil-and-with-golden-jewelry-16239922/"],
      ["High Angle Portrait of a Young Woman", "https://www.pexels.com/photo/high-angle-portrait-of-a-young-woman-17184873/"],
      ["Headshot of a Pretty Woman in Saree", "https://www.pexels.com/photo/headshot-of-a-pretty-woman-in-saree-9419034/"],
      ["Portrait of a Young Indian Woman in Traditional Sari", "https://www.pexels.com/photo/portrait-of-a-young-indian-woman-in-traditional-sari-17184886/"],
      ["Elegant Indian Woman in Traditional Attire Outdoors", "https://www.pexels.com/photo/elegant-indian-woman-in-traditional-attire-outdoors-37471386/"],
      ["Portrait of a Young Indian Woman", "https://www.pexels.com/photo/portrait-of-a-young-indian-woman-17184889/"],
      ["Portrait of a Young Indian Woman in Sari", "https://www.pexels.com/photo/portrait-of-a-young-indian-woman-in-sari-17184883/"],
    ],
  },
  {
    id: "frontal", label: "Frontal portrait candidates", category: "face", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    photos: [
      ["A Woman Looking at the Camera", "https://www.pexels.com/photo/a-woman-looking-at-the-camera-10112345/"],
      ["Portrait of a Woman", "https://www.pexels.com/photo/portrait-of-a-woman-19504738/"],
      ["A Woman Looking at the Camera", "https://www.pexels.com/photo/a-woman-looking-at-the-camera-6070176/"],
      ["A Woman Looking the Camera", "https://www.pexels.com/photo/a-woman-looking-the-camera-10210774/"],
      ["Portrait of female with short hair looking at camera", "https://www.pexels.com/photo/portrait-of-female-with-short-hair-looking-at-camera-7479696/"],
      ["Grayscale Photo of a Beautiful Woman Looking at Camera", "https://www.pexels.com/photo/grayscale-photo-of-a-beautiful-woman-looking-at-camera-6860136/"],
      ["A Woman Looking at the Camera", "https://www.pexels.com/photo/a-woman-looking-at-the-camera-5700065/"],
      ["A Woman Looking at the camera", "https://www.pexels.com/photo/a-woman-looking-at-the-camera-7524608/"],
      ["A Woman Looking at the Camera", "https://www.pexels.com/photo/a-woman-looking-at-the-camera-5700062/"],
      ["Close-Up Shot of a Woman's Face", "https://www.pexels.com/photo/close-up-shot-of-a-woman-s-face-6497135/"],
      ["A Woman Looking at the Camera", "https://www.pexels.com/photo/a-woman-looking-at-the-camera-5770147/"],
      ["Stylish female touching face and looking at camera", "https://www.pexels.com/photo/stylish-female-touching-face-and-looking-at-camera-7604910/"],
    ],
  },
  {
    id: "three-quarter", label: "Three-quarter portrait candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "turning-the-head",
    photos: [
      ["A Beautiful Woman with a Hair Bun", "https://www.pexels.com/photo/a-beautiful-woman-with-a-hair-bun-6811954/"],
      ["Close Up Shot of a Woman Face", "https://www.pexels.com/photo/close-up-shot-of-a-woman-face-10982898/"],
      ["Portrait of Woman with Bun Hair and Earrings", "https://www.pexels.com/photo/portrait-of-woman-with-bun-hair-and-earrings-35899962/"],
      ["Artistic Portrait of Woman in Soft Natural Light", "https://www.pexels.com/photo/artistic-portrait-of-woman-in-soft-natural-light-33991274/"],
      ["Elegant Portrait of a Young Woman in Soft Light", "https://www.pexels.com/photo/elegant-portrait-of-a-young-woman-in-soft-light-30055479/"],
      ["A Woman With a Hair Bun", "https://www.pexels.com/photo/a-woman-with-a-hair-bun-9228161/"],
      ["Close-up Portrait Photo of Woman", "https://www.pexels.com/photo/close-up-portrait-photo-of-woman-2488475/"],
      ["Close Up Photo of a Woman", "https://www.pexels.com/photo/close-up-photo-of-a-woman-6454902/"],
      ["Woman's Portrait", "https://www.pexels.com/photo/woman-s-portrait-1660696/"],
      ["Blond Woman Arranging Hair in Tight Bun", "https://www.pexels.com/photo/blond-woman-arranging-hair-in-tight-bun-10608463/"],
      ["Close-Up View of a Beautiful Woman Looking to Her Side", "https://www.pexels.com/photo/close-up-view-of-a-beautiful-woman-looking-to-her-side-8844592/"],
      ["Stunning Portrait of Woman in Natural Light", "https://www.pexels.com/photo/stunning-portrait-of-woman-in-natural-light-33043518/"],
    ],
  },
  {
    id: "profile", label: "Profile portraits", category: "face", candidateAngle: "profile", candidateLighting: "window", guideSlug: "turning-the-head",
    photos: [
      ["Portrait of a Woman", "https://www.pexels.com/photo/portrait-of-a-woman-12378080/"],
      ["Side Profile of a Woman", "https://www.pexels.com/photo/side-profile-of-a-woman-5062726/"],
      ["Side View Photo Of Woman", "https://www.pexels.com/photo/side-view-photo-of-woman-4034525/"],
      ["Side View Photo of Gorgeous Woman", "https://www.pexels.com/photo/side-view-photo-of-gorgeous-woman-2568413/"],
      ["Moody Portrait of Woman in Natural Light", "https://www.pexels.com/photo/moody-portrait-of-woman-in-natural-light-38902910/"],
      ["Side View of a Beautiful Blonde-Haired Woman", "https://www.pexels.com/photo/side-view-of-a-beautiful-blonde-haired-woman-5088413/"],
      ["Elegant Portrait of a Woman in Soft Light", "https://www.pexels.com/photo/elegant-portrait-of-a-woman-in-soft-light-30390579/"],
      ["Side View Shot of a Woman's Face", "https://www.pexels.com/photo/side-view-shot-of-a-woman-s-face-9821472/"],
      ["Side View of a Woman in Portrait Photography", "https://www.pexels.com/photo/side-view-of-a-woman-in-portrait-photography-5252343/"],
    ],
  },
  {
    id: "male", label: "Male portrait candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    photos: [
      ["Close-Up Shot of a Handsome Man in Gray Long Sleeves Looking at Camera", "https://www.pexels.com/photo/close-up-shot-of-a-handsome-man-in-gray-long-sleeves-looking-at-camera-6454657/"],
      ["Close-Up Shot of a Good-Looking Man in White Turtle Neck Looking at Camera", "https://www.pexels.com/photo/close-up-shot-of-a-good-looking-man-in-white-turtle-neck-looking-at-camera-6454656/"],
      ["Close-Up Shot of a Good-Looking Man Looking at Camera", "https://www.pexels.com/photo/close-up-shot-of-a-good-looking-man-looking-at-camera-6454670/"],
      ["Portrait of a Man Looking at the Camera", "https://www.pexels.com/photo/portrait-of-a-man-looking-at-the-camera-12275727/"],
      ["Portrait of a Man in Natural Light", "https://www.pexels.com/photo/portrait-of-a-man-in-natural-light-34039783/"],
      ["Close-up Photo of an Expressionless Man", "https://www.pexels.com/photo/close-up-photo-of-an-expressionless-man-8680078/"],
      ["Close-Up Shot of a Man", "https://www.pexels.com/photo/close-up-shot-of-a-man-14687251/"],
      ["A Close-Up of a Man", "https://www.pexels.com/photo/a-close-up-of-a-man-9629932/"],
      ["Portrait of a Man with Black Facial Hair", "https://www.pexels.com/photo/portrait-of-a-man-with-black-facial-hair-11092039/"],
      ["Man in Shadow Looking at Camera", "https://www.pexels.com/photo/man-in-shadow-looking-at-camera-24986830/"],
      ["Close-Up Shot of a Bearded Man in White Shirt Looking at Camera", "https://www.pexels.com/photo/close-up-shot-of-a-bearded-man-in-white-shirt-looking-at-camera-5096204/"],
      ["Moody Portrait of a Man in Natural Light", "https://www.pexels.com/photo/moody-portrait-of-a-man-in-natural-light-29650212/"],
    ],
  },
  {
    id: "senior", label: "Senior face studies", category: "face", candidateAngle: "front", candidateLighting: "window", guideSlug: "skin-tones",
    photos: [
      ["Face of Elderly Woman", "https://www.pexels.com/photo/face-of-elderly-woman-26347426/"],
      ["Close Up Photo of Elderly Woman's Face", "https://www.pexels.com/photo/close-up-photo-of-elderly-woman-s-face-8727546/"],
      ["Close-up Shot of an Elderly Woman's Face", "https://www.pexels.com/photo/close-up-shot-of-an-elderly-woman-s-face-11667693/"],
      ["Face of Woman in Hood", "https://www.pexels.com/photo/face-of-woman-in-hood-15796595/"],
      ["Elderly Woman in Zip Up Jacket", "https://www.pexels.com/photo/elderly-woman-in-zip-up-jacket-5333806/"],
      ["Close Up Photo of a Woman's Face", "https://www.pexels.com/photo/close-up-photo-of-a-woman-s-face-11395878/"],
      ["Close-Up Portrait of an Elderly Man", "https://www.pexels.com/photo/close-up-portrait-of-an-elderly-man-11786969/"],
      ["Close-up Portrait of an Elderly Man", "https://www.pexels.com/photo/close-up-portrait-of-an-elderly-man-13806062/"],
      ["Close-up Photo of an Elderly Man", "https://www.pexels.com/photo/close-up-photo-of-an-elderly-man-7155422/"],
      ["Woman Face with Wrinkles", "https://www.pexels.com/photo/woman-face-with-wrinkles-7544817/"],
    ],
  },
  {
    id: "window", label: "Window light portrait candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "portrait-lighting",
    photos: [
      ["Elegant Portrait of a Woman in Natural Light", "https://www.pexels.com/photo/elegant-portrait-of-a-woman-in-natural-light-29127284/"],
      ["Contemplative Woman Portrait in Soft Lighting", "https://www.pexels.com/photo/contemplative-woman-portrait-in-soft-lighting-37506687/"],
      ["Soft Portrait of a Woman by a Sunlit Window", "https://www.pexels.com/photo/soft-portrait-of-a-woman-by-a-sunlit-window-38201294/"],
      ["Close Up Photo of Woman's Face", "https://www.pexels.com/photo/close-up-photo-of-woman-s-face-4773191/"],
      ["A Woman Behind a Window", "https://www.pexels.com/photo/a-woman-behind-a-window-14517962/"],
      ["Moody Portrait of a Young Woman by the Window", "https://www.pexels.com/photo/moody-portrait-of-a-young-woman-by-the-window-38813322/"],
      ["Portrait of a Thoughtful Woman by Window Light", "https://www.pexels.com/photo/portrait-of-a-thoughtful-woman-by-window-light-29914859/"],
      ["Portrait of Woman", "https://www.pexels.com/photo/portrait-of-woman-20781046/"],
    ],
  },
  {
    id: "golden-hour", label: "Golden-hour portraits", category: "face", candidateAngle: "three-quarter", candidateLighting: "golden-hour", guideSlug: "light-and-value",
    photos: [
      ["Golden Hour Portrait of Woman Outdoors", "https://www.pexels.com/photo/golden-hour-portrait-of-woman-outdoors-28638693/"],
      ["Golden Hour Outdoor Portrait of a Woman", "https://www.pexels.com/photo/golden-hour-outdoor-portrait-of-a-woman-36116894/"],
      ["Golden Hour Portrait of a Woman Outdoors", "https://www.pexels.com/photo/golden-hour-portrait-of-a-woman-outdoors-34119691/"],
      ["Golden Hour Portrait of Woman Outdoors", "https://www.pexels.com/photo/golden-hour-portrait-of-woman-outdoors-29415527/"],
      ["Portrait of Woman in Nature at Golden Hour", "https://www.pexels.com/photo/portrait-of-woman-in-nature-at-golden-hour-34786951/"],
      ["Tranquil Portrait During Golden Hour", "https://www.pexels.com/photo/tranquil-portrait-during-golden-hour-35578739/"],
      ["Sunlit Portrait of a Smiling Woman at Golden Hour", "https://www.pexels.com/photo/sunlit-portrait-of-a-smiling-woman-at-golden-hour-37694800/"],
      ["Serene Woman in Sunset Lighting Portrait", "https://www.pexels.com/photo/serene-woman-in-sunset-lighting-portrait-30669368/"],
    ],
  },
  {
    id: "dramatic", label: "Dramatic and monochrome portraits", category: "face", candidateAngle: "three-quarter", candidateLighting: "dramatic", guideSlug: "light-and-value",
    photos: [
      ["Moody Portrait of a Woman in Low Light", "https://www.pexels.com/photo/moody-portrait-of-a-woman-in-low-light-30403761/"],
      ["Chiaroscuro Portrait of a Woman in Thoughtful Pose", "https://www.pexels.com/photo/chiaroscuro-portrait-of-a-woman-in-thoughtful-pose-5104298/"],
      ["Portrait of a Woman", "https://www.pexels.com/photo/portrait-of-a-woman-15066201/"],
      ["A Portrait of a Woman in a Dark Studio", "https://www.pexels.com/photo/a-portrait-of-a-woman-in-a-dark-studio-12007391/"],
      ["Studio Portrait with Dramatic Lighting", "https://www.pexels.com/photo/studio-portrait-with-dramatic-lighting-33714817/"],
      ["Dramatic Portrait with Shadows and Warm Light", "https://www.pexels.com/photo/dramatic-portrait-with-shadows-and-warm-light-33457452/"],
      ["Dramatic Portrait of Woman in Profile with Shadow Patterns", "https://www.pexels.com/photo/dramatic-portrait-of-woman-in-profile-with-shadow-patterns-30326574/"],
      ["Woman with her Face in the Shadow", "https://www.pexels.com/photo/woman-with-her-face-in-the-shadow-18529584/"],
      ["Dramatic Black and White Portrait with Shadows", "https://www.pexels.com/photo/dramatic-black-and-white-portrait-with-shadows-32832229/"],
    ],
  },
  {
    id: "split", label: "Split lighting candidates", category: "face", candidateAngle: "front", candidateLighting: "split", guideSlug: "portrait-lighting",
    photos: [
      ["Moody Portrait of Bald Man in Shadowy Light", "https://www.pexels.com/photo/moody-portrait-of-bald-man-in-shadowy-light-35120044/"],
      ["Portrait of a Young Woman in Split Lighting", "https://www.pexels.com/photo/portrait-of-a-young-woman-in-split-lighting-23193172/"],
      ["Creative Portrait of a Young Woman in Split Lighting", "https://www.pexels.com/photo/creative-portrait-of-a-young-woman-in-split-lighting-21927132/"],
      ["Dramatic Portrait with Mysterious Shadow Effect", "https://www.pexels.com/photo/dramatic-portrait-with-mysterious-shadow-effect-31735231/"],
      ["Studio Shot of a Man in a Hoodie Standing in Split Lighting", "https://www.pexels.com/photo/studio-shot-of-a-man-in-a-hoodie-standing-in-split-lighting-20434266/"],
      ["Man Inside Dark Room With Light Beaming at the Left Side of His Face", "https://www.pexels.com/photo/man-inside-dark-room-with-light-beaming-at-the-left-side-of-his-face-2819152/"],
    ],
  },
  {
    id: "hard-sun", label: "Hard sunlight candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "hard-sun", guideSlug: "light-and-value",
    photos: [
      ["Woman Sitting by Window with Sunlight Shadows", "https://www.pexels.com/photo/woman-sitting-by-window-with-sunlight-shadows-35688432/"],
      ["Face of Woman in Sunlight Coming through Window", "https://www.pexels.com/photo/face-of-woman-in-sunlight-coming-through-window-20159983/"],
      ["Face of a Woman in Sunlight", "https://www.pexels.com/photo/face-of-a-woman-in-sunlight-20159935/"],
      ["A Close-up Shot of a Woman with Shadows on Her Face", "https://www.pexels.com/photo/a-close-up-shot-of-a-woman-with-shadows-on-her-face-6637452/"],
      ["Monochrome Photo of a Woman's Face with Sunlight", "https://www.pexels.com/photo/monochrome-photo-of-a-woman-s-face-with-sunlight-4970776/"],
      ["Sunlight on Woman Face", "https://www.pexels.com/photo/sunlight-on-woman-face-4580463/"],
      ["Shadow of Window Blinds on the Woman's Face", "https://www.pexels.com/photo/shadow-of-window-blinds-on-the-woman-s-face-9183159/"],
    ],
  },
  {
    id: "over-shoulder", label: "Over-the-shoulder and turned-away candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "turning-the-head",
    photos: [
      ["Grayscale Photo of Woman Smiling", "https://www.pexels.com/photo/grayscale-photo-of-woman-smiling-6507279/"],
      ["A Woman with Backless Top Looking Over Her Shoulder", "https://www.pexels.com/photo/a-woman-with-backless-top-looking-over-her-shoulder-7843805/"],
      ["Woman Wearing a Dress Looking Back", "https://www.pexels.com/photo/woman-wearing-a-dress-looking-back-9789558/"],
      ["Woman Standing Looking Back", "https://www.pexels.com/photo/woman-standing-looking-back-2817791/"],
      ["A Woman Looking Over her Shoulder", "https://www.pexels.com/photo/a-woman-looking-over-her-shoulder-20743293/"],
      ["Portrait of a Woman", "https://www.pexels.com/photo/portrait-of-a-woman-15336466/"],
      ["A Woman Looking Over Her Shoulder", "https://www.pexels.com/photo/a-woman-looking-over-her-shoulder-12446530/"],
      ["Long Haired Woman Looking Back", "https://www.pexels.com/photo/long-haired-woman-looking-back-9649907/"],
    ],
  },
  {
    id: "features", label: "Feature close-ups", category: "face", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "features",
    photos: [
      ["A Close-up Shot of a Person's Eye", "https://www.pexels.com/photo/a-close-up-shot-of-a-person-s-eye-10551983/"],
      ["Close-Up of a Person's Eye", "https://www.pexels.com/photo/close-up-of-a-person-s-eye-4823600/"],
      ["Close Up Shot of a Man's Eye", "https://www.pexels.com/photo/close-up-shot-of-a-man-s-eye-14001851/"],
      ["Close-Up Photo Of Person's Eye", "https://www.pexels.com/photo/close-up-photo-of-person-s-eye-4124335/"],
      ["A Close-Up Shot of a Person's Eye", "https://www.pexels.com/photo/a-close-up-shot-of-a-person-s-eye-9929043/"],
      ["A Close Up Photography of a Person's Face", "https://www.pexels.com/photo/a-close-up-photography-of-a-person-s-face-9516029/"],
    ],
  },
  {
    id: "standing", label: "Standing and drapery", category: "figure", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "figure-proportions",
    photos: [
      ["Graceful female in elegant dress and hat standing in studio", "https://www.pexels.com/photo/graceful-female-in-elegant-dress-and-hat-standing-in-studio-6274045/"],
      ["Attractive woman in white dress standing in light bedroom", "https://www.pexels.com/photo/attractive-woman-in-white-dress-standing-in-light-bedroom-5254741/"],
      ["A Standing Woman in a White Dress hands on hips", "https://www.pexels.com/photo/a-standing-woman-in-a-white-dress-hands-on-hips-7984745/"],
      ["A Woman Wearing Dress while Standing in front of a Full Body Size Mirror", "https://www.pexels.com/photo/a-woman-wearing-dress-while-standing-in-front-of-a-full-body-size-mirror-8989509/"],
      ["Graceful woman standing with hand on waist in light studio", "https://www.pexels.com/photo/graceful-woman-standing-with-hand-on-waist-in-light-studio-5339131/"],
      ["Tender woman in silk dress standing in light classic studio", "https://www.pexels.com/photo/tender-woman-in-silk-dress-standing-in-light-classic-studio-5254750/"],
      ["Elegant woman in blur dress standing on terrace", "https://www.pexels.com/photo/elegant-woman-in-blur-dress-standing-on-terrace-3534557/"],
      ["Elegant woman in white sateen dress standing in light studio", "https://www.pexels.com/photo/elegant-woman-in-white-sateen-dress-standing-in-light-studio-5254744/"],
      ["Self assured elegant woman standing on street", "https://www.pexels.com/photo/self-assured-elegant-woman-standing-on-street-4728798/"],
      ["Portrait of a Woman Wearing a Dress", "https://www.pexels.com/photo/portrait-of-a-woman-wearing-a-dress-14472210/"],
    ],
  },
  {
    id: "seated", label: "Seated figure candidates", category: "figure", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "gesture",
    photos: [
      ["Woman Sitting and Posing by Chair", "https://www.pexels.com/photo/woman-sitting-and-posing-by-chair-16633507/"],
      ["Woman Sitting on Chair and Posing", "https://www.pexels.com/photo/woman-sitting-on-chair-and-posing-17433072/"],
      ["Woman with Long Hair Posing on Chair", "https://www.pexels.com/photo/woman-with-long-hair-posing-on-chair-17466242/"],
      ["Elegant Portrait of Woman in Stylish Black Attire", "https://www.pexels.com/photo/elegant-portrait-of-woman-in-stylish-black-attire-39873722/"],
      ["Stylish Portrait: Woman with Blonde Hair & Fashion Outfit", "https://www.pexels.com/photo/stylish-portrait-woman-with-blonde-hair-fashion-outfit-30139607/"],
      ["Contemporary Fashion Portrait of Woman Seated", "https://www.pexels.com/photo/fashion-person-woman-photographer-7205894/"],
      ["Modern Fashion Portrait with Artistic Vibe", "https://www.pexels.com/photo/modern-fashion-portrait-with-artistic-vibe-31663095/"],
      ["Blonde Model Sitting on Chair", "https://www.pexels.com/photo/blonde-model-sitting-on-chair-16982873/"],
      ["Woman Posing on Chair in Studio", "https://www.pexels.com/photo/woman-posing-on-chair-in-studio-14471658/"],
    ],
  },
  {
    id: "ballet", label: "Ballet and movement candidates", category: "figure", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "gesture",
    photos: [
      ["Ballet Dancer in Dancing Pose", "https://www.pexels.com/photo/ballet-dancer-in-dancing-pose-11483436/"],
      ["Female ballet dancer performing dance in studio", "https://www.pexels.com/photo/female-ballet-dancer-performing-dance-in-studio-5149568/"],
      ["Ballet Dancer in a Dance Pose Sitting on the Floor", "https://www.pexels.com/photo/ballet-dancer-in-a-dance-pose-sitting-on-the-floor-6160467/"],
      ["A Ballerina in a Dance Pose on the Stage", "https://www.pexels.com/photo/a-ballerina-in-a-dance-pose-on-the-stage-17029894/"],
      ["Flexible Ballet Dancer in Pose", "https://www.pexels.com/photo/flexible-ballet-dancer-in-pose-5888605/"],
      ["Ballet dancer on tiptoes with hands up", "https://www.pexels.com/photo/ballet-dancer-on-tiptoes-with-hands-up-5149613/"],
      ["Ballet Dancer", "https://www.pexels.com/photo/ballet-dancer-11423552/"],
      ["Dynamic Male Ballet Dancer Performing Street Pose", "https://www.pexels.com/photo/dynamic-male-ballet-dancer-performing-street-pose-31454940/"],
      ["Female dancer performing ballet dance in classroom", "https://www.pexels.com/photo/female-dancer-performing-ballet-dance-in-classroom-5149583/"],
    ],
  },
  {
    id: "male-figure", label: "Male figure candidates", category: "figure", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "figure-proportions",
    photos: [
      ["Casual Portrait of Smiling Man in Urban Setting", "https://www.pexels.com/photo/casual-portrait-of-smiling-man-in-urban-setting-32638326/"],
      ["A Man Standing on Grass", "https://www.pexels.com/photo/a-man-standing-on-grass-6608637/"],
      ["Monochrome Portrait of Athletic Man in Studio", "https://www.pexels.com/photo/monochrome-portrait-of-athletic-man-in-studio-30283666/"],
      ["Black man in stylish outfit in studio", "https://www.pexels.com/photo/black-man-in-stylish-outfit-in-studio-7603553/"],
      ["A Man in a White Outfit doing a Yoga Pose", "https://www.pexels.com/photo/a-man-in-a-white-outfit-doing-a-yoga-pose-9271178/"],
      ["A Man in Stylish Outfit Standing", "https://www.pexels.com/photo/a-man-in-stylish-outfit-standing-9821878/"],
      ["Confident man standing on gray background", "https://www.pexels.com/photo/confident-man-standing-on-gray-background-5412378/"],
      ["Portrait of a Man with Muscular Body", "https://www.pexels.com/photo/portrait-of-a-man-with-muscular-body-8874564/"],
    ],
  },
  {
    id: "hands", label: "Hand gesture and anatomy", category: "hands", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "pencil-workflow",
    photos: [
      ["A Person's Palm", "https://www.pexels.com/photo/a-person-s-palm-6712435/"],
      ["Close up of a Hand Gesture", "https://www.pexels.com/photo/close-up-of-a-hand-gesture-6975112/"],
      ["Person's Hands", "https://www.pexels.com/photo/person-s-hands-808960/"],
      ["Humand Hand in Close-up View", "https://www.pexels.com/photo/humand-hand-in-close-up-view-10209452/"],
      ["Close-Up Photo of Hand Gesture", "https://www.pexels.com/photo/close-up-photo-of-hand-gesture-9017747/"],
      ["Hand Sign", "https://www.pexels.com/photo/hand-sign-1366997/"],
      ["Close-Up Photo of a Divide Hand Gesture", "https://www.pexels.com/photo/close-up-photo-of-a-divide-hand-gesture-6319019/"],
      ["Close-up of hands with delicate touch gestures", "https://www.pexels.com/photo/close-up-of-hands-with-delicate-touch-gestures-29821655/"],
      ["Hand of a Person Wearing a Band", "https://www.pexels.com/photo/hand-of-a-person-wearing-a-band-7113424/"],
      ["Close up of Hand", "https://www.pexels.com/photo/close-up-of-hand-18782640/"],
    ],
  },
  {
    // Continues the "hands" ids, so reviews saved before the split still match.
    id: "hands-objects", idPrefix: "hands", firstIndex: 12, label: "Hands with objects", category: "hands", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "pencil-workflow",
    photos: [
      ["Close-up of Hands Holding Book with Flowers", "https://www.pexels.com/photo/close-up-of-hands-holding-book-with-flowers-34708137/"],
      ["A Person Holding Books", "https://www.pexels.com/photo/a-person-holding-books-11829140/"],
      ["Woman Hands Holding Book", "https://www.pexels.com/photo/woman-hands-holding-book-19825983/"],
      ["A Person Holding a Flower", "https://www.pexels.com/photo/a-person-holding-a-flower-4889601/"],
      ["Woman Hands Holding Book", "https://www.pexels.com/photo/woman-hands-holding-book-18910897/"],
      ["Person Holding A Book", "https://www.pexels.com/photo/person-holding-a-book-2465877/"],
      ["Hand Holding Book and Flower", "https://www.pexels.com/photo/hand-holding-book-and-flower-16072648/"],
      ["Woman Hand Holding Coffee near Flowers", "https://www.pexels.com/photo/woman-hand-holding-coffee-near-flowers-14962900/"],
    ],
  },
];

export type CandidateSource = {
  id: string;
  title: string;
  groupId: string;
  category: "face" | "figure" | "hands";
  candidateAngle: CandidateGroup["candidateAngle"];
  candidateLighting: CandidateGroup["candidateLighting"];
  guideSlug: string;
  sourceUrl: string;
  creator: string;
  license: string;
  kind: "photo" | "3d";
};

export const CANDIDATE_SOURCES: CandidateSource[] = CANDIDATE_GROUPS.flatMap((group) =>
  group.photos.map(([title, sourceUrl], index) => ({
    id: `candidate-${group.idPrefix ?? group.id}-${(group.firstIndex ?? 1) + index}`,
    title,
    groupId: group.id,
    category: group.category,
    candidateAngle: group.candidateAngle,
    candidateLighting: group.candidateLighting,
    guideSlug: group.guideSlug,
    sourceUrl,
    creator: CANDIDATE_CREATORS[sourceUrl] ?? "",
    license: "Pexels License",
    kind: "photo" as const,
  })),
);

/** Creator and license confirmed in Sketchfab's model records on 2026-12-23. */
export const MODEL_SOURCES: CandidateSource[] = [
  {
    id: "sketchfab-d2020b0", title: "Andrew Loomis Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/andrew-loomis-head-d2020b07408b4f238004f04d082a3193",
    creator: "Vivek Aakash", license: "CC BY 4.0", kind: "3d",
  },
  {
    id: "sketchfab-d56a7cd", title: "Free Old Man Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/free-old-man-head-d56a7cdda5e9452b847a8139d939b4d3",
    creator: "dayinji", license: "CC BY 4.0", kind: "3d",
  },
  {
    id: "sketchfab-7b6167a", title: "Head Planes Reference", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/head-planes-reference-7b6167ae3e484f1884ae0491a491e856",
    creator: "zsoltsulyok", license: "CC BY 4.0", kind: "3d",
  },
  {
    id: "sketchfab-23ccdc0", title: "Human Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/human-head-23ccdc047c91494585eb4c1a655dd50d",
    creator: "dream.digital", license: "CC BY 4.0", kind: "3d",
  },
  {
    id: "sketchfab-7da9113", title: "Female Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/female-head-7da91137fda54f9b9259fea25ca84a06",
    creator: "1ooooJ0Y", license: "CC BY 4.0", kind: "3d",
  },
];

export const ALL_CANDIDATES: CandidateSource[] = [...CANDIDATE_SOURCES, ...MODEL_SOURCES];
