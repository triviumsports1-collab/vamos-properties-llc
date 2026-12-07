import { cacheLife } from "next/cache";
import type { Metadata } from "next";
import Link from "next/link";
import { CityLinks } from "@/components/marketing/city-links";
import { ClosingBand } from "@/components/marketing/closing-band";
import { FaqList } from "@/components/marketing/faq-list";
import { JsonLd } from "@/components/marketing/json-ld";
import { LeadForm } from "@/components/marketing/lead-form";
import { businessRef } from "@/components/marketing/local-business";
import { Section } from "@/components/marketing/section";
import { SituationLinks } from "@/components/marketing/situation-links";
import type { Faq } from "@/lib/content/faqs";
import { hreflang } from "@/lib/i18n/routes";
import { site, spanishForeclosurePath } from "@/lib/site";

const enPath = "/sell-house-fast-phoenix";
const path = "/es/vender-casa-rapido-phoenix";
const title = "Vender mi casa rápido en Phoenix, AZ";
const description =
  "¿Necesita vender su casa rápido en Phoenix? Qué decide de verdad la fecha de cierre, qué puede atrasar una venta rápida y cómo una venta de contado tal como está puede cerrar a su tiempo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, ...hreflang(enPath, path) },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "es_US",
    url: path,
    title: `${title} · Vamos Properties`,
    description,
    images: [{ url: site.ogImagePath, alt: site.ogImageAlt }],
  },
};

const speedFactors = [
  {
    title: "Un título limpio",
    body: "La compañía de títulos revisa los registros del condado para ver gravámenes, juicios y a cualquier otra persona con un reclamo. Un título limpio es la razón principal de que una venta cierre rápido.",
  },
  {
    title: "Todos los que tienen que firmar",
    body: "Cada dueño en la escritura, y a veces el cónyuge, tiene que firmar. Un heredero en otro estado o una expareja a quien hay que encontrar es la causa más común de que se mueva la fecha.",
  },
  {
    title: "Los saldos para liquidar",
    body: "Su banco, un segundo préstamo, la HOA y el Tesorero del condado mandan cada uno su saldo. La mayoría llega en días, pero pedirlos temprano evita atrasos.",
  },
  {
    title: "Sin préstamo del comprador",
    body: "Una compra de contado no tiene avalúo, ni revisión del banco, ni condición de financiamiento, que es donde las ventas normales pierden semanas o se caen.",
  },
];

const timeline = [
  {
    title: "La primera llamada",
    body: "Mande la dirección o llámenos. Nuestros especialistas preguntan por el préstamo, el estado de la casa, quién está en el título y la fecha que usted necesita.",
  },
  {
    title: "Una sola visita",
    body: "Vemos la casa una vez, tal como está. Sin limpiar, sin arreglar y sin una lista de reparaciones.",
  },
  {
    title: "Una oferta por escrito",
    body: "Recibe el precio y las cuentas: el saldo estimado, los costos que cubrimos y lo que le debería quedar.",
  },
  {
    title: "La compañía de títulos abre el trámite",
    body: "Si acepta, una compañía de títulos del condado de Maricopa pide la búsqueda del título y los saldos. Le avisamos de inmediato si algo puede mover la fecha.",
  },
  {
    title: "El cierre en su fecha",
    body: "Usted firma, la compañía de títulos paga el préstamo y los gravámenes, y le transfiere el resto. Si necesita unos días después del cierre para mudarse, pregúntelo antes de firmar.",
  },
];

const reasons = [
  ["Una mudanza por trabajo o familia", "Tiene una fecha en otro lugar y no puede pagar dos viviendas.", "/es/vender/mudanza"],
  ["Atrasado con los pagos", "La hipoteca, los impuestos o la HOA se atrasan y la diferencia crece.", "/es/vender/atrasado-hipoteca"],
  ["Una fecha de venta del fiduciario", "Ya se registró un Aviso de Venta del Fiduciario y el calendario es la emergencia.", spanishForeclosurePath],
  ["Una casa heredada o vacía", "Nadie vive ahí, pero las cuentas y los riesgos siguen.", "/es/vender/casa-vacia"],
  ["Un divorcio", "Los dos dueños quieren resolverlo sin meses de visitas.", "/es/vender/divorcio"],
  ["Reparaciones que no puede pagar", "El techo, el aire o los cimientos necesitan más de lo que quiere gastar.", "/es/vender/tal-como-esta"],
] as const;

