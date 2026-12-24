"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import AssistiveScanner from "@/components/AssistiveScanner";

type Language = "en" | "bn";

const COPY = {
  en: {
    label: "Flagship 02 · Assistive vehicle",
    title: "Assistive car & lane-direction classification",
    lead: "The Raspberry Pi 5 and Arduino Uno car is the platform for a lane-direction classifier that combines U-Net segmentation and sliding-window tracking.",
    scannerTitle: "Assistive vehicle scanner",
    scannerDescription: "Illustrative scanner view of the autonomous vehicle, lane, stop-sign detection and GPS link.",
    scannerNote: "Illustrative system map — not a live sensor feed",
    details: "Open system details",
    languageLabel: "Preview language",
    stats: [
      { value: "189/199", label: "reviewed views classified correctly" },
      { value: "94.97%", label: "right-bend and straight classification" },
      { value: "14.39 FPS", label: "separate laptop CPU replay" },
    ],
  },
  bn: {
    label: "ফ্ল্যাগশিপ ০২ · সহায়ক যানবাহন",
    title: "সহায়ক গাড়ি ও লেনের দিক শ্রেণিবিন্যাস",
    lead: "Raspberry Pi 5 ও Arduino Uno-ভিত্তিক গাড়ির জন্য U-Net সেগমেন্টেশন ও স্লাইডিং-উইন্ডো ট্র্যাকিং একসঙ্গে ব্যবহার করে লেনের দিক শনাক্ত করা হয়েছে।",
    scannerTitle: "সহায়ক যানবাহনের স্ক্যানার",
    scannerDescription: "স্বয়ংক্রিয় গাড়ি, লেন, স্টপ-সাইন শনাক্তকরণ এবং GPS সংযোগের একটি ব্যাখ্যামূলক স্ক্যানার দৃশ্য।",
    scannerNote: "ব্যাখ্যামূলক সিস্টেম ম্যাপ — এটি লাইভ সেন্সর ফিড নয়",
    details: "সিস্টেমের বিস্তারিত দেখুন",
    languageLabel: "প্রিভিউ ভাষা",
    stats: [
      { value: "১৮৯/১৯৯", label: "পর্যালোচিত দৃশ্যে সঠিক শ্রেণিবিন্যাস" },
      { value: "৯৪.৯৭%", label: "ডান বাঁক ও সোজা পথের শ্রেণিবিন্যাস" },
      { value: "১৪.৩৯ FPS", label: "ল্যাপটপ CPU-তে আলাদা রিপ্লে" },
    ],
  },
} as const;

export default function AssistiveProjectPreview() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = COPY[language];

  return (
    <article className="flagship-row flagship-car">
      <div className="flagship-visual">
        <AssistiveScanner
          title={copy.scannerTitle}
          description={copy.scannerDescription}
          note={copy.scannerNote}
          className="paper-scanner-preview"
        />
      </div>
      <div className="flagship-copy" lang={language} aria-live="polite">
        <div className="flagship-kicker-row">
          <span className="flagship-kicker">{copy.label}</span>
          <div className="flagship-language" role="group" aria-label={copy.languageLabel}>
            <Languages aria-hidden="true" size={15} />
            <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" aria-pressed={language === "bn"} onClick={() => setLanguage("bn")}>বাংলা</button>
          </div>
        </div>
        <h3>{copy.title}</h3>
        <p>{copy.lead}</p>
        <dl className="flagship-stats">
          {copy.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <Link className="flagship-link" href="/projects/assistive-car/">
          {copy.details}
        </Link>
      </div>
    </article>
  );
}
