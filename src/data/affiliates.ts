/**
 * Amazon Associates setup
 * -----------------------
 * Paste your Associate ID into AMAZON_ASSOCIATE_TAG.
 * Leave it empty until the account is approved. Search links still work,
 * and the tag is appended automatically once the ID is filled in.
 */
export const AMAZON_ASSOCIATE_TAG = '';

export type AffiliateItem = {
  id: string;
  name: string;
  blurb: string;
  query: string;
};

export const AFFILIATE_ITEMS: Record<string, AffiliateItem> = {
  'ceramic-pots': {
    id: 'ceramic-pots',
    name: 'Matte ceramic herb pots with saucers',
    blurb: 'A calm cream or sage pot with a saucer keeps a sunny sill tidy and catches extra water.',
    query: 'matte ceramic herb pots with saucers',
  },
  'terracotta-pots': {
    id: 'terracotta-pots',
    name: 'Small terracotta pots with drainage',
    blurb: 'Terracotta breathes, which helps rosemary and other herbs that dislike wet roots.',
    query: 'small terracotta pots with drainage holes and saucers',
  },
  'microgreens-tray': {
    id: 'microgreens-tray',
    name: 'Stainless steel microgreens tray',
    blurb: 'A shallow tray with a mesh insert makes rinsing, draining, and harvesting simpler.',
    query: 'stainless steel microgreens growing tray',
  },
  'herb-shears': {
    id: 'herb-shears',
    name: 'Kitchen herb shears',
    blurb: 'Clean snips protect tender stems when you harvest basil, chives, and microgreens.',
    query: 'kitchen herb shears stainless steel',
  },
  'plant-mister': {
    id: 'plant-mister',
    name: 'Glass plant mister',
    blurb: 'A fine mist is useful for newly sown microgreens and for freshening dusty herb leaves.',
    query: 'glass plant mister spray bottle',
  },
  'grow-light': {
    id: 'grow-light',
    name: 'Warm-white LED grow light',
    blurb: 'A warm-white bar or clip light helps herbs in a dim corner without a harsh blue glow.',
    query: 'warm white LED grow light for indoor herbs',
  },
  'sill-tray': {
    id: 'sill-tray',
    name: 'Narrow windowsill plant tray',
    blurb: 'A slim tray groups pots, protects wood, and keeps a narrow sill from looking scattered.',
    query: 'narrow wooden windowsill plant tray',
  },
  'seed-mix': {
    id: 'seed-mix',
    name: 'Light seed-starting mix',
    blurb: 'A fine, airy mix drains well for microgreens and young herb seedlings.',
    query: 'organic seed starting mix for microgreens',
  },
};

export function amazonSearchUrl(query: string): string {
  const url = new URL('https://www.amazon.com/s');
  url.searchParams.set('k', query);
  if (AMAZON_ASSOCIATE_TAG.trim()) {
    url.searchParams.set('tag', AMAZON_ASSOCIATE_TAG.trim());
  }
  return url.toString();
}

export function getAffiliateItems(ids: string[]): AffiliateItem[] {
  return ids.map((id) => {
    const item = AFFILIATE_ITEMS[id];
    if (!item) {
      throw new Error(`Unknown affiliate item: ${id}`);
    }
    return item;
  });
}
