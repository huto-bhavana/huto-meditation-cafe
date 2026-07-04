import Link from "next/link";
import { localizeCourse, t, ui } from "@/lib/i18n";
import type { Course, Locale } from "@/types";

type CourseCardProps = {
  course: Course;
  locale: Locale;
};

export function CourseCard({ course, locale }: CourseCardProps) {
  const localized = localizeCourse(course, locale);
  const details = localized.details;

  return (
    <article className="glass-panel flex h-full flex-col p-5 transition hover:border-huto-gold sm:p-6">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase text-huto-gold">{localized.subtitle}</p>
        <h3 className="font-serif text-2xl leading-snug text-huto-cream">{localized.title}</h3>
        <p className="mt-4 text-sm leading-7 text-huto-muted">{localized.description}</p>
      </div>
      <div className="mt-5 grid gap-2">
        {localized.packages.map((pkg) => (
          <div
            key={`${localized.id}-${pkg.label}`}
            className="flex items-center justify-between gap-4 border border-huto-border bg-black/20 px-3 py-2 text-sm"
          >
            <span className="text-huto-cream">{pkg.label}</span>
            <span className="font-semibold text-huto-gold">{pkg.price}</span>
          </div>
        ))}
      </div>
      {details.length > 0 && (
        <ul className="mt-5 grid gap-2 text-sm leading-6 text-huto-muted">
          {details.slice(0, 6).map((detail) => (
            <li key={detail} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 bg-huto-gold" aria-hidden="true" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      )}
      {localized.note && <p className="mt-5 text-sm leading-6 text-huto-muted">{localized.note}</p>}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link
          href={`/courses/${localized.id}`}
          className="inline-flex min-h-11 items-center justify-center border border-huto-border px-4 py-2 text-center text-sm font-semibold text-huto-cream transition hover:border-huto-gold"
        >
          {t(ui.courses.details, locale)}
        </Link>
        <a
          href="https://line.me/R/ti/p/@huto.bhavana"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center justify-center bg-huto-red px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#a02929]"
        >
          {localized.cta}
        </a>
      </div>
    </article>
  );
}
