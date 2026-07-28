/** @typedef {'separates'|'unstitched'|'stitched'|'exclusive'|'designer'} CollectionId */

/** @typedef {{ id: string, label: string, price: number }} ProductVariant */
/** @typedef {{ id: string, label: string, price: number }} ProductAddon */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} slug
 * @property {string} name
 * @property {number} price
 * @property {string} image
 * @property {string} [hoverImage]
 * @property {string} category
 * @property {CollectionId} collection
 * @property {'separates'|'trending'} section
 * @property {boolean} inStock
 * @property {boolean} isNew
 * @property {boolean} [onOrder]
 * @property {string} description
 * @property {string} overview
 * @property {string} sku
 * @property {string} brand
 * @property {string} pieces
 * @property {string} composition
 * @property {string[]} tags
 * @property {ProductVariant[]} [variants]
 * @property {ProductAddon[]} [addons]
 * @property {{ label: string, value: string }[]} [specifications]
 * @property {number} reviewCount
 */

const RAW_PRODUCTS = [
  { id: 'p1', slug: 'heirloom-chiffon-duppata', name: 'Heirloom Chiffon Duppata', price: 18500, image: 'assets/model-chiffon.jpg', hoverImage: 'assets/fabric-chiffon.jpg', category: 'Separates', collection: 'separates', section: 'separates', inStock: true, isNew: true, description: 'Flowy pure chiffon with hand-finished borders.', overview: 'Flowy pure chiffon duppata with hand-finished borders and soft fall. Style it with lawn, cottonnet, or silk bases for day-to-evening looks.' },
  { id: 'p2', slug: 'tarkashi-chiffon-wrap', name: 'Tarkashi Chiffon Wrap', price: 21000, image: 'assets/model-net.jpg', hoverImage: 'assets/fabric-net.jpg', category: 'Separates', collection: 'separates', section: 'separates', inStock: true, isNew: true, description: 'Tarkashi-inspired thread work on sheer chiffon.' },
  { id: 'p3', slug: 'white-cottonet-dupattas', name: 'White Cottonet Dupattas', price: 11500, image: 'assets/model-chikankari.jpg', hoverImage: 'assets/fabric-chikankari.jpg', category: 'Separates', collection: 'separates', section: 'separates', inStock: false, isNew: true, description: 'Crisp cottonet with subtle whitework.' },
  { id: 'p4', slug: 'bandhani-separate', name: 'Kutch Bandhani Separate', price: 6700, image: 'assets/model-bandhani.jpg', hoverImage: 'assets/fabric-bandhani.jpg', category: 'Separates', collection: 'separates', section: 'separates', inStock: true, isNew: true, description: 'Hand-tied bandhani motifs from Kutch.' },
  { id: 'p5', slug: 'phulkari-stole', name: 'Phulkari Bloom Stole', price: 9700, image: 'assets/model-phulkari.jpg', hoverImage: 'assets/fabric-phulkari.jpg', category: 'Separates', collection: 'separates', section: 'separates', inStock: false, isNew: true, description: 'Floss silk phulkari on khaddar.' },
  { id: 'p6', slug: 'flowy-pure-chiffons', name: 'Flowy Pure Chiffons', price: 33500, image: 'assets/model-chiffon.jpg', hoverImage: 'assets/fabric-chiffon.jpg', category: 'Unstitched', collection: 'unstitched', section: 'trending', inStock: true, isNew: true, description: 'Unstitched pure chiffon length.', onOrder: false },
  { id: 'p7', slug: 'classic-cottonets', name: 'Classic Cottonets', price: 22000, image: 'assets/model-chikankari.jpg', hoverImage: 'assets/fabric-chikankari.jpg', category: 'Unstitched', collection: 'unstitched', section: 'trending', inStock: false, isNew: true, description: 'Premium cottonet two-piece with paka tanka spread.', sku: 'CC101', pieces: '2 piece', composition: 'Shirt and dupatta' },
  { id: 'p8', slug: 'unstitched-silk-shirt', name: 'Unstitched Silk Shirt', price: 15500, image: 'assets/model-banarasi.jpg', hoverImage: 'assets/fabric-banarasi.jpg', category: 'Unstitched', collection: 'unstitched', section: 'trending', inStock: true, isNew: true, description: 'Silk yardage with natural sheen.' },
  { id: 'p9', slug: 'pastel-hues', name: 'Pastel Hues', price: 12500, image: 'assets/model-chiffon.jpg', hoverImage: 'assets/fabric-chiffon.jpg', category: 'Unstitched', collection: 'unstitched', section: 'trending', inStock: true, isNew: true, onOrder: true, description: 'Chiffon shirt in pastel hues with embroidered neckline.', addons: [{ id: 'stitch', label: 'Designer Stitching', price: 5500 }, { id: 'slip', label: 'Slip Resham Silk', price: 1000 }, { id: 'pants', label: 'Pants — Korean Raw Silk', price: 3500 }] },
  { id: 'p10', slug: 'sunehri-dhoop', name: 'Sunehri Dhoop', price: 12500, image: 'assets/model-bandhani.jpg', hoverImage: 'assets/fabric-bandhani.jpg', category: 'Stitched', collection: 'stitched', section: 'trending', inStock: true, isNew: true, description: 'Light gold mesuri cottonnet ensemble.', variants: [{ id: 'semi', label: 'Semi-Stitched Shirt Only', price: 12500 }, { id: 'full', label: 'Stitched Two-Piece', price: 16500 }], addons: [{ id: 'stitched', label: 'Premium Stitched Finish', price: 4000 }] },
  { id: 'p11', slug: 'the-awadh-chikankari', name: 'The Awadh — Chikankari', price: 24600, image: 'assets/model-chikankari.jpg', hoverImage: 'assets/fabric-chikankari.jpg', category: 'Stitched', collection: 'stitched', section: 'trending', inStock: true, isNew: true, description: 'Lucknow chikankari whitework.' },
  { id: 'p12', slug: 'the-kutch-bandhani', name: 'The Kutch — Bandhani', price: 18900, image: 'assets/model-bandhani.jpg', hoverImage: 'assets/fabric-bandhani.jpg', category: 'Stitched', collection: 'stitched', section: 'trending', inStock: false, isNew: true, description: 'Resist-dye bandhani in festive palette.' },
  { id: 'p13', slug: 'black-white', name: 'Black & White', price: 25500, image: 'assets/model-net.jpg', hoverImage: 'assets/fabric-net.jpg', category: 'Stitched', collection: 'stitched', section: 'trending', inStock: false, isNew: true, description: 'Monochrome net with gilt accents.' },
  { id: 'p14', slug: 'chiffon-georgette-shirts', name: 'Chiffon Georgette Shirts', price: 16500, image: 'assets/model-chiffon.jpg', hoverImage: 'assets/fabric-chiffon.jpg', category: 'Unstitched', collection: 'unstitched', section: 'trending', inStock: false, isNew: true, description: 'Georgette-chiffon blend yardage.' },
  { id: 'p15', slug: 'moti-si-kiran', name: 'Moti si Kiran', price: 15000, image: 'assets/model-net.jpg', hoverImage: 'assets/fabric-net.jpg', category: 'Separates', collection: 'separates', section: 'trending', inStock: true, isNew: true, description: 'Pearl-like beadwork on net.' },
  { id: 'p16', slug: 'zarri', name: 'Zarri', price: 19500, image: 'assets/model-phulkari.jpg', hoverImage: 'assets/fabric-phulkari.jpg', category: 'Exclusive', collection: 'exclusive', section: 'trending', inStock: true, isNew: true, description: 'Plum chiffon two-piece with kamdani work.', sku: 'ZP101' },
  { id: 'p17', slug: 'the-kashi-banarasi', name: 'The Kashi — Banarasi Silk', price: 48000, image: 'assets/model-banarasi.jpg', hoverImage: 'assets/fabric-banarasi.jpg', category: 'Designer', collection: 'designer', section: 'trending', inStock: false, isNew: true, description: 'Handwoven mulberry silk with gold zari.' },
  { id: 'p18', slug: 'the-bagh-phulkari', name: 'The Bagh — Phulkari', price: 32000, image: 'assets/model-phulkari.jpg', hoverImage: 'assets/fabric-phulkari.jpg', category: 'Designer', collection: 'designer', section: 'trending', inStock: true, isNew: true, description: 'Garden phulkari motifs in floss silk.' },
  { id: 'p19', slug: 'the-nazm-net', name: 'The Nazm — Net & Gilt', price: 14200, image: 'assets/model-net.jpg', hoverImage: 'assets/fabric-net.jpg', category: 'Separates', collection: 'separates', section: 'separates', inStock: true, isNew: false, description: 'Sheer net with gold thread work.' },
  { id: 'p20', slug: 'artisan-edit', name: 'Artisan Signature Edit', price: 28500, image: 'assets/artisan.jpg', hoverImage: 'assets/fabric-banarasi.jpg', category: 'Designer', collection: 'designer', section: 'trending', inStock: true, isNew: true, description: 'Limited artisan-signed pieces from the atelier.' },
];

