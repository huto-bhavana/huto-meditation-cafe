"use client";

import { useEffect, useState } from "react";
import { ContactCTA } from "@/components/ContactCTA";
import { CourseGrid } from "@/components/CourseGrid";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InstructorSection } from "@/components/InstructorSection";
import { LanguageGate } from "@/components/LanguageGate";
import type { Locale } from "@/types";

export function HomeExperience() {
  const [locale, setLocale] = useState<Locale | null>(null);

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

  return (
    <>
      <Hero locale={locale} onChangeLocale={setLocale} />
      <InstructorSection locale={locale} />
      <CourseGrid locale={locale} />
      <ContactCTA locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
