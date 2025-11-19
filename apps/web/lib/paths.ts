/**
 * Centralized route paths configuration
 * Use these constants throughout the app for consistent routing
 */

// Base URL (useful for absolute URLs in production)
export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// Navigation paths
export const PATHS = {
  // Main pages
  HOME: "/",
  AUTH: "/auth",
  CONTACT: "/contact",
  HELP: "/help",

  // Shopping
  BASKET: "/basket",
  CHECKOUT: "/checkout",
  ORDER_CONFIRMATION: "/order-confirmation",

  // Account pages
  MY_ACCOUNT: "/my-account",
  MY_ACCOUNT_DETAILS: "/my-account/details",
  MY_ACCOUNT_ORDERS: "/my-account/orders",
  MY_ACCOUNT_FAVOURITES: "/my-account/favourites",
  MY_ACCOUNT_ADDRESS_BOOK: "/my-account/address-book",

  // Dynamic routes (use these with slug parameters)
  CATEGORY: (slug: string) => `/category/${slug}`,
  PRODUCT: (slug: string) => `/product/${slug}`,

  // Test page (remove in production)
  TEST: "/test",
} as const;

// Navigation items for Header component
export const NAV_ITEMS = [
  { label: "Home", href: PATHS.HOME },
  { label: "Shop", href: PATHS.CATEGORY("all") }, // Update "all" to your main category slug
  { label: "Basket", href: PATHS.BASKET },
  { label: "Help", href: PATHS.HELP },
  { label: "Contact", href: PATHS.CONTACT },
] as const;

// Helper function to get absolute URL
export const getAbsoluteUrl = (path: string) => {
  return `${BASE_URL}${path}`;
};
