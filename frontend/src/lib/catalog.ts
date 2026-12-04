export const COURIER_FEE = 9.99;

export type CategorySlug = 'luxury' | 'handmade' | 'chocolate' | 'personalized' | 'fashion';
export type OccasionSlug = 'anniversary' | 'birthday' | 'wedding' | 'holidays' | 'graduation';

export interface CategoryMeta {
  id: CategorySlug;
  label: string;
  navName: string;
  navDesc: string;
  conciergeLabel: string;
  footerLabel: string;
}

export interface OccasionMeta {
  id: OccasionSlug;
  label: string;
  heroLabel: string;
  footerLabel: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'luxury',
    label: 'Haute Luxury',
    navName: 'Haute Luxury & Keepsakes',
    navDesc: 'Handcrafted watches, Italian leather, crystal',
    conciergeLabel: 'Haute Luxury & Heirlooms',
    footerLabel: 'Haute Luxury & Heirlooms',
  },
  {
    id: 'handmade',
    label: 'Artisanal Crafts',
    navName: 'Artisanal & Studio Craft',
    navDesc: 'Master joinery walnut boxes & Belgian linen',
    conciergeLabel: 'Artisanal Studio Crafts',
    footerLabel: 'Artisanal Studio Ceramics',
  },
  {
    id: 'chocolate',
    label: 'Fine Chocolates',
    navName: 'Grand Cru Chocolates',
    navDesc: 'Single-origin Belgian pralines & truffles',
    conciergeLabel: 'Belgian Confectionery',
    footerLabel: 'Grand Cru Chocolates',
  },
  {
    id: 'personalized',
    label: 'Engraved Keepsakes',
    navName: 'Bespoke Personalized Gifts',
    navDesc: 'Engraved pens, etched crystal & monograms',
    conciergeLabel: 'Engraved Keepsakes',
    footerLabel: 'Monogrammed Keepsakes',
  },
  {
    id: 'fashion',
    label: 'Silk & Accessories',
    navName: 'Mulberry Silk & Adornments',
    navDesc: 'Fine silk twill, rose vermeil & classic timepieces',
    conciergeLabel: 'Mulberry Silk & Accents',
    footerLabel: 'Mulberry Silk Accents',
  },
];

export const OCCASIONS: OccasionMeta[] = [
  { id: 'anniversary', label: 'Anniversary', heroLabel: 'Anniversary', footerLabel: 'Romantic Anniversaries' },
  { id: 'birthday', label: 'Birthday', heroLabel: 'Birthday Milestone', footerLabel: 'Milestone Birthdays' },
  { id: 'wedding', label: 'Wedding', heroLabel: 'Grand Wedding', footerLabel: 'Grand Nuptials' },
  { id: 'holidays', label: 'Holidays', heroLabel: 'Winter Holidays', footerLabel: 'Winter Holidays' },
  { id: 'graduation', label: 'Graduation', heroLabel: 'Graduation', footerLabel: 'Academic Honors' },
];

export function formatPrice(amount: number | string): string {
  const num = typeof amount === 'number' ? amount : Number(amount) || 0;
  return `$${num.toFixed(2)}`;
}

export function calculateOrderTotals(itemCount: number, subtotal: number) {
  const courierShipping = itemCount > 0 ? COURIER_FEE : 0;
  return {
    courierShipping,
    grandTotal: subtotal + courierShipping,
  };
}
