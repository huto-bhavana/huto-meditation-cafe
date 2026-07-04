import { t, ui } from "@/lib/i18n";
import type { Locale } from "@/types";

type ContactCTAProps = {
  locale: Locale;
};

export function ContactCTA({ locale }: ContactCTAProps) {
  return (
    <section id="contact" className="border-b border-huto-border bg-huto-charcoal py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-4">{t(ui.contact.eyebrow, locale)}</p>
          <h2 className="font-serif text-4xl leading-tight text-huto-cream sm:text-5xl">
            {t(ui.contact.title, locale)}
          </h2>
          <p className="mt-5 text-lg leading-8 text-huto-muted">
            {t(ui.contact.description, locale)}
          </p>
        </div>
        <div className="glass-panel p-6 sm:p-8">
          <div className="grid gap-3 text-lg text-huto-muted">
            <p>
              Line: <span className="font-semibold text-huto-cream">@huto.bhavana</span>
            </p>
          </div>
          <div className="mt-6">
            <a
              href="https://line.me/R/ti/p/@huto.bhavana"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center bg-huto-red px-5 py-3 text-center font-semibold text-white transition hover:bg-[#a02929] sm:w-auto"
            >
              {t(ui.contact.line, locale)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
