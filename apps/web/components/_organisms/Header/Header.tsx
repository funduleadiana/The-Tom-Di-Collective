"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_ITEMS, PATHS } from "@/lib/paths";
import { CartIcon } from "../components/CartIcon";
import { AccountDropdown } from "../components/AccountDropdown";
import { MobileNavLinks } from "../components/MobileNavLinks";
import { MobileAccountLinks } from "../components/MobileAccountLinks";

// Optional: Organize styles in variables for reusability
const styles = {
  header:
    "sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md",
  nav: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8",
  logo: "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-1000 via-purple-1000 to-red-1000",
  navLink:
    "text-sm font-medium text-gray-700 transition-colors hover:text-blue-1000",
  iconButton:
    "flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 hover:text-blue-1000",
};

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* Logo */}
        <div className="flex items-center">
          <Link
            href={PATHS.HOME}
            className="flex items-center space-x-2"
            onClick={closeMobileMenu}
          >
            <div className={styles.logo}>
              <span className="text-lg font-bold text-white">TC</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Tom Di Collective
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex md:gap-8">
          {NAV_ITEMS.filter((item) => item.label !== "Basket").map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </div>

        {/* Icons & Mobile Menu Button */}
        <div className="flex items-center gap-2">
          {/* Basket Icon - Desktop */}
          <CartIcon path={PATHS.BASKET} />

          {/* User/Account Icon - Desktop */}
          <AccountDropdown
            links={[
              { label: "My Account", href: PATHS.MY_ACCOUNT },
              { label: "Log In", href: PATHS.AUTH },
            ]}
          />

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${styles.iconButton}`}
            aria-label="Toggle menu"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? (
              // Close icon
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              // Hamburger icon
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-b border-gray-200 bg-white md:hidden">
          <div className="space-y-1 px-4 pb-4 pt-2">
            <MobileNavLinks
              items={NAV_ITEMS.filter((item) => item.label !== "Basket")}
              onLinkClick={closeMobileMenu}
            />

            <MobileAccountLinks
              links={[
                { label: "My Account", href: PATHS.MY_ACCOUNT },
                { label: "Log In", href: PATHS.AUTH },
              ]}
              onLinkClick={closeMobileMenu}
            />
          </div>
        </div>
      )}
    </header>
  );
}
