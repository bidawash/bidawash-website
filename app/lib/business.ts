/**
 * Business facts, kept in one place so copy stays consistent across the page,
 * the footer, and structured data. Sourced from instagram.com/bidawashph.
 */

export const BRANCH = {
  name: "O Square 1 Parking Lot",
  area: "Greenhills, San Juan City",
  addressLines: ["O Square 1 Parking Lot", "Greenhills, San Juan City", "Metro Manila, Philippines"],
  /** Google Maps search, so no API key and no hardcoded coordinates. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=BidaWash+O+Square+1+Parking+Lot+Greenhills+San+Juan+City",
};

export const HOURS = {
  label: "Open daily",
  range: "8:00 AM – 9:00 PM",
  opensHour: 8,
  closesHour: 21,
};

export const CONTACT = {
  email: "support@bidawash.com",
};

export const SOCIALS = {
  instagram: "https://www.instagram.com/bidawashph",
  facebook: "https://www.facebook.com/bidawashph",
  tiktok: "https://www.tiktok.com/@bidawashph",
};

export interface WashPackage {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  /** Highlights the card. */
  featured?: boolean;
  /** Optional label on a featured card. Keep it factual. */
  badge?: string;
}

/** Wash packages and prices, as offered at the Greenhills branch. */
export const WASH_PACKAGES: WashPackage[] = [
  {
    name: "Deluxe Foam Wash",
    price: "\u20b1320",
    blurb: "Our standard touchless wash, finished by hand.",
    features: [
      "Neutral pH presoak solution",
      "Shampoo and soap",
      "Touchless wash, hand-dried finish",
    ],
  },
  {
    name: "Premium Wax Wash",
    price: "\u20b1380",
    blurb: "Everything in the Deluxe Foam Wash, with a wax coat on top.",
    features: [
      "Everything in the Deluxe Foam Wash",
      "Wax coat",
      "Touchless wash, hand-dried finish",
    ],
    featured: true,
    badge: "With wax",
  },
];
