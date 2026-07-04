"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { courseById } from "@/data/courses";
import { courseDetails } from "@/data/courseDetails";
import { LanguageGate } from "@/components/LanguageGate";
import { localizeCourse, t, ui } from "@/lib/i18n";
import type { CourseId, Locale } from "@/types";

type CourseDetailExperienceProps = {
  courseId: CourseId;
};

export function CourseDetailExperience({ courseId }: CourseDetailExperienceProps) {
  const [locale, setLocale] = useState<Locale | null>(null);
  const course = courseById.get(courseId);
  const detail = courseDetails[courseId];

  useEffect(() => {
    const stored = window.localStorage.getItem("huto-locale");
    if (stored === "th" || stored === "en") {
      setLocale(stored);
    }
  }, []);

  useEffect(() => {
    if (!locale) return;
    window.localStorage.setItem("huto-locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  if (!locale) {
    return <LanguageGate onSelect={setLocale} />;
  }

  if (!course) {
    return null;
  }

  const localized = localizeCourse(course, locale);
  const suitable = localized.details;
  const lineHref = "https://line.me/R/ti/p/@huto.bhavana";

  return (
    <main className="min-h-screen bg-huto-ink text-huto-cream">
      <section className="relative isolate overflow-hidden border-b border-huto-border">
        <Image
          src="/images/huto-tea-meditation-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#090807_0%,rgba(9,8,7,0.9)_48%,rgba(9,8,7,0.7)_100%)]" />
        <div className="section-shell py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/#courses" className="text-sm font-semibold text-huto-gold hover:text-huto-cream">
              {t(ui.courseDetail.back, locale)}
            </Link>
            <div className="flex w-fit border border-huto-border bg-black/40 p-1 backdrop-blur">
              {(["th", "en"] as Locale[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLocale(item)}
                  className={`min-h-9 px-4 text-sm font-semibold transition ${
                    locale === item ? "bg-huto-gold text-huto-ink" : "text-huto-cream hover:bg-white/10"
                  }`}
                  aria-pressed={locale === item}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-4xl py-16 sm:py-24">
            <p className="eyebrow mb-4">{t(ui.courseDetail.eyebrow, locale)}</p>
            <h1 className="font-serif text-5xl leading-tight text-huto-cream sm:text-6xl">
              {localized.title}
            </h1>
            <p className="mt-5 text-2xl text-huto-gold">{localized.subtitle}</p>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-huto-muted">{detail.imageHint[locale]}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={lineHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center bg-huto-red px-6 py-3 text-center font-semibold text-white transition hover:bg-[#a02929]"
              >
                {t(ui.courseDetail.book, locale)}
              </Link>
              <Link
                href="/#courses"
                className="inline-flex min-h-12 items-center justify-center border border-huto-border px-6 py-3 text-center font-semibold text-huto-cream transition hover:border-huto-gold"
              >
                {locale === "th" ? "ดูคอร์สอื่น" : "View other courses"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-huto-border bg-huto-charcoal py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.72fr]">
          <article className="glass-panel p-6 sm:p-8">
            <p className="eyebrow mb-4">{t(ui.courseDetail.preview, locale)}</p>
            <p className="text-lg leading-8 text-huto-muted">{detail.intro[locale]}</p>
            <p className="mt-6 text-sm leading-6 text-huto-muted">{t(ui.courseDetail.safety, locale)}</p>
          </article>

          <aside className="glass-panel p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase text-huto-gold">{t(ui.courseDetail.price, locale)}</p>
            <div className="mt-4 grid gap-3">
              {localized.packages.map((pkg) => (
                <div
                  key={`${localized.id}-${pkg.label}`}
                  className="flex items-center justify-between gap-4 border border-huto-border bg-black/20 px-3 py-3 text-sm"
                >
                  <span className="text-huto-cream">{pkg.label}</span>
                  <span className="font-semibold text-huto-gold">{pkg.price}</span>
                </div>
              ))}
            </div>
            {localized.note && <p className="mt-5 text-sm leading-6 text-huto-muted">{localized.note}</p>}
          </aside>
        </div>
      </section>

      <section className="bg-huto-ink py-16">
        <div className="section-shell grid gap-6 lg:grid-cols-3">
          <InfoBlock title={t(ui.courseDetail.inside, locale)} items={detail.experience[locale]} />
          <InfoBlock title={t(ui.courseDetail.learn, locale)} items={detail.learn[locale]} />
          <InfoBlock title={t(ui.courseDetail.suitable, locale)} items={suitable} />
        </div>
      </section>

      <section className="border-y border-huto-border bg-huto-charcoal py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-4">{t(ui.courseDetail.feeling, locale)}</p>
            <h2 className="font-serif text-4xl leading-tight text-huto-cream">
              {locale === "th" ? "ให้พอเห็นภาพ แต่ยังเหลือพื้นที่ให้มาสัมผัสจริง" : "Enough to picture it, with room to experience it directly"}
            </h2>
          </div>
          <div className="glass-panel p-6 sm:p-8">
            <p className="text-lg leading-8 text-huto-muted">{detail.atmosphere[locale]}</p>
            <p className="mt-5 text-sm leading-6 text-huto-muted">{t(ui.courseDetail.directBooking, locale)}</p>
            <Link
              href={lineHref}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center bg-huto-red px-6 py-3 text-center font-semibold text-white transition hover:bg-[#a02929] sm:w-auto"
            >
              {t(ui.courseDetail.book, locale)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="glass-panel p-6 sm:p-7">
      <h2 className="font-serif text-2xl leading-snug text-huto-cream">{title}</h2>
      <ul className="mt-5 grid gap-3 text-sm leading-6 text-huto-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-huto-gold" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
