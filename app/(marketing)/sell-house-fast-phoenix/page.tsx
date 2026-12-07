import { cacheLife } from "next/cache";
import type { Metadata } from "next";
import Link from "next/link";
import { CityLinks } from "@/components/marketing/city-links";
import { ClosingBand } from "@/components/marketing/closing-band";
import { Comparison } from "@/components/marketing/comparison";
import { FaqList } from "@/components/marketing/faq-list";
import { JsonLd } from "@/components/marketing/json-ld";
import { LeadForm } from "@/components/marketing/lead-form";
import { businessRef } from "@/components/marketing/local-business";
import { Section } from "@/components/marketing/section";
import { SituationLinks } from "@/components/marketing/situation-links";
import type { Faq } from "@/lib/content/faqs";
import { hreflang } from "@/lib/i18n/routes";
import { site } from "@/lib/site";

const path = "/sell-house-fast-phoenix";
const esPath = "/es/vender-casa-rapido-phoenix";
const title = "Sell My House Fast in Phoenix, AZ";
const description =
  "Need to sell your house fast in Phoenix? What really sets the closing date, what can slow a fast sale down, and how a cash sale as-is can close on your timeline.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, ...hreflang(path, esPath) },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: path,
    title: `${title} · Vamos Properties`,
    description,
    images: [{ url: site.ogImagePath, alt: site.ogImageAlt }],
  },
};

const speedFactors = [
  {
    title: "Clean title",
    body: "The title company searches the county records for liens, judgments, and anyone else with a claim. A clean search is the single biggest reason a sale closes quickly.",
  },
  {
    title: "Everyone who has to sign",
    body: "Every owner on the deed, and sometimes a spouse, has to sign. An heir in another state or an ex who has to be found is the most common reason a date moves.",
  },
  {
    title: "Payoff letters",
    body: "Your lender, any second loan, the HOA, and the County Treasurer each send a payoff. Most come back within days, but asking early keeps them off the critical path.",
  },
  {
    title: "No buyer's loan",
    body: "A cash purchase has no appraisal, no lender underwriting, and no financing contingency, which is usually where retail sales lose weeks or fall apart.",
  },
];

const timeline = [
  {
    title: "The first call",
    body: "Send the address or call. Our specialists ask about the loan, the condition, who is on the title, and the date you are working toward.",
  },
  {
    title: "One walkthrough",
    body: "We look at the house once, as it is. No cleaning, no staging, no list of repairs to finish first.",
  },
  {
    title: "A written offer",
    body: "You get the price and the math behind it: the estimated payoff, the costs we cover, and what should be left for you.",
  },
  {
    title: "Title opens escrow",
    body: "If you accept, a Maricopa County title company orders the title search and the payoffs. We tell you right away if anything could move the date.",
  },
  {
    title: "Closing on your date",
    body: "You sign, the title company pays the loan and any liens, and the rest is wired to you. If you need a little time after closing to move, ask before you sign.",
  },
];

const reasons = [
  ["A job or family move", "You have a start date somewhere else and cannot carry two housing payments.", "/sell/relocation"],
  ["Behind on payments", "The mortgage, taxes, or HOA are falling behind and the gap keeps growing.", "/sell/behind-on-mortgage"],
  ["A trustee sale date", "A Notice of Trustee's Sale is recorded and the calendar is the emergency.", "/stop-foreclosure"],
  ["An inherited or vacant house", "Nobody lives there, but the bills and the risks keep coming.", "/sell/vacant-house"],
  ["A divorce", "Both owners want it settled without months of showings.", "/sell/divorce"],
  ["Repairs you cannot fund", "The roof, the AC, or the foundation needs more than you want to spend.", "/sell/as-is"],
] as const;

const faqs: Faq[] = [
  {
    question: "How fast can I sell my house in Phoenix?",
    answer:
      "With a cash buyer, the closing date is mostly set by the title company: how quickly the title search, payoffs, and signatures come together. When title is clean, that is often a couple of weeks. When an heir, a lien, or a lender has to be sorted out first, it takes longer, and we tell you that up front.",
  },
  {
    question: "Is a fast cash sale worth less than listing?",
    answer:
      "Usually, yes. A cash price is typically below what a patient retail listing might bring, because the house is bought as-is and the buyer covers the closing costs and the risk. We show you the math so you can compare it with listing.",
  },
  {
    question: "Can I choose a later closing date?",
    answer:
      "Yes. Fast is an option, not a requirement. Many sellers pick a date that fits a move, a school year, or a new job.",
  },
  {
    question: "Do I have to fix or clean anything to sell fast?",
    answer:
      "No. We buy the house as it is. Take what you want and leave the rest.",
  },
  {
    question: "What slows a fast sale down the most?",
    answer:
      "A missing signer, an unreleased lien, or a payoff that is higher than expected. Telling us early about heirs, liens, or second loans is the best way to keep the date.",
  },
  {
    question: "Do you charge fees or commission?",
    answer:
      "You do not pay us a commission or a fee to get an offer. The settlement statement from the title company shows every cost before you sign.",
  },
];

