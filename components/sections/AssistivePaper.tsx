"use client";

import { useState } from "react";
import AssistiveScanner from "@/components/AssistiveScanner";
import {
  Languages,
  MapPinned,
  Navigation,
  ShieldCheck,
  WalletCards,
  Wrench,
} from "lucide-react";

type Language = "en" | "bn";

const COPY = {
  en: {
    languageLabel: "Brief language",
    eyebrow: "Joity · December 2026",
    title: "Classifying right bends and straight lanes",
    lead: "I developed a lane-direction detector for a Raspberry Pi 5 and Arduino Uno car. It combines U-Net and sliding-window predictions from the same bird’s-eye view of the track.",
    publicationAccess: "Publication access",
    maintenanceMessage: "Under maintenance — the research document is not publicly available.",
    scannerTitle: "Assistive vehicle scanner",
    scannerDescription: "Illustrative scanner view of the autonomous vehicle, lane, stop-sign detection and GPS link.",
    scannerNote: "Illustrative system map — not a live sensor feed",
    metricsLabel: "Lane classifier results",
    metrics: [
      { value: "94.97%", label: "Reviewed right-bend and straight views", note: "189 of 199 correct, versus 185 for either method alone" },
      { value: "14.39 FPS", label: "Laptop CPU replay", note: "Separate 95-frame replay of both branches" },
      { value: "50/67", label: "Guided-run right bends", note: "One hand-guided recording, scored separately" },
    ],
    systemsLabel: "Earlier assistive prototype",
    systems: [
      {
        title: "Autonomous navigation",
        text: "Pixel-sum lane following runs alongside YOLOv8 stop-sign and obstacle detection. The prototype completed 17 of 20 trials on its customised track.",
      },
      {
        title: "Digital wallet",
        text: "YOLOv11 recognises six Bangladeshi banknote denominations.",
      },
      {
        title: "Location tracking",
        text: "GPS and GSM share coordinates by SMS and through Traccar. The reported 98% result is SMS-delivery success, not GPS-position accuracy.",
      },
      {
        title: "Safety features",
        text: "The integrated prototype includes an automatic door lock, fire alert and anti-theft alarm alongside the mobility functions.",
      },
    ],
    limitsLabel: "Evidence boundary",
    limits: "The 199 views were screened by the U-Net pipeline before review. The guided-run sample overlaps by recording and is scored separately. Physical left bends, autonomous laps and combined-detector performance on the Pi still need validation.",
    languageNote: "English is the default. This switch changes the public project brief. Research-document access is under maintenance.",
  },
  bn: {
    languageLabel: "ব্রিফের ভাষা",
    eyebrow: "জয়িতী · ডিসেম্বর ২০২৬",
    title: "ডান বাঁক ও সোজা পথের শ্রেণিবিন্যাস",
    lead: "Raspberry Pi 5 ও Arduino Uno-ভিত্তিক গাড়ির জন্য লেনের দিক শনাক্তকারী তৈরি করেছি। ওপর থেকে দেখা ট্র্যাকের একই ছবি ব্যবহার করে এটি U-Net ও স্লাইডিং-উইন্ডো পদ্ধতির পূর্বানুমান একত্র করে।",
    publicationAccess: "প্রকাশনা অ্যাক্সেস",
    maintenanceMessage: "রক্ষণাবেক্ষণ চলছে — গবেষণা নথিটি জনসাধারণের জন্য উন্মুক্ত নয়।",
    scannerTitle: "সহায়ক যানবাহনের স্ক্যানার",
    scannerDescription: "স্বয়ংক্রিয় গাড়ি, লেন, স্টপ-সাইন শনাক্তকরণ এবং GPS সংযোগের একটি ব্যাখ্যামূলক স্ক্যানার দৃশ্য।",
    scannerNote: "ব্যাখ্যামূলক সিস্টেম ম্যাপ — এটি লাইভ সেন্সর ফিড নয়",
    metricsLabel: "লেন শ্রেণিবিন্যাসের ফলাফল",
    metrics: [
      { value: "৯৪.৯৭%", label: "পর্যালোচিত ডান বাঁক ও সোজা পথ", note: "১৯৯টির মধ্যে ১৮৯টি সঠিক, প্রতিটি পদ্ধতি আলাদাভাবে ১৮৫টি" },
      { value: "১৪.৩৯ FPS", label: "ল্যাপটপ CPU রিপ্লে", note: "আলাদা ৯৫ ফ্রেমে দুটি পদ্ধতি চালানো হয়েছে" },
      { value: "৫০/৬৭", label: "হাতে চালানো পরীক্ষায় ডান বাঁক", note: "একটি রেকর্ডিং থেকে আলাদাভাবে হিসাব করা হয়েছে" },
    ],
    systemsLabel: "আগের সহায়ক প্রোটোটাইপ",
    systems: [
      {
        title: "স্বয়ংক্রিয় নেভিগেশন",
        text: "পিক্সেল-সমষ্টিভিত্তিক লেন অনুসরণের সঙ্গে YOLOv8 স্টপ-সাইন ও প্রতিবন্ধক শনাক্ত করে। প্রোটোটাইপটি কাস্টম ট্র্যাকে ২০টির মধ্যে ১৭টি পরীক্ষা সম্পন্ন করেছে।",
      },
      {
        title: "ডিজিটাল ওয়ালেট",
        text: "YOLOv11 বাংলাদেশের ছয় ধরনের ব্যাংকনোট শনাক্ত করে।",
      },
      {
        title: "অবস্থান ট্র্যাকিং",
        text: "GPS ও GSM ব্যবহার করে SMS এবং Traccar-এর মাধ্যমে স্থানাঙ্ক পাঠানো হয়। প্রতিবেদিত ৯৮% ফলাফলটি SMS পৌঁছানোর সাফল্য; এটি GPS অবস্থান-নির্ভুলতা নয়।",
      },
      {
        title: "নিরাপত্তা বৈশিষ্ট্য",
        text: "সমন্বিত প্রোটোটাইপে চলাচল-সহায়তার পাশাপাশি স্বয়ংক্রিয় দরজা লক, অগ্নি সতর্কতা এবং চুরি-প্রতিরোধী অ্যালার্ম রয়েছে।",
      },
    ],
    limitsLabel: "প্রমাণের সীমা",
    limits: "পর্যালোচনার আগে U-Net পদ্ধতি দিয়ে ১৯৯টি দৃশ্য বাছাই করা হয়েছে। হাতে চালানো পরীক্ষার কিছু দৃশ্য একই রেকর্ডিং থেকে এসেছে এবং ফল আলাদাভাবে হিসাব করা হয়েছে। বাস্তব ট্র্যাকে বাম বাঁক, স্বয়ংক্রিয় পূর্ণ ল্যাপ এবং Pi-তে যৌথ পদ্ধতির কার্যকারিতা এখনো যাচাই করা বাকি।",
    languageNote: "ডিফল্ট ভাষা ইংরেজি। এই সুইচটি পাবলিক প্রজেক্ট ব্রিফের ভাষা বদলায়। গবেষণা নথির অ্যাক্সেস রক্ষণাবেক্ষণাধীন।",
  },
} as const;

