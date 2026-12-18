import type { Link } from "@/content/types";

export function Button({ link }: { link: Link }) {
  return (
    <a className="button" href={link.href}>
      {link.label}
    </a>
  );
}

// Text link with a chevron
export function MoreLink({ link }: { link: Link }) {
  return (
    <a className="more-link" href={link.href}>
      {link.label}
      <svg viewBox="0 0 7 12" aria-hidden="true">
        <path d="m1 1 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
