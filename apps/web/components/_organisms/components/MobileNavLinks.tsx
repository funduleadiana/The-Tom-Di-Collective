import Link from "next/link";
import { styles } from "./styled";

interface MobileNavLinksProps {
  items: {
    label: string;
    href: string;
  }[];
  onLinkClick: () => void;
}

export function MobileNavLinks({ items, onLinkClick }: MobileNavLinksProps) {
  return (
    <>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={styles.mobileNavLink}
          onClick={onLinkClick}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