const subsystemIcons = [Navigation, WalletCards, MapPinned, ShieldCheck] as const;

export default function AssistivePaper() {
  const [language, setLanguage] = useState<Language>("en");
  const [showMaintenance, setShowMaintenance] = useState(false);
  const copy = COPY[language];

  return (
    <section id="assistive-system" className="paper-showcase" aria-labelledby="assistive-system-title">
      <div className="paper-console">
        <div className="paper-toolbar">
          <span className="paper-lock"><i aria-hidden="true" /> ASSISTIVE VEHICLE / SYSTEM ONLINE</span>
          <div className="paper-language" role="group" aria-label={copy.languageLabel}>
            <span><Languages aria-hidden="true" size={15} /> {copy.languageLabel}</span>
            <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" aria-pressed={language === "bn"} onClick={() => setLanguage("bn")}>বাংলা</button>
          </div>
        </div>

        <div className="paper-grid">
          <AssistiveScanner
            title={copy.scannerTitle}
            description={copy.scannerDescription}
            note={copy.scannerNote}
          />

          <article className="paper-copy" lang={language} aria-live="polite">
            <span className="paper-eyebrow">{copy.eyebrow}</span>
            <h2 id="assistive-system-title">{copy.title}</h2>
            <p className="paper-lead">{copy.lead}</p>
            <div className="paper-actions">
              <button
                type="button"
                className="btn primary"
                aria-expanded={showMaintenance}
                aria-controls="publication-maintenance-message"
                onClick={() => setShowMaintenance(true)}
              >
                <Wrench aria-hidden="true" size={17} /> {copy.publicationAccess}
              </button>
              {showMaintenance && (
                <p className="maintenance-message" id="publication-maintenance-message" role="status">
                  {copy.maintenanceMessage}
                </p>
              )}
            </div>

            <h3 className="paper-minihead">{copy.metricsLabel}</h3>
            <dl className="paper-metrics">
              {copy.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                  <small>{metric.note}</small>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="paper-detail" lang={language}>
          <h3>{copy.systemsLabel}</h3>
          <div className="paper-systems">
            {copy.systems.map((system, index) => {
              const Icon = subsystemIcons[index];
              return (
                <article key={system.title}>
                  <Icon aria-hidden="true" size={20} />
                  <h4>{system.title}</h4>
                  <p>{system.text}</p>
                </article>
              );
            })}
          </div>
          <aside className="paper-limit">
            <b>{copy.limitsLabel}</b>
            <p>{copy.limits}</p>
          </aside>
          <p className="paper-language-note">{copy.languageNote}</p>
        </div>
      </div>
    </section>
  );
}
