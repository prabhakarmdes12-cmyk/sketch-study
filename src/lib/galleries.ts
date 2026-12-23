// Free picture sources, with search addresses that were opened and checked on 23 December 2026,
// except where a note says otherwise. Client-safe.

export type Gallery = {
  name: string;
  /** Photographs of people today, or artworks and historic photographs. */
  kind: "photo" | "art";
  licence: string;
  note: string;
  home: string;
  /** Its search wants one or two plain words, not a description. */
  short?: boolean;
  /** Missing when the site has no search address that can be linked to. */
  search?: (words: string) => string;
};

const q = encodeURIComponent;

export const GALLERIES: Gallery[] = [
  { name: "Pexels", kind: "photo", licence: "Free, Pexels License", home: "https://www.pexels.com/", search: (w) => `https://www.pexels.com/search/${q(w)}/`, note: "The closest matches for poses and light. No credit needed, but name the photographer when you can." },
  // Unsplash and Commons block automated checks. Both addresses are the ones their own search boxes use.
  { name: "Unsplash", kind: "photo", licence: "Free, Unsplash License", home: "https://unsplash.com/", search: (w) => `https://unsplash.com/s/photos/${q(w.trim().replace(/\s+/g, "-"))}`, note: "Large editorial portraits. Skip results marked Unsplash+, which are paid." },
  { name: "Pixabay", kind: "photo", licence: "Free, Content License", home: "https://pixabay.com/photos/", search: (w) => `https://pixabay.com/photos/search/${q(w)}/`, note: "Free to use and change. The first row is often paid iStock pictures, so scroll past it." },
  { name: "Nappy", kind: "photo", licence: "CC0", home: "https://nappy.co/", search: (w) => `https://nappy.co/search/${q(w)}`, note: "Black and Brown people, with a wide range of deep skin tones. The sponsored iStock row is not free." },
  { name: "PxHere", kind: "photo", licence: "CC0", home: "https://pxhere.com/", search: (w) => `https://pxhere.com/en/photos?q=${q(w)}`, note: "Very large, and uploaded by its users. Results are loose, so check that a photo page looks genuine." },
  { name: "AdorkaStock", kind: "photo", short: true, licence: "Creative Commons", home: "https://www.adorkastock.com/pose/", search: (w) => `https://www.adorkastock.com/?s=${q(w)}`, note: "Made for artists: full-body, foreshortened and two-person poses with many body types. Read its rules before you republish." },
  { name: "Openverse", kind: "photo", licence: "Varies by file", home: "https://openverse.org/", search: (w) => `https://openverse.org/search/image?q=${q(w)}`, note: "Searches many openly licensed sites at once. Add “woman” or “man”, or animals fill the results." },
  { name: "Burst", kind: "photo", licence: "CC0 or Burst License", home: "https://www.shopify.com/stock-photos", note: "Shopify’s free gallery. Each photo page says which licence applies." },
  { name: "The Met", kind: "art", licence: "CC0", home: "https://www.metmuseum.org/hubs/open-access", search: (w) => `https://www.metmuseum.org/art/collection/search?q=${q(w)}&showOnly=openAccess`, note: "Portraits from every century. The link shows Open Access works only." },
  { name: "Art Institute of Chicago", kind: "art", licence: "CC0", home: "https://www.artic.edu/collection?is_public_domain=1", search: (w) => `https://www.artic.edu/collection?q=${q(w)}&is_public_domain=1`, note: "Strong in drawings and prints, so good for studying line. Public-domain works only." },
  { name: "Smithsonian", kind: "art", licence: "CC0", home: "https://www.si.edu/openaccess", search: (w) => `https://www.si.edu/search/images?edan_q=${q(w)}&edan_fq=media_usage:CC0`, note: "Paintings, busts and early photographs, limited to CC0 pictures." },
  { name: "Cleveland Museum of Art", kind: "art", licence: "CC0", home: "https://www.clevelandart.org/art/collection/search?filter-has-image=true&filter-share-license=true", search: (w) => `https://www.clevelandart.org/art/collection/search?search=${q(w)}&filter-has-image=true&filter-share-license=true`, note: "A smaller, well-photographed collection. The link keeps to CC0 works with a picture." },
  { name: "Getty", kind: "art", licence: "Open Content", home: "https://www.getty.edu/art/collection/search?open_content=true", search: (w) => `https://www.getty.edu/art/collection/search?open_content=true&q=${q(w)}`, note: "Excellent for early portrait photographs with clear side light." },
  { name: "Wikimedia Commons", kind: "art", licence: "Varies by file", home: "https://commons.wikimedia.org/wiki/Category:Portrait_photographs", search: (w) => `https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=${q(w)}`, note: "Paintings and photographs from everywhere. The importer below adds them with the credit attached." },
  { name: "National Gallery of Art", kind: "art", licence: "CC0", home: "https://www.nga.gov/artworks/free-images-and-open-access", note: "About 60,000 free images, with Rembrandt, Vermeer and Cassatt among them. Start from this page." },
  { name: "Library of Congress", kind: "art", licence: "Free to use sets", home: "https://www.loc.gov/free-to-use/", note: "Themed sets of historic photographs, such as artists, dancers and athletes." },
];

/** Museums label by subject, not by light, so each topic has its own words for them. */
export const TOPICS: { label: string; photo: string; art: string; short: string }[] = [
  { label: "Front face", photo: "face portrait looking at camera", art: "portrait", short: "face" },
  { label: "Profile", photo: "woman side profile portrait", art: "profile portrait", short: "profile" },
  { label: "Looking away", photo: "person from behind portrait", art: "figure from behind", short: "back" },
  { label: "Rembrandt light", photo: "dark portrait side light", art: "Rembrandt portrait", short: "lighting" },
  { label: "Window light", photo: "window light portrait", art: "woman at window", short: "window" },
  { label: "Hard sun", photo: "portrait hard shadow sunlight", art: "portrait sunlight", short: "shadow" },
  { label: "Hands", photo: "hands gesture", art: "study of hands", short: "hands" },
  { label: "Older faces", photo: "elderly man portrait", art: "old man portrait", short: "portrait" },
  { label: "Expressions", photo: "laughing person portrait", art: "expression head study", short: "expression" },
  { label: "Seated pose", photo: "person sitting on chair", art: "seated figure", short: "sitting" },
  { label: "Movement", photo: "dancer pose", art: "dancer", short: "dance" },
  { label: "Drapery", photo: "flowing dress pose", art: "drapery study", short: "dress" },
];

export const galleryLink = (g: Gallery, words: string) => (words && g.search ? g.search(words) : g.home);
