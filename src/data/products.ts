import { toKobo } from '../lib/currency'
import type { Product } from '../types/products'

const p = (id: string, name: string, category: string, naira: number, stock: number): Product => ({
  id,
  name,
  description: `${name}, delivered fresh to your door.`,
  priceKobo: toKobo(naira),
  category,
  image: '',
  stock,
})

export const products: Product[] = [
  p('rice-5kg', 'Long Grain Rice 5kg', 'Grains', 9500, 40),
  p('beans-2kg', 'Brown Beans 2kg', 'Grains', 3800, 30),
  p('garri-2kg', 'White Garri 2kg', 'Grains', 2200, 50),
  p('yam-flour-1kg', 'Yam Flour 1kg', 'Grains', 1800, 25),
  p('tomatoes-1kg', 'Fresh Tomatoes 1kg', 'Vegetables', 1500, 20),
  p('onions-1kg', 'Onions 1kg', 'Vegetables', 1200, 35),
  p('peppers-500g', 'Fresh Peppers 500g', 'Vegetables', 1000, 18),
  p('spinach-bunch', 'Spinach Bunch', 'Vegetables', 500, 4),
  p('plantain-bunch', 'Plantain Bunch', 'Fruits', 2500, 15),
  p('bananas-6', 'Bananas (6)', 'Fruits', 800, 22),
  p('oranges-10', 'Oranges (10)', 'Fruits', 1500, 12),
  p('pineapple', 'Pineapple', 'Fruits', 1800, 0),
  p('zobo-1l', 'Zobo Drink 1L', 'Drinks', 1200, 30),
  p('water-12pack', 'Bottled Water 12-pack', 'Drinks', 2400, 60),
  p('orange-juice-1l', 'Fresh Orange Juice 1L', 'Drinks', 2000, 14),
  p('malt-6pack', 'Malted Drink 6-pack', 'Drinks', 4200, 20),
  p('curry-100g', 'Curry Powder 100g', 'Spices', 700, 45),
  p('thyme-50g', 'Thyme 50g', 'Spices', 500, 40),
  p('crayfish-200g', 'Ground Crayfish 200g', 'Spices', 2800, 16),
  p('seasoning-cubes', 'Seasoning Cubes (50)', 'Spices', 1500, 55),
]