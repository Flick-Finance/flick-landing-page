import { footerLinks } from "@/lib/content";
import { Logo } from "../ui/Logo";

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-14 gap-y-5 bg-ink px-[5vw] py-11 text-base text-bone">
      <Logo className="w-[140px]" />
      <nav aria-label="Footer" className="flex gap-7">
        {footerLinks.map(({ label, href }) => (
          <a key={label} href={href} className="py-3 underline hover:no-underline">
            {label}
          </a>
        ))}
      </nav>
      <p>Flicksfi Lab Limited, Lagos, Nigeria</p>
    </footer>
  );
}
