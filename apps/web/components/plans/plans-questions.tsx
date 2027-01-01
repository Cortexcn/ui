import Link from "next/link";
import type { ReactNode } from "react";

import { PLAN_REFUND_DAYS } from "@/lib/service-pricing";
import { CUSTOM_QUOTE_PATH } from "@/lib/site-config";
import { TEMPLATE_PACK_PRICE } from "@/lib/template-pack";
import { CARE_COUNT } from "@/lib/template-plans";

const linkClassName =
  "text-foreground underline underline-offset-4 hover:no-underline";

const QUESTIONS: { question: string; answer: ReactNode }[] = [
  {
    question: "What do I get when I buy a template?",
    answer:
      "The full project as a zip file: every page, component, and demo file, built with Next.js, React, and Tailwind CSS. You download it from your purchases page.",
  },
  {
    question: `Which new templates are free with the $${TEMPLATE_PACK_PRICE} pack?`,
    answer:
      "Every website template and dashboard we add to this page in the 12 months after you buy. We don't promise a number. Templates that are already out, and the ones with a checkout of their own, such as Sluicebase, are not part of it.",
  },
  {
    question: "Can I buy a fourth template for less?",
    answer:
      "No. The pack covers three, once per account. Any template after that is at its own price.",
  },
  {
    question: `What if my three cost less than $${TEMPLATE_PACK_PRICE}?`,
    answer:
      "Then buy them one by one and pay less. Take the pack only if you also want the free year of new templates.",
  },
  {
    question: "What does the free maintenance cover?",
    answer: `For 2 months after you buy, we fix bugs in the template, answer setup questions by email, and help you move your data over. It comes with the ${CARE_COUNT} templates marked "2 months of maintenance".`,
  },
  {
    question: "Can I use a template for a client?",
    answer:
      "Yes, in as many personal, commercial, and client projects as you like.",
  },
  {
    question: "Can I get a refund?",
    answer: (
      <>
        Yes, in full within {PLAN_REFUND_DAYS} days of paying, for one template,
        for the pack, or for Pro. The{" "}
        <Link className={linkClassName} href="/refunds">
          refund policy
        </Link>{" "}
        has the details.
      </>
    ),
  },
  {
    question: "How do I pay?",
    answer:
      "Checkout signs you in, and Dodo Payments takes the payment in US dollars. Your templates are on your purchases page once it goes through.",
  },
  {
    question: "I already bought a license. What changes?",
    answer:
      "Nothing. You keep everything your license included when you bought it.",
  },
  {
    question: "Can you change a template for me, or build something new?",
    answer: (
      <>
        Yes. That is custom work with its own quote. You can{" "}
        <Link className={linkClassName} href={CUSTOM_QUOTE_PATH}>
          get an estimate
        </Link>{" "}
        before you write to us.
      </>
    ),
  },
];

/** Every answer in the open, so the whole deal can be read on one page. */
export function PlansQuestions() {
  return (
    <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
      {QUESTIONS.map((item) => (
        <div className="flex flex-col gap-1.5" key={item.question}>
          <dt className="font-medium text-lg tracking-[-0.02em]">
            {item.question}
          </dt>
          <dd className="text-body leading-[1.55]">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}
