"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/", "Home"],
  ["/projects/", "Projects"],
  ["/blogs/", "Blogs"],
  ["/#contact", "Contact"],
] as const;

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation">
      <div className="wrap">
        <Link className="mark" href="/">SEW&nbsp;/&nbsp;EEE</Link>
        <ul>
          {LINKS.map(([href, text]) => (
            <li key={href}><Link href={href} aria-current={(href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href)) ? "page" : undefined}>{text}</Link></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
