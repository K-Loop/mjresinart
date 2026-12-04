import heroResin from '../assets/artworks/hero_resin.webp';
import editorialPortraitCutout from '../assets/artworks/editorial_portrait.webp';
import geodeGold from '../assets/artworks/geode_gold.webp';
import editorialGeodeCutout from '../assets/artworks/editorial_geode.webp';
import treeEmerald from '../assets/artworks/tree_emerald.webp';
import pearlClock from '../assets/artworks/pearl_clock.webp';
import pearlClockCutout from '../assets/artworks/clock_cutout.webp';
import nameplateGold from '../assets/artworks/nameplate_gold.webp';
import marbleTable from '../assets/artworks/marble_table.webp';
import keepsakeFloral from '../assets/artworks/keepsake_floral.webp';
import editorialKeepsakeCutout from '../assets/artworks/editorial_keepsake.webp';
import editorialHandsCutout from '../assets/artworks/editorial_hands.webp';
import workshopPour from '../assets/artworks/workshop_pour.webp';

export const HERO_IMG = {
  hero: editorialPortraitCutout,
  geode: editorialGeodeCutout,
  hands: editorialHandsCutout,
  clock: pearlClockCutout,
  memory: editorialKeepsakeCutout,
};

export const IMG = {
  hero: heroResin,
  geode: geodeGold,
  tree: treeEmerald,
  clock: pearlClock,
  nameplate: nameplateGold,
  table: marbleTable,
  memory: keepsakeFloral,
  workshop: workshopPour,
};

export const WORKS = [
  {
    id: 'monolith',
    title: 'Burgundy & gold monolith',
    category: 'Wall art',
    imgKey: 'hero',
    desc: 'Sculptural translucent wine-red epoxy resin suspended with pearl-cream swirls and 24k gold leaf.',
  },
  {
    id: 'geode',
    title: 'Champagne agate geode',
    category: 'Wall art',
    imgKey: 'geode',
    desc: 'Multi-layered agate geode wall panel in deep wine, blush rose, champagne gold leaf, and crystal quartz.',
  },
  {
    id: 'tree',
    title: 'Emerald tree of life',
    category: 'Wall art',
    imgKey: 'tree',
    desc: 'Handcrafted dark walnut and epoxy resin panel with emerald moss canopy and pearl-gold waves.',
  },
  {
    id: 'clock',
    title: 'Mother-of-pearl clock',
    category: 'Clocks',
    imgKey: 'clock',
    desc: 'Lustrous mother-of-pearl and deep burgundy resin dial with metallic gold veining and brushed brass hands.',
  },
  {
    id: 'nameplate',
    title: 'Gold-leaf house nameplate',
    category: 'Nameplates',
    imgKey: 'nameplate',
    desc: 'Bespoke dark maroon resin nameplate framed with sculpted 24k gold botanical flourishes and mirror gloss.',
  },
  {
    id: 'table',
    title: 'Wine & marble side table',
    category: 'Tables',
    imgKey: 'table',
    desc: 'Hand-poured epoxy tabletop blending pearl-cream, deep burgundy, and liquid gold marble veining.',
  },
  {
    id: 'memory',
    title: 'Blush rose keepsake block',
    category: 'Keepsakes',
    imgKey: 'memory',
    desc: 'Crystal-clear beveled epoxy resin block encapsulating preserved blush roses and floating 24k gold flakes.',
  },
  {
    id: 'workshop',
    title: 'Liquid gold studio pour',
    category: 'Wall art',
    imgKey: 'workshop',
    desc: 'Signature hand-poured gold and pearl pigment study created live during studio masterclasses.',
  },
];

export const CATEGORIES = ['All', 'Nameplates', 'Wall art', 'Clocks', 'Tables', 'Keepsakes'];
