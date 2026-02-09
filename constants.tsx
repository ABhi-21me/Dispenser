
import { Beverage } from './types';

export const BEVERAGES: Beverage[] = [
  {
    id: 'laphroaig-10',
    name: 'Laphroaig 10yr',
    category: 'Single Malt',
    type: 'Peaty & Intense',
    description: 'A classic Islay malt with a bold, smoky character. Known for its medicinal, sea-salt peat and long-lingering finish.',
    abv: '43.0%',
    temp: '14°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnaeVI36Fwkn4TMru2w1gV7LEjqel25Ix7zLVccDh0bXgahxpydJsWOsp9-tY0FLl-GVcNBbabXJg6NUMYTP0E459SMtERGZijxO0rs5u9h35lXLauwZn5NC84A3gzk02WvI2H81YfddiUhajfEaBEWE5fPNZU_K2Phjy1XsDFTiT3LemEZqN4bPIcjlkplRsnIYhsAdwQJfI5qBB5dyKQ0whAC1Pgori3BqGloKNLESrA41CAJ6RSDp5-3Zm_8Xy8iatcD7GRC5Sq',
    tags: ['In Stock'],
    price: 18.50,
    estimatedPour: '12 Seconds',
    pressure: '0.8 Bar'
  },
  {
    id: 'macallan-12',
    name: 'Macallan 12yr',
    category: 'Single Malt',
    type: 'Sherry Oak',
    description: 'A smooth and sophisticated Scotch matured in hand-picked sherry seasoned oak casks from Jerez, Spain.',
    abv: '40.0%',
    temp: '16°C',
    image: 'https://images.unsplash.com/photo-1527281473222-79407ec54029?auto=format&fit=crop&q=80&w=400',
    tags: ['Out of Stock'],
    price: 22.00,
    estimatedPour: '10 Seconds',
    pressure: '0.7 Bar'
  },
  {
    id: 'nitro-stout',
    name: 'Nitro Stout',
    category: 'Artisan Ales',
    type: 'Smooth & Malty',
    description: 'Our Nitrogen-infused stout offers a velvety mouthfeel with notes of dark chocolate and roasted coffee.',
    abv: '5.4%',
    temp: '4°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZwmm2S7_5IcYfbnfs6LoLwcsPj5hynEWeFldDk0Y8aITkORebMuE5hmsM0QV1MPiA3xZLBI0Tc8oMcnppIiOr37t14tfSvo9jhWplIwEcDIVZor2PqFf4v8mhCL19RaexO4WxeVVdoVmYaryBBrc6h_YPxRLaixWpmRureIuC7CUm_t-ZiKrBTuq99NlNN0y6Al-Y7VC9wJ3s1XrgtMadr8b5OS5xceOH_fFGjJFj2Zq_EdpWSBXW9rKrH6y2VX4qjufItVBXpi8U',
    tags: ['In Stock'],
    price: 12.50,
    estimatedPour: '18 Seconds',
    pressure: '1.2 Bar'
  },
  {
    id: 'citrus-ipa',
    name: 'Citrus IPA',
    category: 'Artisan Ales',
    type: 'Crisp & Hoppy',
    description: 'A refreshing IPA bursting with grapefruit and lime notes. Perfectly balanced bitterness for an easy-drinking experience.',
    abv: '6.8%',
    temp: '3.5°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYI-lAll3fk-wBUBXlGRKPB-jL1rbmuzwUY8f2TTkdUBW8o-3CEcYJY45Bb2nv5AYYa-W8-q0e_NG6JKmtwQFyCVPZrF2fDQG_Q98r_EPt45H7vM_eb2ea2M5uE3okVXn0NUdHkVD8JGnWUkUxnVFaw0zQk4oKKpEyxUs8TqO37_xYquCd1Bkf3G3wRWRR1U0CbbANWJrkThveJMzZGOptZHkMjhUU55_UbCbNrA4NmFQ2jxjJPWP2m1hCWtGSrnmXmVqgzjMWXEL7',
    tags: ['In Stock'],
    price: 10.00,
    estimatedPour: '15 Seconds',
    pressure: '1.0 Bar'
  },
  {
    id: 'hazy-pale-ale',
    name: 'Hazy Pale Ale',
    category: 'Artisan Ales',
    type: 'Cloudy & Tropical',
    description: 'A juicy, fruit-forward pale ale with a cloudy appearance and low bitterness.',
    abv: '5.2%',
    temp: '5°C',
    image: 'https://images.unsplash.com/photo-1532635042-a6f6abd47881?auto=format&fit=crop&q=80&w=400',
    tags: ['Out of Stock'],
    price: 9.50,
    estimatedPour: '14 Seconds',
    pressure: '0.9 Bar'
  },
  {
    id: 'artisan-ginger',
    name: 'Artisan Ginger',
    category: 'House Botanical',
    type: 'Spicy & Fresh',
    description: 'Freshly pressed ginger root mixed with organic botanical extracts for a spicy, non-alcoholic kick.',
    abv: '0.0%',
    temp: '2°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBc5xA9lYdqY57FcIo5soScQ7DcHN9VOamvDUdtTslsRL6BRGfBmvCrqOpQD0CxwA_AyKIiYD0xFpLzKdq-rcuqLjvsbbcDcz9Ri7T70mfxcP0eiWqDco9KPSSOy2wTiDVaPTiej7AYbsPhfkwfmsodRiXBy0m2YWPlI8DS0Mri2AZKeOcyCzozm28ih_eyq7H_x24ba_7XJyM3OZlS9VVbCFOB5O1DilAd2XWTlmqVsGlbEuXs0ScXQ-XkzLrLRb9IThchr7bAojRJ',
    tags: ['In Stock'],
    price: 8.50,
    estimatedPour: '10 Seconds',
    pressure: '1.1 Bar'
  },
  {
    id: 'elderflower-tonic',
    name: 'Elderflower Tonic',
    category: 'House Botanical',
    type: 'Floral & Light',
    description: 'Delicate elderflower blossoms infused in sparkling spring water with a hint of quinine.',
    abv: '0.0%',
    temp: '3°C',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=400',
    tags: ['In Stock'],
    price: 7.00,
    estimatedPour: '8 Seconds',
    pressure: '1.5 Bar'
  }
];
