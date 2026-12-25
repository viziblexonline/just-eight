import fs from 'node:fs'
import path from 'node:path'

const inventory = JSON.parse(
  fs.readFileSync(path.resolve('scripts/drive-inventory.json'), 'utf8'),
)

const FOLDER_META = {
  'Black Fringed Poncho Sweater': {
    audience: 'women',
    category: 'hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Inner Leggings': {
    audience: 'women',
    category: 'leggings',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Kids Caps': {
    audience: 'kids',
    category: 'caps',
    sizes: ['One Size'],
  },
  'Kids Gloves': {
    audience: 'kids',
    category: 'gloves',
    sizes: ['One Size'],
  },
  'Kids Jackets': {
    audience: 'kids',
    category: 'jackets',
    sizes: ['S', 'M', 'L'],
  },
  'Kids Shirts': {
    audience: 'kids',
    category: 'shirts',
    sizes: ['S', 'M', 'L'],
  },
  'Ladies Jeans': {
    audience: 'women',
    category: 'jeans',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Leather Men Gloves': {
    audience: 'men',
    category: 'gloves',
    sizes: ['One Size'],
  },
  'Men Belts': {
    audience: 'men',
    category: 'belts',
    sizes: ['One Size'],
  },
  'Men Caps': {
    audience: 'men',
    category: 'caps',
    sizes: ['One Size'],
  },
  'Men Shirts': {
    audience: 'men',
    category: 'shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'Men Socks': {
    audience: 'men',
    category: 'socks',
    sizes: ['One Size'],
  },
  'Men Trousers': {
    audience: 'men',
    category: 'trousers',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'Night Suits': {
    audience: 'women',
    category: 'night-suits',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'Unisex Adult Gloves': {
    audience: 'men',
    category: 'gloves',
    sizes: ['One Size'],
  },
}

const COLORS = {
  Black: '#0a0a0a',
  White: '#ffffff',
  Blue: '#1d4e89',
  Navy: '#0b1f3a',
  Red: '#b42318',
  Brown: '#7a4b2a',
  Grey: '#6b7280',
  Purple: '#6d28d9',
  Burgundy: '#7f1d1d',
  Pink: '#db2777',
  Green: '#166534',
  Teal: '#0f766e',
  Yellow: '#eab308',
  Orange: '#ea580c',
  Cream: '#f3ead7',
  Olive: '#556b2f',
  Magenta: '#c026d3',
  Lime: '#84cc16',
  Mint: '#86efac',
  Mustard: '#ca8a04',
  Charcoal: '#374151',
  Beige: '#d6c6a8',
}

const PONCHO_BACK = 'Black Fringed Poncho Sweater ( BACK ).png'

function range(from, to) {
  const files = []
  for (let i = from; i <= to; i += 1) files.push(`${i}.png`)
  return files
}

function night(subfolder, from, to) {
  return range(from, to).map((name) => `${subfolder}/${name}`)
}

const PRODUCT_GROUPS = [
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Bear Design Poncho',
    color: 'Black',
    files: ['Bear Design.png', 'Zendaya ( Bear ).png', 'Zendaya pose 2.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Birthday Design Poncho',
    color: 'Black',
    files: ['Birthday Design.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Butterfly Design Poncho',
    color: 'Black',
    files: ['butterfly.png', 'Butterfly pose 2.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Cloud Design Poncho',
    color: 'Black',
    files: ['Cloud Design.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Heart Design Poncho',
    color: 'Black',
    files: ['Heart Design.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Looney Tunes Poncho',
    color: 'Black',
    files: ['Looney Tunes.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Mickey Mouse Poncho',
    color: 'Black',
    files: ['Mickey Mouse.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Pink Bear Poncho',
    color: 'Black',
    files: ['pink bear.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Pink Women Poncho',
    color: 'Black',
    files: ['Pink Women.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Tom and Jerry Poncho',
    color: 'Black',
    files: ['Tom & Jerry.png', PONCHO_BACK],
  },
  {
    folder: 'Black Fringed Poncho Sweater',
    name: 'Tree Design Poncho',
    color: 'Black',
    files: ['Tree Design.png', 'Tree Pose 2.png', 'tree 3.png', PONCHO_BACK],
  },

  {
    folder: 'Inner Leggings',
    name: 'Navy Inner Leggings',
    color: 'Navy',
    files: ['2.png', 'Blue 1.png', 'Blue 2.png', 'Blue 3.png'],
  },
  {
    folder: 'Inner Leggings',
    name: 'Heather Grey Thermal Set',
    color: 'Grey',
    files: ['5.png', '6.png', '7.png', '8.png'],
  },
  {
    folder: 'Inner Leggings',
    name: 'Heather Grey Lounge Set',
    color: 'Grey',
    files: ['caknfaf.png', '9.png', '10.png', '11.png', '12.png'],
  },
  {
    folder: 'Inner Leggings',
    name: 'Dark Grey Inner Leggings',
    color: 'Grey',
    files: ['Dark Grey.png', 'darkgrey.png'],
  },
  {
    folder: 'Inner Leggings',
    name: 'Light Grey Thermal Set',
    color: 'Grey',
    files: ['Inner Leggings 1.png', 'Inner Legging 2.png', 'Inner Legging 3.png', 'Inner Legging 4.png'],
  },

  {
    folder: 'Kids Caps',
    name: 'Kids Blue Beanie',
    color: 'Blue',
    files: ['Blue Cap on kid.png', 'Dark Grey.png'],
  },
  {
    folder: 'Kids Caps',
    name: 'Kids Brown Beanie',
    color: 'Brown',
    files: ['Brown.png', 'brown cap on kid.png'],
  },
  {
    folder: 'Kids Caps',
    name: 'Kids Light Brown Beanie',
    color: 'Brown',
    files: ['light brown.png'],
  },
  {
    folder: 'Kids Caps',
    name: 'Kids Purple Beanie',
    color: 'Purple',
    files: ['Purple Cap.png'],
  },
  {
    folder: 'Kids Caps',
    name: 'Kids Red Beanie',
    color: 'Red',
    files: ['Red Cap.png', 'Red Cap 1.png', 'Red Cap 2.png', 'Red Cap 3.png', 'Red Cap 4.png'],
  },

  {
    folder: 'Kids Gloves',
    name: 'Kids Black Gloves',
    color: 'Black',
    files: [
      'black gloves showcase.png',
      'Emma ( Black).png',
      'John (  Black).png',
      'Zendaya ( Black.png',
    ],
  },
  {
    folder: 'Kids Gloves',
    name: 'Kids Blue Gloves',
    color: 'Blue',
    files: [
      'Blue gloves showcase.png',
      'Emma (Blue).png',
      'John (Blue).png',
      'Zendaya (Blue).png',
    ],
  },
  {
    folder: 'Kids Gloves',
    name: 'Kids Brown Gloves',
    color: 'Brown',
    files: [
      'brown gloves showcase.png',
      'Emma (Brown).png',
      'John Brown.png',
      'Zendaya (Brown).png',
    ],
  },
  {
    folder: 'Kids Gloves',
    name: 'Kids Burgundy Gloves',
    color: 'Burgundy',
    files: [
      'burgundy gloves showcase.png',
      'Emma ( Burgundy).png',
      'John ( Burgundy).png',
      'Zendaya ( Burgundy ).png',
    ],
  },
  {
    folder: 'Kids Gloves',
    name: 'Kids Grey Gloves',
    color: 'Grey',
    files: [
      'Grey Gloves showcase.png',
      'Emma (Grey).png',
      'John ( Grey).png',
      'Zendaya (Grey).png',
    ],
  },
  {
    folder: 'Kids Gloves',
    name: 'Kids Red Gloves',
    color: 'Red',
    files: [
      'red gloves showcase.png',
      'Emma ( Red).png',
      'John ( Red).png',
      'Zendaya ( Red).png',
    ],
  },

  {
    folder: 'Kids Jackets',
    name: 'Kids Blue Hooded Puffer Vest',
    color: 'Blue',
    files: ['Blue Jacket 1.png', 'Blue Jacket 2.png'],
  },
  {
    folder: 'Kids Jackets',
    name: 'Kids Grey Hooded Puffer Vest',
    color: 'Grey',
    files: ['Grey Jacket 1.png', 'Grey with cap.png', 'Grey with cap back.png'],
  },

  {
    folder: 'Kids Shirts',
    name: 'Kids Brown MarKhor Long Sleeve',
    color: 'Brown',
    files: range(1, 4),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Teal MarKhor Long Sleeve',
    color: 'Teal',
    files: range(5, 8),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Yellow MarKhor Long Sleeve',
    color: 'Yellow',
    files: range(9, 12),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Black MarKhor Long Sleeve',
    color: 'Black',
    files: ['16.png', '13.png', '14.png', '15.png', '17.png'],
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Red Stripe Long Sleeve',
    color: 'Red',
    files: range(18, 21),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Teal Stripe Long Sleeve',
    color: 'Teal',
    files: range(22, 25),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Grey Stripe Long Sleeve',
    color: 'Grey',
    files: range(26, 29),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Olive Stripe Long Sleeve',
    color: 'Olive',
    files: range(30, 33),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Navy MarKhor Long Sleeve',
    color: 'Navy',
    files: range(34, 37),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Yellow Stripe Long Sleeve',
    color: 'Yellow',
    files: range(38, 41),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Orange Stripe Long Sleeve',
    color: 'Orange',
    files: range(42, 45),
  },
  {
    folder: 'Kids Shirts',
    name: 'Kids Red MarKhor Long Sleeve',
    color: 'Red',
    files: range(46, 49),
  },

  {
    folder: 'Ladies Jeans',
    name: 'Dusty Rose Wide Leg Jeans',
    color: 'Pink',
    files: range(1, 3),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Mid Blue Slim Jeans',
    color: 'Blue',
    files: range(4, 6),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Cream Straight Jeans',
    color: 'Cream',
    files: range(7, 9),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Black Denim Maxi Skirt',
    color: 'Black',
    files: range(10, 12),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Light Blue Floral Jeans',
    color: 'Blue',
    files: range(13, 14),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Black Cargo Jeans',
    color: 'Black',
    files: range(15, 17),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Mid Blue Straight Jeans',
    color: 'Blue',
    files: range(18, 20),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Mid Blue Wide Jeans',
    color: 'Blue',
    files: range(21, 23),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Grey Leopard Wide Jeans',
    color: 'Grey',
    files: range(24, 26),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Blue Floral Wide Jeans',
    color: 'Blue',
    files: range(27, 28),
  },
  {
    folder: 'Ladies Jeans',
    name: 'Light Blue Butterfly Jeans',
    color: 'Blue',
    files: ['29.png', '32.png', '30.png', '31.png'],
  },

  {
    folder: 'Leather Men Gloves',
    name: 'Black Leather Gloves',
    color: 'Black',
    files: range(1, 3),
  },
  {
    folder: 'Leather Men Gloves',
    name: 'Brown Leather Gloves',
    color: 'Brown',
    files: range(4, 6),
  },

  {
    folder: 'Men Belts',
    name: 'Black Textured Leather Belt',
    color: 'Black',
    files: range(1, 3),
  },
  {
    folder: 'Men Belts',
    name: 'White Floral Belt',
    color: 'White',
    files: range(4, 6),
  },
  {
    folder: 'Men Belts',
    name: 'Cognac Leather Belt',
    color: 'Brown',
    files: range(7, 9),
  },
  {
    folder: 'Men Belts',
    name: 'Black Classic Leather Belt',
    color: 'Black',
    files: range(10, 12),
  },
  {
    folder: 'Men Belts',
    name: 'Dark Brown Leather Belt',
    color: 'Brown',
    files: range(13, 14),
  },

  {
    folder: 'Men Caps',
    name: 'Grey Check Beanie',
    color: 'Grey',
    files: range(1, 4),
  },
  {
    folder: 'Men Caps',
    name: 'Green Check Beanie',
    color: 'Green',
    files: range(5, 8),
  },

  {
    folder: 'Men Shirts',
    name: 'Black Patterned Shirt',
    color: 'Black',
    files: range(1, 4),
  },
  {
    folder: 'Men Shirts',
    name: 'Grey Red Plaid Shirt',
    color: 'Grey',
    files: range(5, 8),
  },
  {
    folder: 'Men Shirts',
    name: 'White Dress Shirt',
    color: 'White',
    files: range(9, 12),
  },
  {
    folder: 'Men Shirts',
    name: 'Cream Dress Shirt',
    color: 'Cream',
    files: ['16.png', '13.png', '14.png', '15.png'],
  },
  {
    folder: 'Men Shirts',
    name: 'Olive Patterned Shirt',
    color: 'Olive',
    files: range(17, 20),
  },
  {
    folder: 'Men Shirts',
    name: 'Grey Burgundy Plaid Shirt',
    color: 'Grey',
    files: range(21, 24),
  },
  {
    folder: 'Men Shirts',
    name: 'Burgundy Patterned Shirt',
    color: 'Burgundy',
    files: ['25.png', '26.png', '27.png', '28.png', '34.png', '35.png'],
  },
  {
    folder: 'Men Shirts',
    name: 'Black Icon Pattern Shirt',
    color: 'Black',
    files: range(29, 32),
  },
  {
    folder: 'Men Shirts',
    name: 'Brown Crew Neck Sweater',
    color: 'Brown',
    files: ['33.png'],
  },
  {
    folder: 'Men Shirts',
    name: 'Blue Plaid Shirt',
    color: 'Blue',
    files: range(36, 39),
  },
  {
    folder: 'Men Shirts',
    name: 'Charcoal Sweatshirt',
    color: 'Charcoal',
    files: range(40, 43),
  },
  {
    folder: 'Men Shirts',
    name: 'Olive Sweatshirt',
    color: 'Olive',
    files: range(44, 48),
  },
  {
    folder: 'Men Shirts',
    name: 'Grey Patterned Shirt',
    color: 'Grey',
    files: range(49, 52),
  },
  {
    folder: 'Men Shirts',
    name: 'Black White Check Shirt',
    color: 'Black',
    files: range(53, 56),
  },
  {
    folder: 'Men Shirts',
    name: 'Olive Black Check Shirt',
    color: 'Olive',
    files: range(57, 60),
  },
  {
    folder: 'Men Shirts',
    name: 'Navy White Check Shirt',
    color: 'Navy',
    files: range(61, 64),
  },
  {
    folder: 'Men Shirts',
    name: 'Navy Beige Plaid Shirt',
    color: 'Navy',
    files: range(65, 69),
  },
  {
    folder: 'Men Shirts',
    name: 'Grey Plaid Shirt',
    color: 'Grey',
    files: range(70, 73),
  },
  {
    folder: 'Men Shirts',
    name: 'Pink Grey Plaid Shirt',
    color: 'Pink',
    files: range(74, 77),
  },
  {
    folder: 'Men Shirts',
    name: 'Navy Pink Plaid Shirt',
    color: 'Navy',
    files: range(78, 81),
  },

  {
    folder: 'Men Socks',
    name: 'Olive Fair Isle Socks',
    color: 'Olive',
    files: range(1, 2),
  },
  {
    folder: 'Men Socks',
    name: 'Grey Orange Fair Isle Socks',
    color: 'Grey',
    files: range(3, 5),
  },
  {
    folder: 'Men Socks',
    name: 'Black Neon Dot Socks',
    color: 'Black',
    files: range(6, 8),
  },
  {
    folder: 'Men Socks',
    name: 'Burgundy Pattern Socks',
    color: 'Burgundy',
    files: range(9, 11),
  },
  {
    folder: 'Men Socks',
    name: 'Black Motif Socks',
    color: 'Black',
    files: range(12, 14),
  },
  {
    folder: 'Men Socks',
    name: 'Black Diamond Socks',
    color: 'Black',
    files: range(15, 17),
  },
  {
    folder: 'Men Socks',
    name: 'Green Diamond Socks',
    color: 'Green',
    files: range(18, 20),
  },
  {
    folder: 'Men Socks',
    name: 'Charcoal Motif Socks',
    color: 'Charcoal',
    files: range(21, 23),
  },
  {
    folder: 'Men Socks',
    name: 'Brown Stripe Socks',
    color: 'Brown',
    files: range(24, 26),
  },

  {
    folder: 'Men Trousers',
    name: 'Black Cargo Trousers',
    color: 'Black',
    files: range(1, 4),
  },
  {
    folder: 'Men Trousers',
    name: 'Light Blue Jeans',
    color: 'Blue',
    files: ['6.png', '5.png', '7.png', '8.png'],
  },
  {
    folder: 'Men Trousers',
    name: 'Royal Blue Cargo Trousers',
    color: 'Blue',
    files: range(9, 12),
  },
  {
    folder: 'Men Trousers',
    name: 'Burgundy Trousers',
    color: 'Burgundy',
    files: ['14.png', '13.png', '15.png', '16.png'],
  },

  {
    folder: 'Night Suits',
    name: 'Teal Striped Night Suit',
    color: 'Teal',
    files: night('Other Night Suits', 1, 4),
  },
  {
    folder: 'Night Suits',
    name: 'Red Butterfly Night Suit',
    color: 'Red',
    files: night('Other Night Suits', 5, 8),
  },
  {
    folder: 'Night Suits',
    name: 'Magenta Butterfly Night Suit',
    color: 'Magenta',
    files: night('Other Night Suits', 9, 12),
  },
  {
    folder: 'Night Suits',
    name: 'Lime Butterfly Night Suit',
    color: 'Lime',
    files: night('Other Night Suits', 13, 16),
  },
  {
    folder: 'Night Suits',
    name: 'Magenta Coffee Night Suit',
    color: 'Magenta',
    files: night('Other Night Suits', 17, 20),
  },
  {
    folder: 'Night Suits',
    name: 'Red Minnie Night Suit',
    color: 'Red',
    files: night('Other Night Suits', 21, 24),
  },
  {
    folder: 'Night Suits',
    name: 'Black Donald Heart Night Suit',
    color: 'Black',
    files: night('Other Night Suits', 25, 28),
  },
  {
    folder: 'Night Suits',
    name: 'White Smiley Night Suit',
    color: 'White',
    files: night('Other Night Suits', 29, 32),
  },
  {
    folder: 'Night Suits',
    name: 'Pink Daisy Night Suit',
    color: 'Pink',
    files: night('Other Night Suits', 33, 36),
  },
  {
    folder: 'Night Suits',
    name: 'Yellow Stripe Night Suit',
    color: 'Yellow',
    files: night('Other Night Suits', 37, 40),
  },
  {
    folder: 'Night Suits',
    name: 'Mustard Heart Night Suit',
    color: 'Mustard',
    files: night('Other Night Suits', 41, 44),
  },
  {
    folder: 'Night Suits',
    name: 'Mint Butterfly Night Suit',
    color: 'Mint',
    files: night('Other Night Suits', 45, 48),
  },
  {
    folder: 'Night Suits',
    name: 'White Princess Night Suit',
    color: 'White',
    files: night('Other Night Suits', 49, 52),
  },
  {
    folder: 'Night Suits',
    name: 'Red Smile Night Suit',
    color: 'Red',
    files: night('Other Night Suits', 53, 56),
  },
  {
    folder: 'Night Suits',
    name: 'Black Heart Night Suit',
    color: 'Black',
    files: night('Other Night Suits', 57, 60),
  },
  {
    folder: 'Night Suits',
    name: 'Dusty Rose Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 1, 4),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Heart Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 5, 9),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Daisy Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 10, 13),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Love Script Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 14, 17),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Puzzle Heart Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 18, 21),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Let Me Sleep Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 22, 25),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Love Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 26, 29),
  },
  {
    folder: 'Night Suits',
    name: 'Mauve Heart Tank Night Suit',
    color: 'Pink',
    files: night('Pink Night Suits', 30, 33),
  },

  {
    folder: 'Unisex Adult Gloves',
    name: 'Burgundy Knit Gloves',
    color: 'Burgundy',
    files: range(1, 5),
  },
  {
    folder: 'Unisex Adult Gloves',
    name: 'Navy Knit Gloves',
    color: 'Navy',
    files: ['6.png', '7.png', '8.png', '13.png', '14.png'],
  },
  {
    folder: 'Unisex Adult Gloves',
    name: 'Forest Green Knit Gloves',
    color: 'Green',
    files: ['9.png', '10.png', '11.png', '15.png'],
  },
  {
    folder: 'Unisex Adult Gloves',
    name: 'Black Knit Gloves',
    color: 'Black',
    files: ['12.png'],
  },
]

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function imageUrl(id) {
  return `https://lh3.googleusercontent.com/d/${id}=w1400`
}

function resolveFile(folder, spec) {
  const expectedPath = spec.includes('/') ? `${folder}/${spec}` : `${folder}/${spec}`
  const match = inventory.files.find(
    (file) => file.kind === 'image' && file.path === expectedPath,
  )
  if (!match) {
    throw new Error(`Missing Drive file: ${expectedPath}`)
  }
  return match
}

const usedPaths = new Set()
const products = []
const slugCounts = new Map()

for (const [index, group] of PRODUCT_GROUPS.entries()) {
  const meta = FOLDER_META[group.folder]
  if (!meta) throw new Error(`Unknown folder: ${group.folder}`)
  if (!COLORS[group.color]) throw new Error(`Unknown color ${group.color} for ${group.name}`)

  const files = group.files.map((spec) => resolveFile(group.folder, spec))
  for (const file of files) usedPaths.add(file.path)

  const slugBase = slugify(group.name)
  const seen = slugCounts.get(slugBase) ?? 0
  slugCounts.set(slugBase, seen + 1)
  const slug = seen === 0 ? slugBase : `${slugBase}-${seen + 1}`
  const images = files.map((file) => imageUrl(file.id))
  const color = { name: group.color, hex: COLORS[group.color] }

  products.push({
    id: `drive-${String(index + 1).padStart(3, '0')}`,
    slug,
    name: group.name,
    description: `${group.name} from the Just Eight collection. Everyday piece with a clean finish, priced at £8.`,
    details: [
      `${group.folder} edit`,
      'Just Eight £8 wardrobe',
      `${group.color} is the default colour`,
    ],
    care: ['Follow the care label', 'Wash with similar colours'],
    price: 8,
    category: meta.category,
    audience: meta.audience,
    images,
    gallery: images.map((url) => ({ url, colorName: group.color })),
    videos: [],
    sizes: meta.sizes,
    colors: [color],
    stock: 24,
    featured: index < 12,
    newArrival: true,
    bestSeller: index % 7 === 0,
    popularity: 90 - (index % 40),
    createdAt: '2026-12-25',
    isDemo: false,
  })
}

const unused = inventory.files.filter(
  (file) => file.kind === 'image' && !usedPaths.has(file.path),
)
if (unused.length) {
  throw new Error(
    `Ungrouped images:\n${unused.map((file) => file.path).join('\n')}`,
  )
}

const numberedNames = products.filter((product) =>
  /\b\d+\b/.test(product.name) || /night suit \d/i.test(product.name),
)
if (numberedNames.length) {
  throw new Error(
    `Numbered product names remain: ${numberedNames.map((p) => p.name).join(', ')}`,
  )
}

const categoryImages = {}
for (const product of products) {
  if (!categoryImages[product.category]) {
    categoryImages[product.category] = product.images[0]
  }
}

const out = `/* Auto-generated from Google Drive product images. Do not edit by hand. */
import type { Product } from '../types'

export const driveProducts: Product[] = ${JSON.stringify(products, null, 2)}

export const driveImageCount = ${inventory.images}
export const driveVideoCount = ${inventory.videos}
export const driveProductCount = ${products.length}
export const driveCategoryImages: Record<string, string> = ${JSON.stringify(categoryImages, null, 2)}
`

fs.writeFileSync(path.resolve('src/data/driveProducts.ts'), out)

const multiImage = products.filter((product) => product.images.length > 1).length
console.log(
  JSON.stringify(
    {
      images: inventory.images,
      videos: inventory.videos,
      previousProducts: 389,
      products: products.length,
      consolidatedAway: 389 - products.length,
      multiImageProducts: multiImage,
      sample: products.slice(0, 12).map((product) => ({
        name: product.name,
        images: product.images.length,
        color: product.colors[0].name,
        category: product.category,
      })),
    },
    null,
    2,
  ),
)
