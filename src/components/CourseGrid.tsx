import { courses } from "@/data/courses";
import { CourseCard } from "@/components/CourseCard";
import { t, ui } from "@/lib/i18n";
import type { Locale } from "@/types";

type CourseGridProps = {
  locale: Locale;
};

export function CourseGrid({ locale }: CourseGridProps) {
  return (
    <section id="courses" className="border-b border-huto-border bg-huto-ink py-20">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">{t(ui.courses.eyebrow, locale)}</p>
          <h2 className="font-serif text-4xl leading-tight text-huto-cream sm:text-5xl">
            {t(ui.courses.title, locale)}
          </h2>
          <p className="mt-5 text-lg leading-8 text-huto-muted">
            {t(ui.courses.description, locale)}
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