function enrichProduct(p, index) {
  const num = String(index + 1).padStart(3, '0');
  return {
    ...p,
    pieces: p.pieces || '2 piece',
    composition: p.composition || 'Shirt and dupatta',
    brand: p.brand || 'Rihaa',
    sku: p.sku || 'RH' + num,
    overview: p.overview || p.description,
    tags: p.tags || [p.category],
    specifications: p.specifications || [
      { label: 'Fabric', value: p.category === 'Unstitched' ? 'Premium yardage' : 'Premium blend' },
      { label: 'Care', value: 'Dry clean only' },
      { label: 'Origin', value: 'Handcrafted in Pakistan' },
    ],
    variants: p.variants || [],
    addons: p.addons || [],
    onOrder: !!p.onOrder,
    reviewCount: p.reviewCount ?? 0,
  };
}

const PRODUCTS = RAW_PRODUCTS.map(enrichProduct);

const COLLECTIONS = [
  { id: 'designer', title: 'Designer', href: 'designer.html', blurb: 'Signature atelier pieces and limited edits.' },
  { id: 'separates', title: 'Separates', href: 'separates.html', blurb: 'Dupattas, wraps, and separates to complete your look.' },
  { id: 'unstitched', title: 'Unstitched', href: 'unstitched.html', blurb: 'Unstitched lengths with optional stitching services.' },
  { id: 'stitched', title: 'Stitched', href: 'stitched.html', blurb: 'Ready and semi-stitched ensembles for every occasion.' },
  { id: 'exclusive', title: 'Exclusive Collection', href: 'exclusive.html', blurb: 'Festive exclusives with intricate hand work.' },
];

function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

function formatPrice(amount) {
  return 'Rs. ' + Math.round(amount).toLocaleString('en-PK');
}

function getProductsBySection(section) {
  return PRODUCTS.filter((p) => p.section === section);
}

function getProductsByCollection(collectionId) {
  return PRODUCTS.filter((p) => p.collection === collectionId);
}

function searchProducts(query) {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}

function getAvailabilityLabel(product) {
  if (!product.inStock && product.onOrder) return 'On Order Only';
  if (!product.inStock) return 'Out of Stock';
  return 'In Stock';
}
