import { t, ui } from "@/lib/i18n";
import type { Locale } from "@/types";

type InstructorSectionProps = {
  locale: Locale;
};

export function InstructorSection({ locale }: InstructorSectionProps) {
  const credibility = ui.instructor.points[locale];

  return (
    <section className="border-b border-huto-border bg-huto-charcoal py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-4">{t(ui.instructor.eyebrow, locale)}</p>
          <h2 className="font-serif text-4xl leading-tight text-huto-cream sm:text-5xl">
            {t(ui.instructor.title, locale)}
          </h2>
          <p className="mt-6 text-lg leading-8 text-huto-muted">
            {t(ui.instructor.description, locale)}
          </p>
        </div>
        <div className="glass-panel p-6 sm:p-8">
          <ul className="grid gap-4">
            {credibility.map((item) => (
              <li key={item} className="flex gap-3 text-lg leading-7 text-huto-cream">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-huto-gold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
