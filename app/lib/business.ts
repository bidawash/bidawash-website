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
  featured?: boolean;
}

/**
 * Wash packages and prices.
 *
 * Intentionally empty: no pricing has been published on any BidaWash channel,
 * and placeholder numbers on a live page would mislead customers. The pricing
 * section renders only once this array has entries, so adding real packages
 * here is the single step needed to turn it on.
 */
export const WASH_PACKAGES: WashPackage[] = [];
