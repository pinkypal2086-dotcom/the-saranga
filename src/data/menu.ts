/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem } from '../types';

export const MENU_CATEGORIES = [
  { id: 'all', name: 'All Masterpieces' },
  { id: 'starters', name: 'Starters' },
  { id: 'tandoori', name: 'Tandoori Specialties' },
  { id: 'paneer', name: 'Paneer Dishes' },
  { id: 'chaap', name: 'Chaap Specialties' },
  { id: 'chinese', name: 'Chinese Favorites' },
  { id: 'rice-noodles', name: 'Noodles & Rice' },
  { id: 'thalis', name: 'Royal Thalis' },
  { id: 'main-course', name: 'Indian Main Course' },
  { id: 'combos', name: 'Signature Combos' },
  { id: 'desserts', name: 'Desserts' }
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-hara-bhara',
    name: 'Hara Bhara Kabab',
    description: 'Crispy fried spinach, green peas, and potato patties seasoned with royal spices and coated with breadcrumbs.',
    price: 140,
    category: 'starters',
    isSignature: false,
    tags: ['Crispy', 'Healthy'],
    image: 'https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'st-tandoori-momos',
    name: 'Tandoori Momos (8 Pcs)',
    description: 'Delicate vegetable-filled dumplings marinated in rich tandoori yogurt spice and smoke-grilled to perfection.',
    price: 150,
    category: 'starters',
    isSignature: true,
    isSpicy: true,
    tags: ['Best Seller', 'Smokey'],
    image: 'https://images.unsplash.com/photo-1625220194771-7ebded0d90ae?auto=format&fit=crop&q=80&w=600'
  },
  
  // Tandoori Specialties
  {
    id: 'tand-paneer-tikka',
    name: 'Classic Paneer Tikka',
    description: 'Fresh blocks of soft cottage cheese marinated in a luxurious matha-yogurt and mustard seed paste, baked in the clay tandoor.',
    price: 210,
    category: 'tandoori',
    isSignature: true,
    tags: ['Chef\'s recommendation', 'Mildly Spiced'],
    image: 'https://images.unsplash.com/photo-1567184146200-c4477753defa?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tand-paneer-malai',
    name: 'Paneer Malai Tikka',
    description: 'Rich, melt-in-mouth cottage cheese marinated in cashew nut paste, fresh cream, cardamoms, and mild delicate spices.',
    price: 220,
    category: 'tandoori',
    isSignature: false,
    tags: ['Creamy', 'Mild'],
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tand-paneer-achari',
    name: 'Paneer Achari Tikka',
    description: 'Zesty and tangy tandoor-roasted cottage cheese marinated with Punjabi pickle spices, coriander, and crushed chili flakes.',
    price: 210,
    category: 'tandoori',
    isSignature: false,
    isSpicy: true,
    tags: ['Tangy', 'Fiery'],
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=600'
  },
 
  // Paneer Dishes
  {
    id: 'pan-butter-masala',
    name: 'Paneer Butter Masala',
    description: 'Our pride. Soft golden-fried cottage cheese cooked in a silky, rich tomato-cashew gravy with notes of sweet honey and fresh butter.',
    price: 180,
    category: 'paneer',
    isSignature: true,
    tags: ['Legendary', 'Rich'],
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pan-kadhai',
    name: 'Kadhai Paneer',
    description: 'Tender paneer batons tossed with bell peppers, onions, and freshly ground coriander-red chili spices in a thick iron wok.',
    price: 180,
    category: 'paneer',
    isSignature: false,
    isSpicy: true,
    tags: ['Traditional', 'Medium Spicy'],
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=600'
  },
 
  // Chaap Specialties
  {
    id: 'ch-malai-soya',
    name: 'Aromatic Malai Soya Chaap',
    description: 'Soya chaap sticks marinated with cashew nut paste, double cream, and green cardamom, clay-roasted for a rich smokey feel.',
    price: 160,
    category: 'chaap',
    isSignature: true,
    tags: ['Popular', 'Creamy'],
    image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ch-masala-soya',
    name: 'Spicy Masala Soya Chaap',
    description: 'Barbequed soy strips tossed in a fiery Punjabi onion-tomato gravy with chopped coriander and ginger juliennes.',
    price: 150,
    category: 'chaap',
    isSignature: false,
    isSpicy: true,
    tags: ['Hot', 'Zesty'],
    image: 'https://images.unsplash.com/photo-1585806263596-f9f4a08af3db?auto=format&fit=crop&q=80&w=600'
  },

  // Chinese Favorites
  {
    id: 'cn-manchurian',
    name: 'Veg Manchurian (Dry/Gravy)',
    description: 'Hand-rolled golden vegetable crispy fritters tossed in our signature garlic-ginger cilantro soy-sauce reduction.',
    price: 140,
    category: 'chinese',
    isSignature: false,
    tags: ['Salty-Sweet', 'Oriental'],
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cn-chilli-paneer',
    name: 'Wok-Style Chilli Paneer',
    description: 'Crisped fresh paneer cubes stir-fried with diced bell peppers, red onion skins, and green chilies in standard dark soya broth.',
    price: 170,
    category: 'chinese',
    isSignature: true,
    isSpicy: true,
    tags: ['Hot Seller', 'Wok-fired'],
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=600'
  },

  // Noodles & Rice
  {
    id: 'rn-hakka-noodles',
    name: 'Golden Hakka Noodles',
    description: 'Fine high-temperature stir-fried thin noodles tossed with white cabbage, julienne carrots, capsicums, and master soy spices.',
    price: 130,
    category: 'rice-noodles',
    isSignature: false,
    tags: ['Street Style', 'Vibrant'],
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rn-fried-rice',
    name: 'Aromatic Veg Fried Rice',
    description: 'Wok-tossed long-grain basmati rice with finely diced seasonal greens, spring onions, and a splash of sesame aromatic oil.',
    price: 130,
    category: 'rice-noodles',
    isSignature: false,
    tags: ['Steaming', 'Classic'],
    image: 'https://images.unsplash.com/photo-1603133872847-1114b5f4013d?auto=format&fit=crop&q=80&w=600'
  },

  // Thalis
  {
    id: 'th-royal',
    name: 'The Saranga Royal Thali',
    description: 'A magnificent feast containing Paneer Butter Masala, Dal Makhani, Mixed Veg, Boondi Raita, Jeera Rice, 2 Butter Naan, and Sweet Rasmalai.',
    price: 240,
    category: 'thalis',
    isSignature: true,
    tags: ['Complete Meal', 'Best Value'],
    image: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAE5ABjDeSx7BKnrys5hbjkxixeudkR0_Cpv5sUZS3ZPV4OVnItzklHy-W1SbMi0ZnEQlI0Xwm3XfYccF4p9LH1bjCC9Lhsg38pp0G7GS_rKFwuLUKc9-mxiOurHA4_AjOVatwVm1FJrs6U=s1360-w1360-h1020-rw'
  },
  {
    id: 'th-deluxe',
    name: 'Executive Lunch Thali',
    description: 'A wholesome meal of Kadhai Paneer, Yellow Dal Tadka, Seasonal Sabzi, Veg Pulao, 3 Butter Rotis, Salad, and a Gulab Jamun.',
    price: 190,
    category: 'thalis',
    isSignature: false,
    tags: ['Popular Lunch', 'Satisfying'],
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600'
  },

  // Indian Main Course
  {
    id: 'mc-dal-makhani',
    name: 'Slow-Cooked Dal Makhani',
    description: 'Black lentils and kidney beans simmered for over 18 hours in the clay tandoor hearth, finished with churned white butter.',
    price: 150,
    category: 'main-course',
    isSignature: true,
    tags: ['18-Hour Brew', 'Velvety'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mc-dal-tadka',
    name: 'Yellow Dal Tadka Special',
    description: 'Split yellow pigeon-peas tempered twice with direct flame-tossed cumin seeds, crisp dark red chilies, and pure ghee.',
    price: 130,
    category: 'main-course',
    isSignature: false,
    tags: ['Light & Homely', 'Comfort Food'],
    image: 'https://images.unsplash.com/photo-1585851970295-0befd7534449?auto=format&fit=crop&q=80&w=600'
  },

  // Signature Combos
  {
    id: 'cb-naan-paneer',
    name: 'Paneer Butter Masala + Butter Naan Combo',
    description: 'A premium serving of buttery Paneer Gravy served hot alongside two fresh, piping flaky tandoor-baked Butter Naans.',
    price: 180,
    category: 'combos',
    isSignature: true,
    tags: ['All-Time Favorite'],
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cb-manchurian-rice',
    name: 'Chilli Paneer / Manchurian + Fried Rice Combo',
    description: 'A rich bowl of sizzling wok-fried rice served with luscious saucy Chilli Paneer or Veg Manchurian.',
    price: 170,
    category: 'combos',
    isSignature: false,
    tags: ['Indo-Chinese Fusion'],
    image: 'https://images.unsplash.com/photo-1603133872847-1114b5f4013d?auto=format&fit=crop&q=80&w=600'
  },

  // Desserts
  {
    id: 'ds-gulab-jamun',
    name: 'Warm Rose-Water Gulab Jamun (2 Pcs)',
    description: 'Soft dumpling pearls of evaporated milk solids golden fried, steeped in a delicate warm green-cardamom and rose syrup.',
    price: 60,
    category: 'desserts',
    isSignature: false,
    tags: ['Classic Sweet', 'Served Warm'],
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ds-rasmalai',
    name: 'Kesar Saffron Rasmalai (2 Pcs)',
    description: 'Mouth-soft flattened cottage cheese disks soaked in chilled thick sweetened saffron milk infused with almond flakes.',
    price: 80,
    category: 'desserts',
    isSignature: true,
    tags: ['Imperial Sweet', 'Chilled'],
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600'
  }
];
