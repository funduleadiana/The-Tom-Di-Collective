import { AccountIcon } from "./AccountIcon";
import { styles } from "./styled";
import { useState } from "react";
import Link from "next/link";

interface AccountDropdownProps {
  links: {
    label: string;
    href: string;
  }[];
}

export function AccountDropdown({ links }: AccountDropdownProps) {
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);

  const toggleAccountDropdown = () => {
    setIsAccountDropdownOpen(!isAccountDropdownOpen);
  };

  const closeAccountDropdown = () => {
    setIsAccountDropdownOpen(false);
  };
  return (
    <div className="relative hidden md:block">
      <button
        onClick={toggleAccountDropdown}
        className={styles.iconButton}
        aria-label="Account menu"
        aria-expanded={isAccountDropdownOpen}
      >
        <AccountIcon />
      </button>

      {/* Account Dropdown */}
      {isAccountDropdownOpen && (
        <>
          {/* Backdrop for click outside to close */}
          <div className="fixed inset-0 z-10" onClick={closeAccountDropdown} />

          {/* Dropdown Menu */}
          <div className="absolute right-0 z-20 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg">
            <div className="py-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-blue-1000"
                  onClick={closeAccountDropdown}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
