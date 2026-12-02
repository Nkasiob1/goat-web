// src/app/refunds/page.js
// NEW: the Refund Policy at goatwatch.app/refunds (Paystack asked for a published refund policy).
// Uses the same layout as Terms/Privacy. Keep it in step with the "payments" section of /terms.
import LegalPage, { CONTACT_EMAIL } from "@/components/LegalPage"; // shared layout + support email
import { CAC_NUMBER } from "@/lib/site";                            // Business Name Reg. No.

export const metadata = {
  title: "Refund Policy | GOAT",                                   // browser tab title
  description: "When and how GOAT refunds GOAT AI and GOAT Guard Pro payments.",
  alternates: { canonical: "/refunds" },                           // the one official address of this page
};

const sections = [                                                 // each section: id (for links), title, body
  {
    id: "what",
    title: "What you pay for",
    body: [
      "Checking coins, the Launch Radar and alerts are free. Payments are only for optional digital passes, sold by GOATWATCH TECHNOLOGIES and processed securely by Paystack:",
      [
        "GOAT AI: ₦500 for 7 days or ₦1,500 for 30 days.",
        "GOAT Guard Pro (for one Telegram group): ₦5,000 for 30 days.",
      ],
      "A pass starts as soon as Paystack confirms your payment. Passes never renew automatically, so you are only charged when you choose to buy.",
    ],
  },
  {
    id: "full",
    title: "When you get a full refund",
    body: [
      [
        "You were charged, but your pass was not switched on, and we can't switch it on within 2 working days of you telling us.",
        "You were charged twice, or charged the wrong amount, for the same purchase.",
        "You bought a pass by mistake and haven't used it: ask within 24 hours of paying.",
      ],
    ],
  },
  {
    id: "partial",
    title: "If GOAT stops working",
    body: [
      "If GOAT AI or Guard Pro is unavailable for more than 24 hours in a row because of a problem on our side, we will add the lost days to your pass or, if you prefer, refund the unused part of it.",
    ],
  },
  {
    id: "not",
    title: "What we don't refund",
    body: [
      [
        "Days you have already used, or unused days on a pass you have been using, except in the cases above.",
        "Disagreeing with a check result. GOAT's results are automated information about risk, not advice or a guarantee, and you can see the reasons behind every result before you buy a pass.",
        "Trading or investment losses of any kind. GOAT never holds your money and never trades for you.",
      ],
    ],
  },
  {
    id: "how",
    title: "How to ask for a refund",
    body: [
      `Email ${CONTACT_EMAIL} with: your GOAT ID, the email address you paid with, the Paystack payment reference (from your receipt email) and what went wrong.`,
      "We reply within 2 working days. Approved refunds go back to the card or account you paid with through Paystack. After we send it, your bank may take up to 10 working days to show it.",
      "Please contact us before disputing a payment with your bank. It is usually much faster for you.",
    ],
  },
  {
    id: "who",
    title: "Who we are",
    body: [
      `GOAT is operated by GOATWATCH TECHNOLOGIES (Business Name Reg. No. ${CAC_NUMBER}), Oyigbo, Rivers State, Nigeria. Our full Terms of Use are at goatwatch.app/terms.`,
    ],
  },
];

export default function RefundsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Refund Policy"
      updated="2 December 2026"
      intro="This policy explains when we refund payments for GOAT AI and GOAT Guard Pro, and how to ask for one."
      sections={sections}
    />
  );
}
