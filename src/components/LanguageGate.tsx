"use client";

import type { Locale } from "@/types";
import { localeNames, t, ui } from "@/lib/i18n";

type LanguageGateProps = {
  onSelect: (locale: Locale) => void;
};

export function LanguageGate({ onSelect }: LanguageGateProps) {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-huto-ink px-4 py-10">
      <div className="absolute inset-0 -z-20 bg-[url('/images/huto-tea-meditation-hero.png')] bg-cover bg-center opacity-35" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#090807_0%,rgba(9,8,7,0.88)_45%,rgba(9,8,7,0.58)_100%)]" />
      <section className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t(ui.languageGate.eyebrow, "th")} / Choose Language</p>
          <h1 className="font-serif text-5xl leading-tight text-huto-cream sm:text-6xl">
            {t(ui.languageGate.title, "th")}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-huto-muted">
            {t(ui.languageGate.subtitle, "th")}
            <br />
            {t(ui.languageGate.subtitle, "en")}
          </p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {(["th", "en"] as Locale[]).map((locale) => (
              <button
                key={locale}
                type="button"
                onClick={() => onSelect(locale)}
                className="glass-panel min-h-36 p-6 text-left transition hover:border-huto-gold"
              >
                <span className="text-sm uppercase text-huto-gold">{locale.toUpperCase()}</span>
                <span className="mt-3 block font-serif text-3xl text-huto-cream">
                  {localeNames[locale]}
                </span>
                <span className="mt-3 block text-sm leading-6 text-huto-muted">
                  {locale === "th"
                    ? t(ui.languageGate.thaiDesc, "th")
                    : t(ui.languageGate.englishDesc, "en")}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
