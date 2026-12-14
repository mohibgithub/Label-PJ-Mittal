import under799Feature from '@/src/assets/images/under-799-feature.png';
import haldiLooksImg from '@/src/assets/images/best-price-offers/haldi-looks.png';
import mehendiGlamImg from '@/src/assets/images/best-price-offers/mehendi-glam.png';
import weddingStylesImg from '@/src/assets/images/best-price-offers/best-price-offers.png';
import cocktailSareesImg from '@/src/assets/images/best-price-offers/golden-cocktail-sarees.png';
import winterWondersImg from '@/src/assets/images/best-price-offers/winter-wonders.png';

import sizeXS from '@/size_XS.png';
import sizeS from '@/size_S.png';
import sizeM from '@/size_M.png';
import sizeL from '@/size_L.png';
import sizeXL from '@/size_XL.png';
import sizeXXL from '@/size_XXL.png';

import type { Collection, RunwayLook } from '../services/storefront/storefront.types';

export const FIRST_LOOK_NUMBER = 15;

export const RUNWAY_LOOKS: RunwayLook[] = [
  { lookNumber: 15, name: 'Silver Satin & Feather', image: '/hero/looks/look1.webp', aspectRatio: 0.3802 },
  { lookNumber: 16, name: 'Champagne Halter Gown', image: '/hero/looks/look2.webp', aspectRatio: 0.3462 },
  { lookNumber: 17, name: 'Sage Organza Dress', image: '/hero/looks/look3.webp', aspectRatio: 0.3912 },
  { lookNumber: 18, name: 'Blush Billow Ensemble', image: '/hero/looks/look4.webp', aspectRatio: 0.3527 },
  { lookNumber: 19, name: 'Cream Coat & Rose Satin', image: '/hero/looks/look5.webp', aspectRatio: 0.3264 },
  { lookNumber: 20, name: 'Ivory Sculpted Ruffle', image: '/hero/looks/look6.webp', aspectRatio: 0.4473 },
];

export const DEMO_COLLECTIONS: Collection[] = [
  { id: 'col-all', handle: 'all', title: 'All Pieces' },
  { id: 'col-look-0', handle: 'look-0', title: 'Suits', lookNumber: 15 },
  { id: 'col-look-1', handle: 'look-1', title: 'Kurtas', lookNumber: 16 },
  { id: 'col-look-2', handle: 'look-2', title: 'Sarees', lookNumber: 17 },
  { id: 'col-look-3', handle: 'look-3', title: 'Dresses', lookNumber: 18 },
  { id: 'col-look-4', handle: 'look-4', title: 'Loungewear', lookNumber: 19 },
  { id: 'col-look-5', handle: 'look-5', title: 'Plus Sizes', lookNumber: 20 },
];

export const PRICE_LOVE_ITEMS = [
  { label: 'Shop under 699', alt: 'UNDER 699', image: under799Feature },
  { label: 'Shop under 799', alt: 'UNDER 799', image: under799Feature },
  { label: 'Shop under 999', alt: 'UNDER 999', image: under799Feature },
];

export const BEST_PRICE_OFFERS = [
  { className: 'offer-haldi', label: 'Shop Haldi Looks offers', alt: 'Haldi Looks, up to 70% off', image: haldiLooksImg },
  { className: 'offer-mehendi', label: 'Shop Mehendi Glam offers', alt: 'Mehendi Glam, up to 50% off', image: mehendiGlamImg },
  { className: 'offer-wedding', label: 'Shop Wedding Styles offers', alt: 'Wedding Styles, minimum 50% off', image: weddingStylesImg },
  { className: 'offer-cocktail', label: 'Shop Cocktail Sarees offers', alt: 'Cocktail Sarees, starting at 1499 rupees', image: cocktailSareesImg },
  { className: 'offer-winter', label: 'Shop Winter Wonders offers', alt: 'Winter Wonders, up to 60% off', image: winterWondersImg },
];

export const SIZE_CARDS = [
  { label: 'XS', alt: 'Extra small size', image: sizeXS },
  { label: 'S', alt: 'Small size', image: sizeS },
  { label: 'M', alt: 'Medium size', image: sizeM },
  { label: 'L', alt: 'Large size', image: sizeL },
  { label: 'XL', alt: 'Extra large size', image: sizeXL },
  { label: 'XXL', alt: 'Double extra large size', image: sizeXXL },
];

export type MegaMenuCategory = {
  id: string;
  label: string;
  columns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  features: {
    tag: string;
    title: string;
    image: string;
    href: string;
  }[];
};

