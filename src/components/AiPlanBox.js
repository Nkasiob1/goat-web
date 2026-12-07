// src/components/AiPlanBox.js
// The GOAT AI box on the home page and under each Vet report.
// CHANGED: people who already pay see THEIR pass ("Weekly pass · 6 days left") with an upgrade/extend offer,
// instead of the two prices again. Everyone else sees the prices and a Pay button, as before.
// All words come from lib/i18n/ai.js (10 languages).
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";                  // NEW: to know who is logged in
import { useLang } from "../lib/i18n/useLang";               // the visitor's language
import { a } from "../lib/i18n/ai";                          // GOAT AI + pay-page words
import { PLANS, naira } from "../lib/plans";                 // ₦500 / 7 days, ₦1,500 / 30 days
import { WHATSAPP_URL } from "../lib/site";                  // the WhatsApp bot

const DAY = 86400000;                                        // one day in milliseconds
const MONTH = PLANS.find((p) => p.id === "month");           // the 30-day pass (price shown on the offer)

// NEW: ask the server whether this visitor has an active pass. Returns { paid, paidUntil, plan } or null.
async function loadStatus() {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return null;                                   // not logged in -> show the normal prices
  const res = await fetch("/api/ai/chat", { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const info = await res.json();
  if (info.paidUntil) {                                      // days left, worked out here (not while drawing the page)
    info.daysLeft = Math.max(1, Math.ceil((new Date(info.paidUntil) - Date.now()) / DAY)); // 0.3 days left = "last day"
  }
  return info;
}

// NEW: "Weekly pass · 6 days left · until 14 Dec" + an upgrade (weekly) or extend (monthly) offer
function ActivePass({ info, lang }) {
  const until = new Date(info.paidUntil);
  const daysLeft = info.daysLeft;                                                // worked out in loadStatus()
  const date = until.toLocaleDateString(lang, { day: "numeric", month: "short" }); // "14 Dec" in their language
  const planName = a(info.plan === "week" ? "planWeek" : info.plan === "month" ? "planMonth" : "planPass", lang);
  const weekly = info.plan === "week";                                           // weekly -> offer the monthly upgrade
  const price = naira(MONTH.naira);

  return (
    <section className="mt-8 rounded-3xl border border-forest bg-water p-6 text-start">
      <p className="text-sm font-semibold uppercase tracking-wider text-forest">✅ {a("active", lang)}</p>
      <p className="mt-2 text-xl font-bold text-ink">{planName}</p>
      <p className="mt-1 text-sm text-stone">
        {daysLeft === 1 ? a("left1", lang, { date }) : a("left", lang, { n: daysLeft, date })}
      </p>

      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent("goat:ai-open"))}   // opens the GOAT AI chat (AiChat listens)
        className="mt-4 inline-flex min-h-11 items-center rounded-full bg-forest px-6 font-semibold text-water hover:bg-moss"
      >
        🐐 {a("askAi", lang)}
      </button>

      {/* the offer: weekly -> upgrade to monthly; monthly -> add 30 more days */}
      <div className="mt-5 rounded-2xl bg-sage p-4">
        <p className="font-semibold text-ink">{a(weekly ? "upTitle" : "extTitle", lang)}</p>
        <p className="mt-1 text-sm text-stone">{a(weekly ? "upSub" : "extSub", lang, { price })}</p>
        <Link href="/pay?plan=month" className="mt-3 inline-block text-sm font-semibold text-forest underline">
          {a(weekly ? "upBtn" : "extBtn", lang, { price })} →
        </Link>
      </div>
    </section>
  );
}

export default function AiPlanBox() {
  const lang = useLang();
  const [info, setInfo] = useState(null);                    // NEW: the visitor's pass, once loaded
  const perks = a("perks", lang).split(" · ");              // "Expert answers... · Company Check... · ..." -> a list

  useEffect(() => {
    loadStatus().then(setInfo).catch(() => {});              // a failed check just shows the normal prices
  }, []);

  if (info?.paid && info.paidUntil) return <ActivePass info={info} lang={lang} />; // NEW: paying customer

  return (
    <section className="mt-8 rounded-3xl border border-line bg-water p-6 text-start">
      <p className="text-sm font-semibold uppercase tracking-wider text-forest">🐐 {a("payTitle", lang)}</p>
      <p className="mt-2 text-ink">{a("paySub", lang)}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-stone">
        {perks.map((p) => (
          <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-forest">✓</span>{p}</li>
        ))}
      </ul>

      {/* the two passes, side by side */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {PLANS.map((p) => (
          <div key={p.id} className={`rounded-2xl border p-4 ${p.best ? "border-forest" : "border-line"}`}>
            <p className="text-2xl font-bold text-ink">{naira(p.naira)}</p>
            <p className="text-sm text-stone">{a(p.id, lang)}</p>       {/* "7 days" / "30 days" */}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href="/pay" className="inline-flex min-h-11 items-center rounded-full bg-forest px-6 font-semibold text-water hover:bg-moss">
          {a("subscribe", lang)}                                           {/* "Get GOAT AI" */}
        </Link>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-forest underline">
          WhatsApp
        </a>
      </div>
      <p className="mt-3 text-xs text-stone">{a("secure", lang)} {a("disclaimer", lang)}</p>
    </section>
  );
}
