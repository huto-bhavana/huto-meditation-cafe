import { t, ui } from "@/lib/i18n";
import type { Locale } from "@/types";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="bg-huto-ink py-8">
      <div className="section-shell flex flex-col gap-3 text-sm text-huto-muted sm:flex-row sm:items-center sm:justify-between">
        <p>HUTO Meditation Cafe · Chiang Mai</p>
        <p>{t(ui.footer.tagline, locale)}</p>
      </div>
    </footer>
  );
}