export const MEGA_MENU_CATEGORIES: MegaMenuCategory[] = [
  {
    id: 'mega-women',
    label: 'Women',
    columns: [
      {
        heading: 'Silhouettes',
        links: [
          { label: 'All Women Pieces', href: '/products' },
          { label: 'Suits & Sets', href: '/products?filter=look-0' },
          { label: 'Kurtas & Sets', href: '/products?filter=look-1' },
          { label: 'Draped Sarees', href: '/products?filter=look-2' },
          { label: 'Evening Dresses', href: '/products?filter=look-3' },
          { label: 'Loungewear', href: '/products?filter=look-4' },
        ],
      },
      {
        heading: 'Occasion Edits',
        links: [
          { label: 'Haldi Looks', href: '/#price-edit' },
          { label: 'Mehendi Glam', href: '/#price-edit' },
          { label: 'Cocktail Sarees', href: '/#price-edit' },
          { label: 'Winter Wonders', href: '/#price-edit' },
          { label: "Prices You'll Love", href: '/#price-love' },
        ],
      },
      {
        heading: 'Signature Pieces',
        links: [
          { label: 'Feather Jacket', href: '/product?id=0' },
          { label: 'Gold Halter Gown', href: '/product?id=2' },
          { label: 'Organza Couture Dress', href: '/product?id=3' },
          { label: 'Shop By Sizes', href: '/#shopBySizes' },
        ],
      },
    ],
    features: [
      { tag: 'Runway Edit', title: 'Gold Halter Gown', image: '/hero/looks/look2.webp', href: '/product?id=2' },
      { tag: 'New Season', title: 'Blush Billow Set', image: '/hero/looks/look4.webp', href: '/product?id=3' },
    ],
  },
  {
    id: 'mega-men',
    label: 'Men',
    columns: [
      {
        heading: 'Festive & Tailored',
        links: [
          { label: 'Kurtas & Tunics', href: '/products?filter=look-1' },
          { label: 'Bandi & Coat Sets', href: '/products?filter=look-0' },
          { label: 'Tailored Layers', href: '/products' },
          { label: 'Loungewear', href: '/products?filter=look-4' },
        ],
      },
      {
        heading: 'Groom & Occasion',
        links: [
          { label: 'Wedding Styles', href: '/#price-edit' },
          { label: 'Haldi & Mehendi', href: '/#price-edit' },
          { label: 'Custom Tailoring', href: '/#atelier' },
          { label: 'Kota Flagship Visit', href: '/#atelier' },
        ],
      },
    ],
    features: [
      { tag: 'Signature Line', title: 'Silver Satin Look', image: '/hero/looks/look1.webp', href: '/product?id=1' },
      { tag: 'Atelier Craft', title: 'Cream Coat Edit', image: '/hero/looks/look5.webp', href: '/products' },
    ],
  },
  {
    id: 'mega-bridal',
    label: 'Bridal',
    columns: [
      {
        heading: 'Bridal Couture',
        links: [
          { label: 'Draped Sarees', href: '/products?filter=look-2' },
          { label: 'Evening Gowns', href: '/products?filter=look-3' },
          { label: 'Festive Suits', href: '/products?filter=look-0' },
          { label: 'Plus Size Couture', href: '/products?filter=look-5' },
        ],
      },
      {
        heading: 'Ceremonies',
        links: [
          { label: 'Haldi Ceremony', href: '/#price-edit' },
          { label: 'Mehendi Functions', href: '/#price-edit' },
          { label: 'Cocktail Evenings', href: '/#price-edit' },
          { label: 'Wedding Reception', href: '/#price-edit' },
        ],
      },
      {
        heading: 'Atelier Services',
        links: [
          { label: 'Inside the Atelier', href: '/#atelier' },
          { label: 'Shop By Sizes', href: '/#shopBySizes' },
          { label: 'Full Collection', href: '/products' },
        ],
      },
    ],
    features: [
      { tag: 'Bridal Edit', title: 'Sage Organza Look', image: '/hero/looks/look3.webp', href: '/product?id=3' },
      { tag: 'Couture Look', title: 'Ivory Sculpted Gown', image: '/hero/looks/look6.webp', href: '/products?filter=look-5' },
    ],
  },
  {
    id: 'mega-jewellery',
    label: 'Jewellery',
    columns: [
      {
        heading: 'Evening Accents',
        links: [
          { label: 'Pearl Hand Clutch', href: '/product?id=4' },
          { label: 'Sculpted Gold Belt', href: '/product?id=5' },
          { label: 'All Accessories', href: '/products' },
        ],
      },
      {
        heading: 'Curated Styling',
        links: [
          { label: 'Bridal & Reception Pairing', href: '/#price-edit' },
          { label: 'Cocktail Saree Finishing', href: '/#price-edit' },
          { label: 'Styling Consultation', href: '/#atelier' },
        ],
      },
    ],
    features: [
      { tag: 'Accessory Edit', title: 'Pearl Hand Clutch', image: '/hero/items/pearl_clutch.webp', href: '/product?id=4' },
      { tag: 'Detail Piece', title: 'Sculpted Gold Belt', image: '/hero/items/gold_belt.webp', href: '/product?id=5' },
    ],
  },
];