export default async function SellHouseFastPhoenixPage() {
  "use cache";
  cacheLife("hours");
  const pageUrl = `${site.url}${path}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Sell your house fast in Phoenix", item: pageUrl },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          serviceType: "Cash home buyer",
          url: pageUrl,
          description,
          provider: businessRef(),
          areaServed: { "@type": "AdministrativeArea", name: "Maricopa County, AZ" },
        }}
      />

      <Section>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-link">Sell your house fast in Phoenix</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Need to sell your house fast? Start with the date you need.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
          Vamos buys houses across Phoenix and Maricopa County for cash, as they are. Tell us the date you are working toward, and we will tell you honestly whether title can meet it.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#offer" className="inline-flex min-h-12 items-center justify-center bg-amber px-6 text-base font-semibold text-amber-ink">
            Get a cash offer
          </a>
          <a href={site.phoneTel} className="inline-flex min-h-12 items-center justify-center border border-line px-6 text-base font-semibold text-ink">
            Call or text {site.phoneDisplay}
          </a>
        </div>
        <div className="mt-10 max-w-2xl space-y-4 text-lg leading-8 text-ink">
          <p>
            &quot;Fast&quot; means different things. For some sellers it is a closing before a new job starts. For others it is simply not spending another summer paying for a house they do not live in. What most people mean is a sale that does not depend on repairs, showings, or a buyer&apos;s loan getting approved.
          </p>
          <p>
            That is what a cash sale removes. What it cannot remove is the paperwork: the title search, the payoffs, and the signatures. Those set the real closing date, so we look at them on the first call instead of promising a number of days.
          </p>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">What actually decides how fast you can close.</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {speedFactors.map((item) => (
            <li key={item.title} className="bg-panel p-6">
              <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">From the first call to closing.</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {timeline.map((step, index) => (
            <li key={step.title} className="border-t-2 border-navy pt-5">
              <span className="text-sm font-semibold tracking-wide text-link">0{index + 1}</span>
              <h3 className="mt-2 text-2xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl leading-7 text-muted">
          The longer version is our guide on <Link href="/guides/cash-sale" className="font-semibold text-link">how a cash sale works in Phoenix</Link>.
        </p>
      </Section>

      <Section tone="mist">
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">Why people in the Valley need to sell quickly.</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([heading, body, href]) => (
            <li key={href} className="flex flex-col bg-panel p-6">
              <h3 className="text-xl font-semibold text-ink">{heading}</h3>
              <p className="mt-3 flex-1 leading-7 text-muted">{body}</p>
              <Link href={href} className="mt-4 font-semibold text-link">
                Read more
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Comparison />
      </Section>

      <Section tone="mist">
        <div id="offer" className="grid scroll-mt-24 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.9fr)]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-link">Get your offer</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">Send the address and your date.</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
              Our specialists read it and call you back. If the date is not realistic, we say so on that call, not the week before closing.
            </p>
            <p className="mt-6 leading-7 text-muted">
              Not sure a fast sale is the right move? Compare it with{" "}
              <Link href="/cash-offer" className="font-semibold text-link">a regular cash offer</Link> or{" "}
              <Link href="/take-over-payments" className="font-semibold text-link">taking over the payments</Link>.
            </p>
          </div>
          <LeadForm sourcePath={path} language="en" />
        </div>
      </Section>

      <Section>
        <FaqList faqs={faqs} heading="Questions about selling fast" />
      </Section>

      <Section tone="mist">
        <SituationLinks />
        <div className="mt-14">
          <CityLinks heading="We buy fast across the Valley" />
        </div>
      </Section>

      <ClosingBand
        title="Tell us the date. We will tell you if title can meet it."
        body="Asking for a number does not put the house under contract."
      />
    </>
  );
}
