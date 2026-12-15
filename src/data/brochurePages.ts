export interface BrochurePage {
  pageNumber: number;
  src: string;
  width: number;
  height: number;
  alt: string;
  isCostBreakdown?: boolean;
}

export const WHATSAPP_NUMBER = '971556401662';
export const PHONE_LINK = 'tel:+971556401662';

export const WHATSAPP_VIEWING_MESSAGE =
  "Hello, I'm interested in the furnished 3-bedroom apartment at DAMAC Distinction, Downtown Dubai. I have reviewed the rental charges and would like to arrange a viewing. Please share the availability.";

export const WHATSAPP_VIEWING_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_VIEWING_MESSAGE
)}`;

export const BROCHURE_PAGES: BrochurePage[] = [
  {
    pageNumber: 1,
    src: '/assets/aistudio/page_01_613d34ed.webp',
    width: 900,
    height: 600,
    alt: 'Shelters Star Presents — property brochure cover, page 1 of 32',
  },
  {
    pageNumber: 2,
    src: '/assets/aistudio/page_02_0b8cb2c7.webp',
    width: 900,
    height: 600,
    alt: 'Furnished 3 BHK for rent in Downtown, Dubai — brochure page 2 of 32',
  },
  {
    pageNumber: 3,
    src: '/assets/aistudio/page_03_31ec2b76.webp',
    width: 1100,
    height: 734,
    alt: 'Apartment highlights: Fully Furnished, Equipped Kitchen, High Floor, Burj Khalifa View — brochure page 3 of 32',
  },
  {
    pageNumber: 4,
    src: '/assets/aistudio/page_04_4c447733.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction furnished master bedroom with balcony access — brochure page 4 of 32',
  },
  {
    pageNumber: 5,
    src: '/assets/aistudio/page_05_419e4277.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction bedroom interior and city view — brochure page 5 of 32',
  },
  {
    pageNumber: 6,
    src: '/assets/aistudio/page_06_72f57d34.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction bedroom wardrobe and bedding — brochure page 6 of 32',
  },
  {
    pageNumber: 7,
    src: '/assets/aistudio/page_07_55e7463b.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction modern bathroom — brochure page 7 of 32',
  },
  {
    pageNumber: 8,
    src: '/assets/aistudio/page_08_a50478a2.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction equipped kitchen with oven and gas hob — brochure page 8 of 32',
  },
  {
    pageNumber: 9,
    src: '/assets/aistudio/page_09_df69d3ab.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction fitted kitchen with appliances and counter — brochure page 9 of 32',
  },
  {
    pageNumber: 10,
    src: '/assets/aistudio/page_10_6a00f4a1.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction furnished living and dining area — brochure page 10 of 32',
  },
  {
    pageNumber: 11,
    src: '/assets/aistudio/page_11_6cf09847.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction spacious lounge and dining table — brochure page 11 of 32',
  },
  {
    pageNumber: 12,
    src: '/assets/aistudio/page_12_efb0150c.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction second bathroom with vanity and shower — brochure page 12 of 32',
  },
  {
    pageNumber: 13,
    src: '/assets/aistudio/page_13_58bc3c88.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction second bedroom with seating lounge — brochure page 13 of 32',
  },
  {
    pageNumber: 14,
    src: '/assets/aistudio/page_14_0060d91c.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction second bedroom with mirrored wardrobes and study desk — brochure page 14 of 32',
  },
  {
    pageNumber: 15,
    src: '/assets/aistudio/page_15_61c25319.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction second bedroom angle with floor-to-ceiling windows — brochure page 15 of 32',
  },
  {
    pageNumber: 16,
    src: '/assets/aistudio/page_16_8cb552d3.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction bathroom with bathtub and shower — brochure page 16 of 32',
  },
  {
    pageNumber: 17,
    src: '/assets/aistudio/page_17_171c2e3c.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction twin bedroom overlooking Downtown Dubai — brochure page 17 of 32',
  },
  {
    pageNumber: 18,
    src: '/assets/aistudio/page_18_1ba964ce.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction twin bedroom with built-in wardrobes — brochure page 18 of 32',
  },
  {
    pageNumber: 19,
    src: '/assets/aistudio/page_19_e4b7eeca.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction twin bedroom wide interior view — brochure page 19 of 32',
  },
  {
    pageNumber: 20,
    src: '/assets/aistudio/page_20_a1897ed8.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction private balcony overlooking Downtown Dubai skyline — brochure page 20 of 32',
  },
  {
    pageNumber: 21,
    src: '/assets/aistudio/page_21_24c1d387.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction balcony with direct Burj Khalifa view — brochure page 21 of 32',
  },
  {
    pageNumber: 22,
    src: '/assets/aistudio/page_22_cd86a9d6.webp',
    width: 900,
    height: 600,
    alt: 'Amenities section cover — brochure page 22 of 32',
  },
  {
    pageNumber: 23,
    src: '/assets/aistudio/page_23_3865fe6c.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction fully equipped gymnasium — brochure page 23 of 32',
  },
  {
    pageNumber: 24,
    src: '/assets/aistudio/page_24_6315cb84.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction gymnasium weights and training area — brochure page 24 of 32',
  },
  {
    pageNumber: 25,
    src: '/assets/aistudio/page_25_9810c54d.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction indoor children play area and day care — brochure page 25 of 32',
  },
  {
    pageNumber: 26,
    src: '/assets/aistudio/page_26_92b6f758.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction spa and wellness treatment room — brochure page 26 of 32',
  },
  {
    pageNumber: 27,
    src: '/assets/aistudio/page_27_a838dd9f.webp',
    width: 900,
    height: 600,
    alt: 'Building amenities overview: infinity pool, gym, jacuzzi, sauna, spa, concierge, and 24/7 security — brochure page 27 of 32',
  },
  {
    pageNumber: 28,
    src: '/assets/aistudio/page_28_c4f92eda.webp',
    width: 900,
    height: 600,
    alt: 'DAMAC Maison The Distinction temperature-controlled infinity swimming pool with Burj Khalifa backdrop — brochure page 28 of 32',
  },
  {
    pageNumber: 29,
    src: '/assets/aistudio/page_29_dc9b3028.webp',
    width: 1100,
    height: 734,
    alt: 'DAMAC Maison The Distinction outdoor leisure terrace overlooking Downtown Dubai — brochure page 29 of 32',
  },
  {
    pageNumber: 30,
    src: '/assets/aistudio/page_30_e94907e1.webp',
    width: 1100,
    height: 734,
    alt: 'DAMAC Distinction connectivity map: 5 min to Burj Khalifa and Dubai Mall, 10 min to City Walk and Business Bay, 12 min to DIFC — brochure page 30 of 32',
  },
  {
    pageNumber: 31,
    src: '/assets/aistudio/page_31_93efc048.webp',
    width: 1100,
    height: 734,
    alt: 'Cost Breakdown: Yearly Rent AED 180,000, DEWA Deposit AED 2,155, Security Deposit AED 9,000, Smart Gas Services AED 867.50, Chiller Services AED 1,839, Agency Commission AED 9,000 + 5% VAT — brochure page 31 of 32',
    isCostBreakdown: true,
  },
  {
    pageNumber: 32,
    src: '/assets/aistudio/page_32_336fb5ee.webp',
    width: 1100,
    height: 734,
    alt: 'Why Rent With Us? Verified rental, clear terms, move-in assistance, and ongoing support — brochure page 32 of 32',
  },
];
