import Image from "next/image";
import { t, ui } from "@/lib/i18n";
import type { Locale } from "@/types";

type HeroProps = {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
};

export function Hero({ locale, onChangeLocale }: HeroProps) {
  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden border-b border-huto-border">
      <Image
        src="/images/huto-tea-meditation-hero.png"
        alt="A calm tea meditation setting with Gyokuro tea and warm candlelight"
        fill
        priority
        sizes="100vw"
        className="hero-image-mask -z-20 object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#090807_0%,rgba(9,8,7,0.88)_34%,rgba(9,8,7,0.44)_100%)]" />
      <div className="section-shell absolute left-1/2 top-4 z-10 flex -translate-x-1/2 justify-end">
        <div className="flex border border-huto-border bg-black/40 p-1 backdrop-blur">
          {(["th", "en"] as Locale[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onChangeLocale(item)}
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
      <div className="section-shell flex min-h-[92vh] items-center py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t(ui.hero.eyebrow, locale)}</p>
          <h1 className="font-serif text-5xl leading-tight text-huto-cream sm:text-6xl lg:text-7xl">
            {t(ui.hero.title, locale)}
          </h1>
          <p className="mt-6 text-2xl text-huto-gold">{t(ui.hero.subtitle, locale)}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-huto-muted">
            {t(ui.hero.description, locale)}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#courses"
              className="inline-flex min-h-12 items-center justify-center bg-huto-red px-6 py-3 text-center font-semibold text-white transition hover:bg-[#a02929]"
            >
              {t(ui.hero.assess, locale)}
            </a>
            <a
              href="https://line.me/R/ti/p/@huto.bhavana"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center border border-huto-border px-6 py-3 text-center font-semibold text-huto-cream transition hover:border-huto-gold"
            >
              {t(ui.hero.line, locale)}
            </a>
          </div>
          <p className="mt-8 max-w-xl text-base leading-7 text-huto-muted">
            {t(ui.hero.secondary, locale)}
          </p>
        </div>
      </div>
    </section>
  );
}
