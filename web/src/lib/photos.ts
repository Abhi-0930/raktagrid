/**
 * Editorial photography, hotlinked from Unsplash under the Unsplash License
 * (free for commercial use, no attribution required).
 * Swap for your own campus/NSS photography as soon as you have it.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  students: {
    src: u("1682962232755-f1d051ddb638"),
    alt: "A group of college students laughing together around a table",
  },
  donation: {
    src: u("1615461066841-6116e61058f4"),
    alt: "A donor reclining in a donation chair while a gloved staff member attends",
  },
  bloodBag: {
    src: u("1683791895200-201c0c40310f"),
    alt: "A blood bag with a drip chamber hanging in a clinical setting",
  },
  hands: {
    src: u("1780461159717-04ebb5eb3293"),
    alt: "A medical professional holding a patient's hand",
  },
} as const;
