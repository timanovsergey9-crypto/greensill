export type Board = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const BOARDS: Board[] = [
  {
    slug: 'windowsill-herb-garden-ideas',
    title: 'Windowsill Herb Garden Ideas',
    shortTitle: 'Windowsill Herbs',
    description:
      'Sunny-sill setups, pot pairings, and simple light and watering notes for basil, mint, rosemary, parsley, and chives.',
    image: '/images/pin-001-wide.jpg',
    imageAlt:
      'Five fresh herbs in cream, terracotta, and sage pots on a sunny wooden kitchen windowsill.',
  },
  {
    slug: 'microgreens-growing-guide',
    title: 'Microgreens Growing Guide',
    shortTitle: 'Microgreens',
    description:
      'Countertop trays, beginner seeds, and a calm day-by-day rhythm for harvesting tender greens in about a week.',
    image: '/images/microgreens-counter.jpg',
    imageAlt: 'A stainless steel tray of fresh microgreens on a sunlit wooden kitchen counter.',
  },
  {
    slug: 'indoor-kitchen-garden-tips',
    title: 'Indoor Kitchen Garden Tips',
    shortTitle: 'Kitchen Garden',
    description:
      'Everyday habits that keep grocery-store herbs and small kitchen plants alive past the first week.',
    image: '/images/grocery-basil.jpg',
    imageAlt: 'A full basil plant in a matte cream pot with a saucer on a sunny windowsill.',
  },
  {
    slug: 'easy-green-recipes-meal-prep',
    title: 'Easy Green Recipes & Meal Prep',
    shortTitle: 'Green Recipes',
    description:
      'Quick breakfast bowls and make-ahead herb prep for busy mornings that still taste fresh.',
    image: '/images/herb-breakfast-bowls.jpg',
    imageAlt: 'Two breakfast bowls topped with avocado, tomatoes, basil, and microgreens.',
  },
  {
    slug: 'small-space-plant-care-tips',
    title: 'Small Space Plant Care Tips',
    shortTitle: 'Small Spaces',
    description:
      'Narrow trays, grouped pots, tiered stands, and warm grow lights for apartments and compact kitchens.',
    image: '/images/small-space-herbs.jpg',
    imageAlt: 'Herbs arranged on a slim tray and a small two-tier stand beside a kitchen window.',
  },
];

export function getBoard(slug: string): Board | undefined {
  return BOARDS.find((board) => board.slug === slug);
}
