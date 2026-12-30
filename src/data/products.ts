export type CategoryId = 'cakes' | 'pastries' | 'macarons' | 'chocolates'

export interface Category {
  id: CategoryId
  title: string
  description: string
  image: string
  alt: string
}

export interface Product {
  id: string
  name: string
  description: string
  /** Sample price in AZN */
  price: number
  unit: string
  category: CategoryId
  image: string
  alt: string
}

export const categories: Category[] = [
  {
    id: 'cakes',
    title: 'Signature Cakes',
    description: 'Mousse, sponge and glaze, made to be shared at the table.',
    image: 'category-cakes',
    alt: 'Chocolate cake from the signature cake collection',
  },
  {
    id: 'pastries',
    title: 'French Pastries',
    description: 'Laminated doughs, filled choux and fruit tarts.',
    image: 'category-pastries',
    alt: 'Croissants and pains au chocolat on beige linen',
  },
  {
    id: 'macarons',
    title: 'Macarons',
    description: 'Almond shells around ganache, fruit and buttercream.',
    image: 'category-macarons',
    alt: 'Tower of ivory, rose, pistachio and cocoa macarons',
  },
  {
    id: 'chocolates',
    title: 'Fine Chocolates',
    description: 'Bonbons and truffles, boxed for giving or keeping.',
    image: 'category-chocolates',
    alt: 'Dark chocolate bonbons with gold brushstrokes on brown marble',
  },
]

export const products: Product[] = [
  {
    id: 'signature-chocolate-cake',
    name: 'Signature Chocolate Cake',
    description: 'Dark chocolate mousse over cocoa sponge, under a mirror glaze.',
    price: 68,
    unit: 'serves 8',
    category: 'cakes',
    image: 'product-chocolate-cake',
    alt: 'Whole chocolate cake with a dark glaze',
  },
  {
    id: 'pistachio-eclair',
    name: 'Pistachio Éclair',
    description: 'Choux filled with pistachio cream and finished with crushed nuts.',
    price: 9,
    unit: 'each',
    category: 'pastries',
    image: 'product-pistachio-eclair',
    alt: 'Two pistachio éclairs on a white tray',
  },
  {
    id: 'macaron-selection',
    name: 'Macaron Selection',
    description: 'Cocoa, rose, pistachio and vanilla, in an ivory gift box.',
    price: 42,
    unit: 'box of 14',
    category: 'macarons',
    image: 'product-macaron-selection',
    alt: 'Box of assorted macarons',
  },
  {
    id: 'praline-bonbon-box',
    name: 'Praline Bonbon Box',
    description: 'Hazelnut praline, salted caramel and coffee ganache.',
    price: 62,
    unit: 'box of 24',
    category: 'chocolates',
    image: 'product-bonbon-box',
    alt: 'Box of assorted chocolate bonbons',
  },
  {
    id: 'strawberry-tart',
    name: 'Strawberry Tart',
    description: 'Crisp shortcrust, vanilla crème pâtissière, glazed strawberries.',
    price: 14,
    unit: 'each',
    category: 'pastries',
    image: 'product-strawberry-tart',
    alt: 'Strawberry tart with glazed fruit',
  },
  {
    id: 'vanilla-raspberry-cake',
    name: 'Vanilla Raspberry Cake',
    description: 'Vanilla sponge, raspberry compote and light buttercream.',
    price: 62,
    unit: 'serves 8',
    category: 'cakes',
    image: 'product-raspberry-cake',
    alt: 'Vanilla cake with fresh raspberries',
  },
  {
    id: 'cocoa-truffles',
    name: 'Cocoa Truffles',
    description: 'Soft dark ganache, rolled by hand in bitter cocoa.',
    price: 28,
    unit: 'box of 9',
    category: 'chocolates',
    image: 'product-truffles',
    alt: 'Chocolate truffles dusted with cocoa',
  },
  {
    id: 'rose-raspberry-macarons',
    name: 'Rose Raspberry Macarons',
    description: 'Rose buttercream around a sharp raspberry centre.',
    price: 20,
    unit: 'box of 6',
    category: 'macarons',
    image: 'product-rose-macarons',
    alt: 'Pink rose and raspberry macarons',
  },
]
