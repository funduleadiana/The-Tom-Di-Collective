import Link from "next/link";
import { AccountIcon } from "./AccountIcon";
import { LoginIcon } from "./LoginIcon";
import { styles } from "./styled";

interface MobileAccountLinksProps {
  links: {
    label: string;
    href: string;
  }[];
  onLinkClick: () => void;
}

export function MobileAccountLinks({
  links,
  onLinkClick,
}: MobileAccountLinksProps) {
  return (
    <div className="border-t border-gray-200 mt-2 pt-2 space-y-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={styles.mobileNavLink}
          onClick={onLinkClick}
        >
          <div className="flex items-center">
            <div className="mr-3 h-5 w-5">
              {link.label === "My Account" ? <AccountIcon /> : <LoginIcon />}
            </div>
            {link.label}
          </div>
        </Link>
      ))}
    </div>
  );
}