const faqs: Faq[] = [
  {
    question: "¿Qué tan rápido puedo vender mi casa en Phoenix?",
    answer:
      "Con un comprador de contado, la fecha de cierre la decide sobre todo la compañía de títulos: qué tan rápido se juntan la búsqueda del título, los saldos y las firmas. Cuando el título está limpio, muchas veces es cuestión de un par de semanas. Cuando hay que resolver primero un heredero, un gravamen o un banco, tarda más, y se lo decimos desde el principio.",
  },
  {
    question: "¿Una venta rápida de contado vale menos que listar la casa?",
    answer:
      "Normalmente sí. Un precio de contado suele ser menor que lo que podría traer una venta normal con paciencia, porque la casa se compra tal como está y el comprador cubre los costos de cierre y el riesgo. Le mostramos las cuentas para que compare.",
  },
  {
    question: "¿Puedo elegir una fecha de cierre más tarde?",
    answer:
      "Sí. Rápido es una opción, no una obligación. Muchos vendedores eligen una fecha que les cuadre con una mudanza, el año escolar o un trabajo nuevo.",
  },
  {
    question: "¿Tengo que arreglar o limpiar algo para vender rápido?",
    answer:
      "No. Compramos la casa tal como está. Llévese lo que quiera y deje lo demás.",
  },
  {
    question: "¿Qué es lo que más atrasa una venta rápida?",
    answer:
      "Una firma que falta, un gravamen sin liberar o un saldo más alto de lo esperado. Avisarnos temprano de herederos, gravámenes o segundos préstamos es la mejor forma de mantener la fecha.",
  },
  {
    question: "¿Cobran comisión o cuotas?",
    answer:
      "Usted no nos paga comisión ni cuota por recibir una oferta. El estado de cuenta de la compañía de títulos muestra cada costo antes de que firme.",
  },
];

export default async function VenderCasaRapidoPhoenixPage() {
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
            { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/es` },
            { "@type": "ListItem", position: 2, name: "Vender su casa rápido en Phoenix", item: pageUrl },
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
          inLanguage: "es",
          provider: businessRef(),
          areaServed: { "@type": "AdministrativeArea", name: "Maricopa County, AZ" },
        }}
      />

      <Section>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-link">Vender su casa rápido en Phoenix</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          ¿Necesita vender su casa rápido? Empiece por la fecha que necesita.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
          Vamos compra casas en Phoenix y en todo el condado de Maricopa, al contado y tal como están. Díganos la fecha que necesita y le diremos con honestidad si la compañía de títulos puede cumplirla.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#offer" className="inline-flex min-h-12 items-center justify-center bg-amber px-6 text-base font-semibold text-amber-ink">
            Reciba una oferta de contado
          </a>
          <a href={site.phoneTel} className="inline-flex min-h-12 items-center justify-center border border-line px-6 text-base font-semibold text-ink">
            Llame o mande texto al {site.phoneDisplay}
          </a>
        </div>
        <div className="mt-10 max-w-2xl space-y-4 text-lg leading-8 text-ink">
          <p>
            &quot;Rápido&quot; significa cosas distintas. Para algunos es cerrar antes de empezar un trabajo nuevo. Para otros es no pagar otro verano por una casa donde ya no viven. Lo que casi todos quieren decir es una venta que no dependa de reparaciones, visitas ni de que aprueben el préstamo de un comprador.
          </p>
          <p>
            Eso es lo que quita una venta de contado. Lo que no puede quitar es el papeleo: la búsqueda del título, los saldos y las firmas. Eso decide la fecha real de cierre, por eso lo revisamos en la primera llamada en lugar de prometer un número de días.
          </p>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">Lo que de verdad decide qué tan rápido puede cerrar.</h2>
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
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">De la primera llamada al cierre.</h2>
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
          Si quiere más detalle, lea <Link href="/es/oferta-en-efectivo" className="font-semibold text-link">cómo se calcula una oferta de contado</Link>.
        </p>
      </Section>

      <Section tone="mist">
        <h2 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">Por qué la gente del Valle necesita vender rápido.</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([heading, body, href]) => (
            <li key={href} className="flex flex-col bg-panel p-6">
              <h3 className="text-xl font-semibold text-ink">{heading}</h3>
              <p className="mt-3 flex-1 leading-7 text-muted">{body}</p>
              <Link href={href} className="mt-4 font-semibold text-link">
                Leer más
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div id="offer" className="grid scroll-mt-24 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.9fr)]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-link">Reciba su oferta</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">Mande la dirección y su fecha.</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
              Nuestros especialistas la leen y le llaman. Si la fecha no es realista, se lo decimos en esa llamada, no una semana antes del cierre.
            </p>
            <p className="mt-6 leading-7 text-muted">
              ¿No sabe si una venta rápida le conviene? Compárela con{" "}
              <Link href="/es/oferta-en-efectivo" className="font-semibold text-link">una oferta de contado normal</Link> o con{" "}
              <Link href="/es/tomar-los-pagos" className="font-semibold text-link">tomar los pagos</Link>.
            </p>
          </div>
          <LeadForm sourcePath={path} language="es" />
        </div>
      </Section>

      <Section tone="mist">
        <FaqList faqs={faqs} heading="Preguntas sobre vender rápido" />
      </Section>

      <Section>
        <SituationLinks language="es" />
        <div className="mt-14">
          <CityLinks language="es" heading="Compramos rápido en todo el Valle" />
        </div>
      </Section>

      <ClosingBand
        title="Díganos la fecha. Le diremos si la compañía de títulos puede cumplirla."
        body="Pedir un número no pone la casa bajo contrato."
        offerLabel="Pedir mi oferta"
      />
    </>
  );
}
