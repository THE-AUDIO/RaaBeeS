import Link from "next/link";

import { homeData } from "@/data/home";

export function Footer() {
  const { footer } = homeData;

  return (
    <footer
      id="contact"
      className="bg-stone-900 px-4 py-16 text-stone-100 md:px-10 md:py-20 lg:px-16"
    >
      <div className="grid gap-12 border-b border-stone-700 pb-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
            RaaBeeS
          </p>
          <p className="mt-6 max-w-md font-serif text-3xl leading-tight md:text-4xl">
            La beauté naturelle, pensée avec attention.
          </p>
        </div>

        <nav aria-label="Boutique">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
            Boutique
          </h2>
          <ul className="mt-6 grid gap-3 text-sm">
            {footer.shopLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informations">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
            Informations
          </h2>
          <ul className="mt-6 grid gap-3 text-sm">
            {footer.informationLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
            Contact
          </h2>
          <address className="mt-6 grid gap-3 text-sm not-italic">
            <a
              href={`mailto:${footer.contact.email}`}
              className="transition-colors hover:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100"
            >
              {footer.contact.email}
            </a>
            <a
              href={`tel:${footer.contact.phone.replace(/\s/g, "")}`}
              className="transition-colors hover:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100"
            >
              {footer.contact.phone}
            </a>
            <p className="text-stone-400">{footer.contact.address}</p>
          </address>

          <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
            Suivez-nous
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {footer.socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-6 text-xs text-stone-500 md:flex-row md:items-center md:justify-between">
        <p>© 2026 RaaBeeS. Tous droits réservés.</p>
        <p>Prix affichés à titre d’exemple, en Ariary.</p>
      </div>
    </footer>
  );
}
