import Image from "next/image";
import Link from "next/link";

export const FOOTER_LINKS = [
  {
    href: "https://www.almosafer.com/en/privacy-policy",
    label: "Privacy Policy",
  },
  {
    href: "https://www.almosafer.com/en/terms-and-conditions",
    label: "Terms & Conditions",
  },
  { href: "https://www.almosafer.com/en", label: "Almosafer.com" },
] as const;

export function FooterContent() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-3">
        <Link
          href="https://www.almosafer.com/en"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-fit"
        >
          <Image
            src="/almosafer-logo.svg"
            alt="Almosafer"
            width={160}
            height={32}
            className="h-8 w-auto"
            priority={false}
          />
        </Link>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} Almosafer. All rights reserved.
        </p>
      </div>
      <nav
        aria-label="Footer"
        className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium"
      >
        {FOOTER_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-700 underline-offset-4 transition hover:text-zinc-900 hover:underline dark:text-zinc-300 dark:hover:text-zinc-100"
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
