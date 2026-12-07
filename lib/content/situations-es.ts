import type { Faq } from "@/lib/content/faqs";
import { spanishForeclosurePath } from "@/lib/site";

type Block = { title: string; body: string };

export type SituationEs = {
  /** English slug this page mirrors (used for hreflang). */
  enSlug: string;
  slug: string;
  label: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  heroLine: string;
  blurb: string;
  intro: string[];
  fact: { text: string; note: string };
  problems: Block[];
  steps: Block[];
  rules: Block[];
  gather: string[];
  faqs: Faq[];
  related: Array<{ href: string; label: string }>;
  /** YYYY-MM-DD of the last content change to this page pair; feeds the sitemap's lastmod. */
  updatedAt?: string;
};

const cashOffer = { href: "/es/oferta-en-efectivo", label: "Cómo se calcula una oferta de contado" };
const foreclosure = { href: spanishForeclosurePath, label: "¿Atrasado con los pagos? Detener una ejecución hipotecaria" };
const takeOver = { href: "/es/tomar-los-pagos", label: "Tomar los pagos" };

export const situationsEs: SituationEs[] = [
  {
    enSlug: "inherited-house",
    slug: "casa-heredada",
    label: "Casa heredada o sucesión",
    title: "Vender una casa heredada en Phoenix al contado",
    description:
      "¿Heredó una casa en el condado de Maricopa? Cómo una sucesión (probate), una escritura de beneficiario o una declaración jurada de patrimonio pequeño deciden quién firma, y cómo funciona una venta de contado.",
    eyebrow: "Heredó una casa en Arizona",
    h1: "Venda una casa heredada sin arreglarla ni vaciarla primero.",
    heroLine:
      "La casa llegó con una llave, un préstamo y un garaje lleno de la vida de otra persona. Antes de venderla, alguien tiene que tener el derecho de firmar. Empezamos por ahí.",
    blurb: "Sucesión, escritura de beneficiario, hermanos que no se ponen de acuerdo y una casa vacía.",
    intro: [
      "Casi todas las casas heredadas de las que nos hablan en el Valle no son primero un problema de bienes raíces. Son un problema de papeles: quién es dueño ahora, quién puede firmar y quién tiene que estar de acuerdo.",
      "Arizona ofrece varias formas de resolverlo. A veces una escritura de beneficiario ya lo hizo. A veces basta una declaración jurada de patrimonio pequeño. Y a veces la Corte Superior del condado de Maricopa tiene que nombrar primero a un representante personal. La respuesta decide qué tan pronto se puede cerrar, por eso es lo primero que preguntamos.",
      "Después de eso, la casa es la parte fácil. La compramos tal como está, con los muebles, el techo viejo y las cajas del garaje, y una compañía de título paga el préstamo y los gravámenes con la venta.",
    ],
    fact: {
      text: "Una escritura de beneficiario (A.R.S. § 33-405) registrada antes de que el dueño falleciera puede pasar la casa a la persona nombrada sin sucesión. Solo funciona si se registró en vida del dueño.",
      note: "Revise en el Registrador del condado de Maricopa si hay una escritura a nombre del dueño antes de dar por hecho que necesita una sucesión.",
    },
    problems: [
      {
        title: "Nadie vive ahí y sigue costando dinero",
        body: "La hipoteca, los impuestos, el seguro, la HOA y la luz del verano siguen llegando mientras se arregla la herencia. Una casa vacía también puede ser más difícil de asegurar.",
      },
      {
        title: "Los herederos no se ponen de acuerdo",
        body: "Uno quiere quedarse con ella, otro rentarla y otro venderla. Una venta necesita a quienes tienen derecho a firmar. Podemos mostrar a todos el mismo número y el mismo cálculo.",
      },
      {
        title: "Toda una vida de cosas adentro",
        body: "No tiene que vaciarla. Llévense lo que importa a la familia y dejen lo demás. Limpiarla es trabajo nuestro después del cierre.",
      },
      {
        title: "Reparaciones que nadie quiere pagar",
        body: "Una casa heredada a menudo necesita techo, plomería o aire acondicionado que se fueron dejando. Un precio de contado ya lo toma en cuenta, así la herencia no adelanta dinero.",
      },
    ],
    steps: [
      {
        title: "Cuéntenos qué tiene la herencia",
        body: "La dirección, el nombre en la escritura, si hay testamento, escritura de beneficiario o un caso en la corte, y cuánto se debe de la casa.",
      },
      {
        title: "Reciba un número por la casa tal como está",
        body: "Nuestros especialistas ven la casa y dan a todos los herederos el mismo número con el cálculo. Nadie tiene que limpiar ni reparar nada antes.",
      },
      {
        title: "Cierre cuando los papeles lo permitan",
        body: "Una compañía de título del condado de Maricopa confirma quién puede firmar, paga el préstamo y los gravámenes, y entrega el resto como indique la herencia.",
      },
    ],
    rules: [
      {
        title: "Quién puede firmar",
        body: "Normalmente la persona nombrada en una escritura de beneficiario, un heredero con una declaración jurada de patrimonio pequeño, o un representante personal nombrado por la corte. La compañía de título pedirá el documento que da esa autoridad.",
      },
      {
        title: "El camino de patrimonio pequeño para una casa",
        body: "Arizona permite una declaración jurada para bienes inmuebles en lugar de una sucesión completa cuando los bienes inmuebles en Arizona están por debajo del límite de A.R.S. § 14-3971, que es de $300,000 en bienes inmuebles de Arizona después de restar los gravámenes para declaraciones presentadas desde el 26 de septiembre de 2025, y han pasado al menos seis meses desde el fallecimiento.",
      },
      {
        title: "El préstamo no se vence solo porque el dueño falleció",
        body: "La ley federal (Garn–St Germain) generalmente impide que el prestamista cobre todo el préstamo solo porque la casa pasó a un familiar por fallecimiento. Los pagos sí tienen que seguir, así que no conviene esperar demasiado.",
      },
    ],
    gather: [
      "El certificado de defunción",
      "El testamento o fideicomiso, si existe",
      "Cualquier escritura de beneficiario o cartas de la corte que nombren a un representante personal",
      "El último estado de cuenta de la hipoteca y la factura de impuestos",
      "Nombre y contacto de la HOA, si hay una",
      "Nombres y teléfonos de los demás herederos",
    ],
    faqs: [
      {
        question: "¿Podemos vender antes de que termine la sucesión?",
        answer:
          "Pueden hablar con nosotros, recibir un número y firmar cuando alguien tenga la autoridad legal para vender. En una sucesión informal, el representante personal a menudo puede vender una vez nombrado, sin esperar a que se cierre la herencia. Su abogado puede confirmar qué permiten sus cartas.",
      },
      {
        question: "¿Tenemos que vaciar la casa?",
        answer:
          "No. Llévense lo que la familia quiera conservar. Lo que quede después del cierre es asunto nuestro, incluidos muebles, aparatos y lo que haya en el garaje.",
      },
      {
        question: "¿Y si un heredero no quiere vender?",
        answer:
          "No presionamos a nadie. Una venta necesita a quienes tienen derecho a firmar, y a veces los herederos o la corte tienen que resolverlo primero. Podemos dar a todos la misma oferta por escrito para que la conversación empiece con los mismos datos.",
      },
      {
        question: "La casa todavía tiene hipoteca. ¿Es un problema?",
        answer:
          "No por sí solo. Al cierre, la compañía de título paga el préstamo con el precio de venta y la herencia recibe lo que sobra. Díganos el saldo pronto para decirle con claridad si el número lo cubre.",
      },
      {
        question: "¿Quién recibe el dinero de la venta?",
        answer:
          "La compañía de título lo entrega como indiquen el documento de autoridad y la herencia, normalmente al representante personal o a los herederos. Nosotros no decidimos cómo se reparte una herencia.",
      },
      {
        question: "Vivimos fuera de Arizona. ¿Podemos vender?",
        answer:
          "Sí. Muchos herederos nunca vienen a Arizona para esto. Las compañías de título normalmente pueden enviar un notario móvil o remoto para firmar, y nos vemos en la casa con quien tenga la llave.",
      },
    ],
    related: [
      { href: "/es/vender/sucesion", label: "¿Ya está en sucesión? Vender como representante personal" },
      { href: "/es/vender/casa-vacia", label: "¿La casa está vacía?" },
      cashOffer,
      foreclosure,
    ],
  },
  {
    enSlug: "divorce",
    slug: "divorcio",
    label: "Divorcio",
    title: "Vender una casa durante un divorcio en Arizona",
    description:
      "Vender una casa en el condado de Maricopa durante o después de un divorcio: por qué normalmente firman los dos cónyuges, qué dice la orden de la corte y cómo una venta de contado da un solo número para repartir.",
    eyebrow: "Vender durante un divorcio",
    h1: "Una casa, dos personas y un número que los dos pueden ver.",
    heroLine:
      "En un divorcio, la casa suele ser lo más grande que queda por decidir. Una venta de contado da a los dos el mismo número por escrito, una fecha que ustedes eligen y nada de visitas mientras arreglan lo demás.",
    blurb: "Firman los dos, la orden de la corte importa y nadie quiere visitas.",
    intro: [
      "Arizona es un estado de bienes gananciales (propiedad comunitaria). Una casa comprada durante el matrimonio normalmente es de los dos cónyuges, sin importar a nombre de quién esté la hipoteca, y venderla normalmente requiere las dos firmas.",
      "Eso hace distinta una venta por divorcio. La pregunta no es solo cuánto vale la casa, sino si los dos están de acuerdo, si la corte ya dijo qué pasa con ella y cómo se reparte el dinero al cierre.",
      "No tomamos partido. Damos a los dos, o a los dos abogados, la misma oferta con el mismo cálculo. Si están de acuerdo, la compañía de título sigue el decreto o su acuerdo por escrito al pagar.",
    ],
    fact: {
      text: "Cuando se entrega una petición de divorcio en Arizona, una orden preliminar (A.R.S. § 25-315) generalmente impide que cualquiera de los cónyuges venda bienes comunes sin el consentimiento por escrito del otro o una orden de la corte.",
      note: "Pregunte a su abogado de familia qué dice su orden antes de firmar cualquier cosa.",
    },
    problems: [
      {
        title: "Ninguno de los dos puede pagarla solo",
        body: "Un solo ingreso tal vez no alcance para el pago, los impuestos y el seguro. Esperar una compra de la otra parte que no se puede financiar a menudo termina en pagos atrasados.",
      },
      {
        title: "Visitas mientras todavía viven ahí",
        body: "Listar significa limpiar, preparar la casa y extraños caminando por un hogar que ya está tenso. Una venta directa necesita una sola visita.",
      },
      {
        title: "Discutir el precio",
        body: "Una oferta de contado por escrito es un solo número que los dos abogados pueden revisar. Cualquiera puede compararla con un estimado de listado antes de decidir.",
      },
      {
        title: "Una fecha de mudanza que funcione",
        body: "Pueden elegir una fecha de cierre que encaje con el decreto, el año escolar o un contrato de renta en otro lugar.",
      },
    ],
    steps: [
      {
        title: "Cualquiera de los dos puede llamar",
        body: "Preguntaremos si el otro cónyuge sabe y está de acuerdo, y si hay abogado. Preguntar no obliga a nada.",
      },
      {
        title: "Los dos reciben la misma oferta",
        body: "Enviamos un número por escrito a los dos cónyuges o a los dos abogados, con lo que el pago del préstamo y los costos de cierre hacen al resultado.",
      },
      {
        title: "Título reparte como acordaron",
        body: "Firman los dos. La compañía de título paga el préstamo y los gravámenes, y divide lo que queda según el decreto o su acuerdo firmado.",
      },
    ],
    rules: [
      {
        title: "Normalmente firman los dos cónyuges",
        body: "Según A.R.S. § 25-214, vender bienes inmuebles comunes generalmente requiere que firmen ambos cónyuges. La compañía de título pedirá las dos firmas, o una orden de la corte que diga otra cosa.",
      },
      {
        title: "La orden de la corte manda",
        body: "Si un decreto o una orden temporal dice quién se queda con la casa o cómo se vende, la venta tiene que seguirla. Traiga la orden a la primera llamada.",
      },
      {
        title: "Impuestos sobre la venta",
        body: "Algunos vendedores pueden excluir parte de la ganancia de su vivienda principal según la ley federal. Cómo aplica en un divorcio depende de su caso. Consulte a un profesional de impuestos antes de cerrar.",
      },
    ],
    gather: [
      "El decreto de divorcio o cualquier orden temporal sobre la casa",
      "El último estado de cuenta de la hipoteca, y cualquier HELOC o segundo préstamo",
      "Los datos de contacto de los dos cónyuges, o de los dos abogados",
      "Nombre y contacto de la HOA, si hay una",
      "Una fecha de mudanza que funcione para los dos",
    ],
    faqs: [
      {
        question: "¿Puedo vender la casa si mi cónyuge no quiere firmar?",
        answer:
          "Normalmente no por su cuenta. Los bienes inmuebles comunes en Arizona generalmente requieren la firma de los dos, y una vez presentado el divorcio suele haber una orden contra vender sin consentimiento. Su abogado puede pedir una orden a la corte si su cónyuge no coopera.",
      },
      {
        question: "¿Podemos vender antes de que el divorcio sea final?",
        answer:
          "A menudo sí, si los dos están de acuerdo por escrito o la corte lo aprueba. Muchas parejas venden primero para repartir dinero en lugar de una casa.",
      },
      {
        question: "¿Quién recibe el dinero?",
        answer:
          "La compañía de título entrega el dinero como diga su decreto o su acuerdo por escrito. Nosotros no decidimos el reparto ni tomamos partido.",
      },
      {
        question: "¿Y si uno de los dos ya se mudó?",
        answer:
          "Es común. Podemos hacer la visita con quien todavía vive ahí, y el otro puede firmar por separado, a menudo con un notario móvil.",
      },
      {
        question: "¿Y si debemos más de lo que vale la casa?",
        answer:
          "Díganos el saldo. Le diremos con claridad si una venta de contado no lo cubre. En ese caso, su abogado puede ver una venta corta (short sale) u otra opción, y no vamos a fingir lo contrario.",
      },
    ],
    related: [cashOffer, takeOver, foreclosure],
  },
  {
    enSlug: "rental-property",
    slug: "casa-de-alquiler",
    label: "Casa rentada con inquilinos",
    title: "Vender una casa rentada con inquilinos en Phoenix",
    description:
      "¿Cansado de ser arrendador en el condado de Maricopa? Venda una casa rentada con el inquilino adentro, el contrato vigente y sin reparaciones entre inquilinos.",
    eyebrow: "Cansado de ser arrendador",
    h1: "Venda la casa rentada con el inquilino adentro.",
    heroLine:
      "No tiene que esperar a que termine el contrato, desalojar a nadie ni arreglar la casa entre inquilinos. Compramos casas rentadas tal como están, con el contrato incluido.",
    blurb: "Inquilino adentro, un contrato que no ha terminado o una casa que necesita trabajo.",
    intro: [
      "Muchas llamadas de arrendadores empiezan igual: la casa fue una buena idea en su momento, y ahora son rentas atrasadas, llamadas de reparación y la factura del administrador.",
      "Vender una casa rentada en el mercado abierto normalmente significa esperar a que el inquilino se vaya, pagar reparaciones y limpieza, y luego listar una casa vacía. Una venta directa se salta eso. Podemos comprar con el inquilino adentro y asumir el contrato.",
      "Si el inquilino está atrasado o la casa necesita trabajo, eso cambia el número. No impide la venta.",
    ],
    fact: {
      text: "En Arizona, un arrendador generalmente tiene que avisar al inquilino con dos días de anticipación antes de entrar por algo que no es emergencia (A.R.S. § 33-1343). Planeamos la única visita con ese aviso.",
      note: "El contrato puede decir más. Tráigalo a la llamada.",
    },
    problems: [
      {
        title: "Un inquilino que paga tarde, o no paga",
        body: "Puede vender con la situación como está. Queremos saber cuánto se debe y si se ha entregado algún aviso, para que el número lo refleje.",
      },
      {
        title: "Reparaciones entre cada inquilino",
        body: "Alfombra, pintura, aparatos y un aire acondicionado al final de su vida. Un precio de contado es por la casa como está, no después de prepararla.",
      },
      {
        title: "Vive lejos de la casa",
        body: "Los dueños fuera del estado pueden vender sin viajar. La compañía de título puede organizar la firma donde usted esté.",
      },
      {
        title: "Las visitas molestarían al inquilino",
        body: "Listar significa entradas repetidas y extraños caminando por la casa. Una venta directa normalmente necesita una visita, con el aviso debido.",
      },
    ],
    steps: [
      {
        title: "Envíe la dirección y los datos del contrato",
        body: "Renta, fecha de fin del contrato, depósito que tiene, si la renta está al corriente y cuánto se debe de la casa.",
      },
      {
        title: "Una visita, con aviso",
        body: "Programamos una sola visita, con el aviso que corresponde al inquilino. Luego recibe un número con el cálculo.",
      },
      {
        title: "Cierre y entregue el contrato",
        body: "La compañía de título paga el préstamo y los gravámenes. El contrato y el depósito pasan a nosotros al cierre, y le decimos al inquilino a quién pagar.",
      },
    ],
    rules: [
      {
        title: "El contrato sigue con la casa",
        body: "Una venta no cancela un contrato de renta residencial. El comprador generalmente toma el lugar del arrendador, y el inquilino conserva los derechos que le dan el contrato y la Ley de Arrendadores e Inquilinos Residenciales de Arizona.",
      },
      {
        title: "Los depósitos se transfieren",
        body: "El depósito que usted tiene pasa al nuevo dueño al cierre, así el dinero del inquilino queda en cuenta. Aparece en la hoja de cierre.",
      },
      {
        title: "Impuestos sobre una propiedad de inversión",
        body: "Vender una casa rentada puede generar ganancias de capital y recuperación de depreciación. Algunos dueños usan un intercambio 1031, con plazos federales estrictos (45 días para identificar y 180 para cerrar). Hable con un profesional de impuestos antes de firmar.",
      },
    ],
    gather: [
      "El contrato actual y cualquier aviso por escrito al inquilino",
      "Un registro de rentas pagadas y adeudadas",
      "El monto del depósito de seguridad",
      "El último estado de cuenta de la hipoteca y la factura de impuestos",
      "Contacto del administrador, si tiene uno",
    ],
    faqs: [
      {
        question: "¿Tengo que desalojar al inquilino antes de vender?",
        answer:
          "No. Compramos con inquilinos adentro. Si ya empezó un desalojo, díganos en qué va, porque afecta la fecha y el número.",
      },
      {
        question: "¿Van a subir la renta o sacar al inquilino?",
        answer:
          "Asumimos el contrato tal como está escrito, y el inquilino conserva los derechos que le da. Lo que pase al terminar el contrato es una conversación para después, y tiene que seguir la ley de Arizona.",
      },
      {
        question: "¿Qué pasa con el depósito de seguridad?",
        answer:
          "Se transfiere a nosotros al cierre y aparece en la hoja de cierre. Desde entonces, nosotros respondemos por él según el contrato.",
      },
      {
        question: "¿Puedo vender una casa rentada vacía y maltratada?",
        answer:
          "Sí. Una casa rentada vacía y con daños es una llamada común. La compramos tal como está, y el estado es parte del número.",
      },
      {
        question: "¿Compran dúplex o fourplex?",
        answer:
          "Envíelo. Dúplex, tríplex y fourplex en el condado de Maricopa valen una llamada. Edificios más grandes pueden quedar fuera de lo que compramos, y se lo diremos.",
      },
    ],
    related: [cashOffer, takeOver, foreclosure],
  },
  {
    enSlug: "as-is",
    slug: "tal-como-esta",
    label: "Casa que necesita reparaciones",
    title: "Vender una casa tal como está en Phoenix al contado",
    description:
      "Venda una casa en el condado de Maricopa que necesita reparaciones: techo, cimientos, plomería vieja, daños por fuego o agua, o una casa demasiado llena para mostrar. Sin reparaciones, sin limpieza, sin lista de inspección.",
    eyebrow: "Véndala tal como está",
    h1: "Venda la casa como está hoy.",
    heroLine:
      "Un techo que gotea, plomería de otra época, un incendio o una casa demasiado llena para mostrar. No tiene que arreglarla, limpiarla ni dar a un comprador una lista de reparaciones. El estado cambia el número, no si la vemos.",
    blurb: "Techo, cimientos, plomería vieja, daños por fuego o agua, o una casa llena.",
    intro: [
      "Un comprador normal suele necesitar un préstamo, y el prestamista suele pedir que la casa pase un avalúo y una inspección. Una casa con reparaciones grandes puede no pasar, o convertirse en una larga lista de peticiones después de la inspección.",
      "Nosotros pagamos de contado y compramos la casa como está. No hay petición de reparaciones ni un reporte de inspección que negociar después. La vemos una vez, incluimos las reparaciones en el precio y le mostramos el cálculo.",
      "Usted sigue decidiendo. Un precio de contado por una casa que necesita trabajo será menor que lo que podría pedir una casa ya arreglada. Algunos dueños aceptan el contado y otros la arreglan y la listan. Las dos opciones son válidas.",
    ],
    fact: {
      text: "Muchas casas del Valle construidas entre finales de los 70 y mediados de los 90 tienen tubería de polibutileno, que aseguradoras e inspectores suelen señalar. Es una de las reparaciones que incluimos en el precio, no una razón para decir que no.",
      note: "Si no sabe qué tubería tiene, podemos revisarla durante la visita.",
    },
    problems: [
      {
        title: "Techo, cimientos o aire acondicionado al final de su vida",
        body: "Las reparaciones caras que hacen que un prestamista o un comprador se retire. Las incluimos en el precio en vez de pedirle que las haga.",
      },
      {
        title: "Daños por fuego, agua o moho",
        body: "Daños tras un incendio, una tubería rota o una gotera del monzón. Si hay un reclamo de seguro abierto, díganos para que la compañía de título lo tome en cuenta.",
      },
      {
        title: "Demasiadas cosas para mostrarla",
        body: "Una casa con acumulación o años de pertenencias. Usted se lleva lo que quiere conservar. Lo que quede es trabajo nuestro después del cierre.",
      },
      {
        title: "Obras sin permiso o problemas con la ciudad",
        body: "Un patio cerrado, un garaje convertido o un aviso abierto de la ciudad. Díganos lo que sabe y lo tomamos en cuenta.",
      },
    ],
    steps: [
      {
        title: "Díganos qué está mal",
        body: "La dirección y lo que sabe del techo, la plomería, el aire acondicionado, los daños o los permisos. No limpie antes.",
      },
      {
        title: "Una visita y luego un número",
        body: "Nuestros especialistas recorren la casa una vez y le dan un precio con las reparaciones que consideramos. No sigue ninguna lista de inspección.",
      },
      {
        title: "Cierre en su fecha",
        body: "Una compañía de título del condado de Maricopa maneja el cierre y paga el préstamo y los gravámenes. Deje lo que no quiera.",
      },
    ],
    rules: [
      {
        title: "Tal como está también significa honesto",
        body: "En Arizona se espera que el vendedor diga lo que sabe de la casa. Díganos los problemas que conoce. No impide la venta y lo protege a usted.",
      },
      {
        title: "Violaciones abiertas de la ciudad o la HOA",
        body: "Un aviso de la ciudad o una multa de la HOA puede aparecer en el título como gravamen o cobro. La compañía de título resuelve qué se paga al cierre.",
      },
      {
        title: "Reclamos de seguro",
        body: "Si tiene un reclamo abierto o recibió dinero del seguro por daños, dígalo. Quién se queda con el reclamo o el pago se decide en el contrato, no después.",
      },
    ],
    gather: [
      "Lo que sabe del techo, la plomería, la electricidad, el aire acondicionado y los cimientos",
      "Número de reclamo de seguro por fuego o agua, si hay uno",
      "Avisos de violación de la ciudad, el condado o la HOA",
      "El último estado de cuenta de la hipoteca",
      "Permisos o recibos de trabajos hechos, si los tiene",
    ],
    faqs: [
      {
        question: "¿Tengo que limpiar la casa antes de que la vean?",
        answer:
          "No. Preferimos verla como está. Limpiar antes de la visita casi no cambia el número y le cuesta tiempo y dinero.",
      },
      {
        question: "¿Van a pedir reparaciones después de la inspección?",
        answer:
          "No. Vemos la casa antes de hacer la oferta y las reparaciones ya están en el precio. No regresamos con una lista después de que usted acepta.",
      },
      {
        question: "¿Por qué un precio de contado es menor que listar?",
        answer:
          "Porque nosotros pagamos las reparaciones, los costos de mantenerla y el riesgo, y usted se ahorra la comisión, las visitas y el ir y venir de la inspección. Le mostramos ese cálculo para que compare.",
      },
      {
        question: "¿Compran una casa con daños por fuego?",
        answer:
          "Sí. Díganos si hay un reclamo de seguro abierto y si la casa está tapiada o asegurada. Las dos cosas afectan la fecha y el número.",
      },
      {
        question: "¿Y si la casa tiene ampliaciones sin permiso?",
        answer:
          "Díganos qué se construyó y cuándo. Lo tomamos en cuenta en el precio. Es común en el Valle y, por sí solo, no impide una venta de contado.",
      },
    ],
    related: [cashOffer, { href: "/es/vender/casa-heredada", label: "¿Heredó una casa que necesita trabajo?" }, foreclosure],
  },
  {
    enSlug: "relocation",
    slug: "mudanza",
    label: "Mudanza o reubicación",
    title: "Vender su casa rápido si se muda de Phoenix",
    description:
      "¿Se muda por trabajo, el ejército o la familia? Venda una casa en el condado de Maricopa en la fecha que su mudanza necesita, sin pagar dos viviendas ni listar a distancia.",
    eyebrow: "Se muda fuera del Valle",
    h1: "Venda en la fecha que su mudanza necesita.",
    heroLine:
      "Un trabajo nuevo, órdenes militares o la familia en otro estado. Usted elige la fecha de cierre, firma desde donde esté y no paga dos viviendas mientras una casa listada espera.",
    blurb: "Trabajo nuevo, órdenes militares o familia lejos, en la fecha que usted elija.",
    intro: [
      "Una mudanza le pone fecha a todo. El trabajo empieza, las órdenes dicen preséntese, o la renta en la nueva ciudad comienza, y la casa de Phoenix sigue aquí.",
      "Listar a distancia significa manejar visitas, reparaciones y ofertas por teléfono cuando ya se fue. Una venta directa le da un número y una fecha de cierre que usted elige, para planear la mudanza alrededor de ella.",
      "Si la casa se vendería por más en el mercado abierto y tiene tiempo, listar puede ser mejor opción. Se lo diremos si el cálculo apunta ahí.",
    ],
    fact: {
      text: "Las compañías de título en Arizona normalmente pueden organizar un notario móvil o remoto, así puede firmar los papeles del cierre desde su nueva ciudad sin volar de regreso.",
      note: "Pregunte pronto a la compañía de título qué opción de firma ofrece para su caso.",
    },
    problems: [
      {
        title: "Dos pagos de vivienda al mismo tiempo",
        body: "Renta o una hipoteca nueva donde va, más el pago de Phoenix, impuestos, seguro y servicios hasta que la casa se venda.",
      },
      {
        title: "Una fecha de inicio que no se mueve",
        body: "Las fechas de trabajo y de presentación son fijas. Una fecha de cierre que usted elige le deja planear hacia atrás.",
      },
      {
        title: "Vender desde otro lugar",
        body: "Visitas, reparaciones e inspecciones son difíciles de manejar desde otro estado. Necesitamos una visita y su firma.",
      },
      {
        title: "Sin tiempo para arreglarla",
        body: "La compramos como está. Deje la pintura, el jardín y la alfombra gastada. Llévese lo que quiera y deje lo demás.",
      },
    ],
    steps: [
      {
        title: "Díganos su fecha de mudanza",
        body: "La dirección, cuánto debe y la fecha en que necesita irse o necesita el dinero.",
      },
      {
        title: "Una visita, antes o después de irse",
        body: "Podemos ver la casa mientras usted sigue ahí, o vernos con alguien que tenga la llave después de que se vaya.",
      },
      {
        title: "Firme desde donde esté",
        body: "La compañía de título organiza la firma en su nueva ciudad y paga el préstamo con la venta. El resto se le envía a usted.",
      },
    ],
    rules: [
      {
        title: "Su préstamo se paga al cierre",
        body: "La compañía de título pide el saldo a su prestamista y lo paga con la venta. No tiene que coordinarlo a distancia.",
      },
      {
        title: "Servicios y HOA",
        body: "Los servicios siguen hasta el cierre. Las cuotas de la HOA se prorratean, y la compañía de título pide los papeles de transferencia de la HOA.",
      },
      {
        title: "Mudanzas militares",
        body: "Si se muda con órdenes, por ejemplo desde la Base Aérea Luke, díganos su fecha de presentación. Hable con la oficina legal de su base sobre beneficios que apliquen a su préstamo o contrato.",
      },
    ],
    gather: [
      "Su fecha de mudanza y la fecha en que necesita el dinero",
      "El último estado de cuenta de la hipoteca",
      "Nombre y contacto de la HOA, si hay una",
      "Quién tendrá una llave después de que se vaya",
      "Su nueva dirección para los papeles del cierre",
    ],
    faqs: [
      {
        question: "¿Puedo cerrar después de mudarme?",
        answer:
          "Sí. La compañía de título normalmente puede organizar un notario móvil o remoto donde usted viva. Solo alguien tiene que abrirnos para la visita.",
      },
      {
        question: "¿Qué tan rápido podemos cerrar?",
        answer:
          "Un título limpio a menudo cierra en un par de semanas. No prometemos un número exacto de días antes de saber del préstamo, los gravámenes y la HOA.",
      },
      {
        question: "¿Puedo elegir una fecha de cierre más tarde?",
        answer:
          "Sí. Si su mudanza es en unos meses, podemos poner el cierre cuando lo necesite. Pregúntelo en la primera llamada.",
      },
      {
        question: "¿Debería listarla mejor?",
        answer:
          "Si tiene tiempo y la casa se ve bien, listar puede dar más. Si el problema es el tiempo, la distancia o las reparaciones, una venta de contado es más simple. Le mostramos el cálculo en los dos casos.",
      },
      {
        question: "¿Qué pasa con lo que deje en la casa?",
        answer:
          "Llévese lo que quiera. Lo que quede después del cierre es asunto nuestro, así no tiene que organizar una limpieza desde otro estado.",
      },
    ],
    related: [cashOffer, takeOver, foreclosure],
  },
  {
    enSlug: "behind-on-property-taxes",
    slug: "impuestos-atrasados",
    updatedAt: "2026-11-27",
    label: "Impuestos a la propiedad atrasados",
    title: "¿Debe impuestos a la propiedad en Maricopa? Venda al contado",
    description:
      "¿Debe impuestos a la propiedad en el condado de Maricopa? Cómo funcionan los impuestos morosos, la subasta de gravámenes y la ejecución de un tenedor del gravamen en Arizona, y cómo una venta de contado los paga al cierre.",
    eyebrow: "Impuestos a la propiedad atrasados en Arizona",
    h1: "¿Debe impuestos a la propiedad? La venta puede pagarlos.",
    heroLine:
      "Los impuestos morosos siguen sumando intereses, y una vez que se vende el gravamen empieza a correr el plazo para que el tenedor pida la ejecución. Una venta de contado paga lo que se debe en la compañía de títulos antes de llegar a eso.",
    blurb: "Impuestos morosos, un gravamen vendido en subasta o una carta de un tenedor del gravamen.",
    intro: [
      "La mayoría de los dueños que se atrasan con los impuestos en el Valle no tienen una cuenta de depósito (escrow) con su préstamo. La casa está pagada, fue heredada o el préstamo nunca cobró los impuestos, así que la factura llega directo al dueño, y un año malo se convierte en dos.",
      "En el condado de Maricopa, los impuestos que siguen sin pagarse pueden ofrecerse en la subasta anual de gravámenes del Tesorero. Un inversionista paga los impuestos y recibe un certificado de compra que gana intereses contra su casa. Si los impuestos siguen sin pagarse tres años después de esa subasta, el tenedor puede pedir a la Corte Superior la ejecución y quedarse con la casa.",
      "Si quedarse con la casa no es realista, vender suele ser la salida más limpia. La compramos tal como está, y la compañía de títulos paga los impuestos atrasados, los intereses y cualquier certificado de gravamen con el precio de venta. Lo que queda es para usted.",
    ],
    fact: {
      text: "Los impuestos a la propiedad morosos en Arizona generan intereses de hasta 16% al año (A.R.S. § 42-18053). Tres años después de vender el gravamen, el tenedor puede presentar la ejecución (A.R.S. § 42-18201).",
      note: "Puede buscar la parcela en el sitio del Tesorero del condado de Maricopa para ver qué está moroso y si ya se vendió un gravamen.",
    },
    problems: [
      {
        title: "Los intereses siguen creciendo",
        body: "Cada año sin pagar suma intereses y cargos encima del impuesto. El total puede crecer más rápido de lo que un dueño con ingreso fijo puede ponerse al día.",
      },
      {
        title: "Una carta del tenedor del gravamen",
        body: "Antes de presentar la ejecución, el tenedor tiene que avisar al dueño. Si ya le llegó esa carta, el tiempo para redimir es corto y vale la pena actuar ya.",
      },
      {
        title: "Una casa pagada y sin dinero disponible",
        body: "Muchos dueños atrasados con los impuestos tienen mucho valor en la casa y muy poco ingreso al mes. La casa vale mucho, pero el dinero está en las paredes.",
      },
      {
        title: "Reparaciones además de los impuestos",
        body: "Una casa atrasada con los impuestos muchas veces también necesita techo, aire acondicionado o plomería. Un precio de contado lo toma en cuenta, así no paga reparaciones antes de vender.",
      },
    ],
    steps: [
      {
        title: "Díganos qué se debe",
        body: "La dirección, qué años de impuestos no se han pagado, cualquier carta de un tenedor del gravamen y si todavía hay una hipoteca en la casa.",
      },
      {
        title: "Reciba un número por la casa como está",
        body: "Nuestros especialistas ven la casa y le muestran el precio, los impuestos e intereses estimados por pagar y lo que le queda a usted.",
      },
      {
        title: "Cierre antes del plazo",
        body: "Una compañía de títulos del condado de Maricopa pide el saldo al Tesorero, paga los impuestos y redime cualquier gravamen con la venta, y luego le paga a usted el resto.",
      },
    ],
    rules: [
      {
        title: "Cuándo se vuelven morosos los impuestos",
        body: "Los impuestos a la propiedad en Arizona se cobran en dos mitades. La primera mitad se vuelve morosa después del 1 de noviembre y la segunda después del 1 de mayo. Se cobran intereses sobre lo moroso.",
      },
      {
        title: "Redimir un gravamen fiscal",
        body: "Hasta que una corte dicte sentencia, el dueño por lo general puede redimir pagando al Tesorero los impuestos, intereses y cargos. Una venta que cierra a tiempo hace exactamente eso con el precio.",
      },
      {
        title: "La ejecución del tenedor del gravamen",
        body: "Tres años después de la subasta, el tenedor del certificado puede demandar en la Corte Superior para terminar el derecho a redimir. Si la corte lo concede, el Tesorero emite una escritura al tenedor y el dueño pierde la casa.",
      },
    ],
    gather: [
      "El número de parcela o la última factura de impuestos",
      "Qué años de impuestos no se han pagado, si lo sabe",
      "Cualquier carta de un tenedor del gravamen o de un abogado",
      "El último estado de cuenta de la hipoteca, si hay préstamo",
      "Nombre y contacto de la HOA, si hay una",
      "Los nombres de todos los que aparecen en la escritura",
    ],
    faqs: [
      {
        question: "¿Puedo vender una casa con impuestos a la propiedad morosos?",
        answer:
          "Sí. Los impuestos sin pagar son un gravamen sobre la casa, y la compañía de títulos los paga con el precio de venta al cierre, igual que paga una hipoteca. No tiene que pagarlos antes.",
      },
      {
        question: "Ya vendieron el gravamen de mis impuestos. ¿Es demasiado tarde?",
        answer:
          "Por lo general no. Un gravamen vendido normalmente se puede redimir hasta que una corte dicte la sentencia de ejecución, y el tenedor no puede presentar la ejecución hasta tres años después de la subasta. Llámenos lo antes posible, sobre todo si ya recibió un aviso del tenedor.",
      },
      {
        question: "¿Cuánto se llevarán los impuestos de mi venta?",
        answer:
          "La compañía de títulos pide el saldo exacto al Tesorero del condado de Maricopa, con intereses y cargos. Le damos un estimado desde el inicio para que vea lo que queda después de los impuestos, cualquier hipoteca y los costos de cierre.",
      },
      {
        question: "¿Hay forma de quedarme con la casa?",
        answer:
          "A veces. Puede pagar directamente al Tesorero, y algunas personas mayores califican para congelar el valor de la propiedad con el Asesor del condado de Maricopa. Si quedarse con la casa le funciona, se lo diremos. Si no, le mostramos lo que le deja una venta.",
      },
      {
        question: "También tengo hipoteca. ¿Eso cambia algo?",
        answer:
          "Una hipoteca normalmente exige que los impuestos estén pagados, así que el prestamista puede pagarlos y sumarlos a su préstamo, o tratarlo como incumplimiento. Al cierre, la compañía de títulos paga al prestamista y los impuestos con la venta. Díganos los dos saldos desde el principio.",
      },
      {
        question: "La casa fue heredada y no se pagaron los impuestos. ¿Podemos vender?",
        answer:
          "Sí, una vez que alguien tenga la autoridad para firmar por el patrimonio. Nuestra página de casa heredada explica cómo una escritura de beneficiario, una declaración jurada de patrimonio pequeño o una sucesión deciden quién es.",
      },
    ],
    related: [
      foreclosure,
      cashOffer,
      { href: "/es/vender/casa-heredada", label: "¿Heredó una casa con impuestos sin pagar?" },
      { href: "/es/vender/cuotas-hoa-atrasadas", label: "¿También debe cuotas de la HOA?" },
    ],
  },
  {
    enSlug: "house-with-solar-panels",
    slug: "casa-con-paneles-solares",
    updatedAt: "2026-11-28",
    label: "Casa con paneles solares",
    title: "Vender una casa con paneles solares rentados en Phoenix",
    description:
      "¿Vende una casa en el área de Phoenix con paneles solares rentados, con PPA o financiados? Cómo afectan la venta la transferencia del contrato, la liquidación o un registro UCC, y cómo un comprador de contado cierra sin aprobación de un banco.",
    eyebrow: "Vender una casa con paneles solares en Arizona",
    h1: "Venda una casa con paneles solares, aunque el contrato sea el problema.",
    heroLine:
      "Un contrato o préstamo solar puede frenar una venta normal: el comprador tiene que calificar con la compañía solar, el banco no cuenta los paneles y aparece un registro en el título. Primero leemos su contrato solar y le damos un precio que ya lo incluye.",
    blurb: "Un contrato de renta solar, un PPA o un préstamo solar que el comprador o el banco no aceptan.",
    intro: [
      "En el Valle hay paneles solares en muchos techos, y muchos no son del dueño de la casa. Eso importa el día que vende. Un sistema que usted pagó agrega valor. Un sistema rentado o un acuerdo de compra de energía (PPA) es de la compañía solar, y normalmente el comprador tiene que ser aprobado para tomarlo. Un préstamo solar se tiene que pagar o resolver al cierre.",
      "Las ventas tradicionales se caen por esto más de lo que la gente espera. El banco del comprador puede no contar los paneles rentados en el avalúo, el comprador puede no querer un pago de 20 años, o la compañía solar puede tardar semanas en aprobar la transferencia.",
      "Una venta de contado saca al banco del comprador de la ecuación. Leemos su contrato solar, averiguamos qué necesita la compañía para transferirlo o liquidarlo y le damos un número que ya lo toma en cuenta, para que sepa con cuánto se queda antes de firmar.",
    ],
    fact: {
      text: "Un sistema solar financiado o rentado muchas veces está respaldado por un registro UCC de accesorios fijos (fixture filing) en el Registrador del condado de Maricopa. Aparece en la búsqueda de título, y la compañía de títulos pedirá que se pague, se libere o se resuelva antes del cierre.",
      note: "Su contrato solar dice si es una compra, un préstamo, una renta o un PPA. Esa palabra decide casi todo lo que sigue, así que téngalo a la mano.",
    },
    problems: [
      {
        title: "El comprador tiene que calificar con la compañía solar",
        body: "La mayoría de las rentas y los PPA solo se transfieren si la compañía solar aprueba al nuevo dueño, muchas veces con revisión de crédito. Si el comprador no califica o no quiere el pago, la venta se detiene.",
      },
      {
        title: "El banco no cuenta los paneles rentados",
        body: "Los paneles que son de la compañía solar normalmente no cuentan como parte de la casa en el avalúo. El banco del comprador también puede pedir que se resuelva el registro solar antes de dar el préstamo.",
      },
      {
        title: "Liquidar cuesta más de lo esperado",
        body: "Terminar una renta o un PPA antes de tiempo puede significar pagar lo que falta o un precio fijo de liquidación. El saldo de un préstamo solar puede ser mayor de lo que el dueño recuerda.",
      },
      {
        title: "Arreglar el techo con los paneles encima",
        body: "Si el techo necesita reparación, hay que quitar los paneles y volver a ponerlos, muchas veces con la compañía solar. Un precio de contado puede incluir el techo y los paneles como están.",
      },
    ],
    steps: [
      {
        title: "Mande la dirección y el contrato solar",
        body: "Díganos la compañía solar y si es renta, PPA o préstamo. El pago mensual y los años que faltan nos ayudan a hacer el cálculo.",
      },
      {
        title: "Reciba un número con lo solar incluido",
        body: "Averiguamos los requisitos de transferencia o la liquidación y le damos un solo precio que ya incluye los paneles, el techo y el resto de la casa.",
      },
      {
        title: "Cierre en su fecha",
        body: "Una compañía de títulos del condado de Maricopa paga la hipoteca y cualquier préstamo o registro solar con la venta, y nosotros trabajamos con la compañía solar en la transferencia.",
      },
    ],
    rules: [
      {
        title: "De quién son los paneles",
        body: "Si pagó de contado o con préstamo, el sistema es suyo y se vende con la casa. Con una renta o un PPA, es de la compañía solar, y su contrato decide si se transfiere y cómo.",
      },
      {
        title: "El registro solar en el título",
        body: "Un registro UCC le da a la compañía solar o al prestamista un interés registrado en el equipo. La compañía de títulos lo encontrará y pedirá una liquidación, una liberación o la aprobación de la transferencia.",
      },
      {
        title: "La cuenta de la luz también cambia",
        body: "La interconexión y el crédito por la energía que exporta con APS o SRP están a nombre del titular de la cuenta. Después del cierre, el nuevo dueño tiene que darse de alta con la compañía de luz y la compañía solar.",
      },
    ],
    gather: [
      "Su contrato solar (renta, PPA o préstamo)",
      "El nombre de la compañía solar y su número de cuenta",
      "El pago solar mensual y los años que faltan",
      "Un estado de liquidación reciente del préstamo o la renta, si lo tiene",
      "El último estado de cuenta de la hipoteca",
      "Cualquier historial de reparaciones del techo o los paneles",
    ],
    faqs: [
      {
        question: "¿Puedo vender mi casa si los paneles solares son rentados?",
        answer:
          "Sí. Un sistema rentado normalmente se transfiere al nuevo dueño con la aprobación de la compañía solar, se liquida o, en algunos casos, se retira. Leemos su contrato y le decimos cuál aplica y cuánto cuesta antes de que decida.",
      },
      {
        question: "¿Los paneles solares aumentan el valor de una casa en Arizona?",
        answer:
          "Los paneles que son suyos pueden agregar valor porque bajan la factura de luz. Los paneles rentados o con PPA normalmente no agregan valor en el avalúo, porque son de la compañía solar, y el pago puede hacer que algunos compradores se retiren.",
      },
      {
        question: "¿Qué pasa con mi préstamo solar cuando vendo?",
        answer:
          "Un préstamo solar normalmente se paga al cierre con el precio de venta, igual que la hipoteca. La compañía de títulos pide el saldo al prestamista solar y libera el registro una vez pagado.",
      },
      {
        question: "¿Ustedes pueden tomar mi contrato de renta solar?",
        answer:
          "En muchos casos podemos solicitar tomar la renta o el PPA, si la compañía solar nos aprueba. Cuando no es posible o no conviene, incluimos la liquidación en el precio y le mostramos el cálculo.",
      },
      {
        question: "¿Qué es un registro UCC en mis paneles solares?",
        answer:
          "Es un registro público que le da a la compañía solar o al prestamista un interés en el equipo. No es una hipoteca sobre su casa, pero la compañía de títulos lo trata como algo que se debe resolver antes del cierre.",
      },
      {
        question: "El techo necesita reparación y los paneles están encima. ¿Lo arreglo primero?",
        answer:
          "No. Compramos la casa tal como está, con el techo y los paneles. Díganos lo que sepa del techo y tomamos en cuenta la reparación y el retiro de los paneles en el número.",
      },
    ],
    related: [{ href: "/es/vender/tal-como-esta", label: "Vender una casa que necesita reparaciones" }, cashOffer, takeOver],
  },
  {
    enSlug: "behind-on-hoa-dues",
    slug: "cuotas-hoa-atrasadas",
    updatedAt: "2026-11-28",
    label: "Cuotas de la HOA atrasadas",
    title: "¿Debe cuotas de la HOA en Arizona? Venda antes de la ejecución",
    description:
      "¿Atrasado con las cuotas de la HOA en el condado de Maricopa? Cuándo una HOA de Arizona puede ejecutar su gravamen (A.R.S. § 33-1807), qué puede y qué no puede sumar, y cómo una venta de contado le paga a la HOA al cierre.",
    eyebrow: "Cuotas de la HOA atrasadas en Arizona",
    h1: "¿Debe cuotas de la HOA? Venda antes de que la HOA ejecute.",
    heroLine:
      "Recargos, cartas de cobranza y honorarios de abogado pueden convertir unas cuotas atrasadas en un gravamen que se ejecuta en la corte. Una venta de contado le paga a la HOA con el precio y cierra la cuenta.",
    blurb: "Cuotas sin pagar, un abogado de cobranza o un gravamen de la HOA sobre la casa.",
    intro: [
      "Es fácil atrasarse con las cuotas de la HOA. Van aparte de la hipoteca, muchas veces se pagan a mano, y un cambio de trabajo, una cuenta médica o una cuota especial las manda al fondo de la pila.",
      "En Arizona, las cuotas sin pagar se convierten en un gravamen sobre la casa. Cuando la HOA pasa la cuenta a un abogado de cobranza, se suman honorarios a las cuotas y el saldo crece rápido. Si el dueño lleva un año atrasado o debe $1,200 o más, la HOA puede pedir la ejecución de ese gravamen en la Corte Superior.",
      "Si ponerse al día no es realista, vender suele ser la forma más limpia de detenerlo. Compramos la casa tal como está, y la compañía de títulos paga el saldo de la HOA, la hipoteca y cualquier otro gravamen con la venta. Lo que queda es para usted.",
    ],
    fact: {
      text: "Una HOA de Arizona solo puede ejecutar su gravamen cuando el dueño lleva un año atrasado o debe $1,200 o más, lo que ocurra primero (A.R.S. § 33-1807 para comunidades planificadas, § 33-1256 para condominios).",
      note: "El monto incluye cuotas, recargos y costos de cobranza. Las multas por violar reglas, por lo general, no pueden ser la base de una ejecución de la HOA.",
    },
    problems: [
      {
        title: "Honorarios de cobranza más altos que las cuotas",
        body: "Cuando entra un abogado, los honorarios pueden ser mayores que las cuotas atrasadas. Cada mes que pasa normalmente suma más.",
      },
      {
        title: "Un gravamen registrado contra la casa",
        body: "El gravamen de la HOA queda en el título. No puede refinanciar ni vender de forma normal hasta pagarlo, y puede terminar en una ejecución en la corte.",
      },
      {
        title: "También atrasado con la hipoteca",
        body: "Cuando el dinero no alcanza, la HOA y la hipoteca muchas veces se atrasan juntas. Una ejecución de la HOA no borra la hipoteca, así que hay que resolver las dos.",
      },
      {
        title: "Avisos de violación además del saldo",
        body: "Violaciones por el jardín, la pintura o reparaciones pueden sumar multas y presión. Compramos la casa con las violaciones abiertas, así no tiene que arreglarlas primero.",
      },
    ],
    steps: [
      {
        title: "Díganos lo que la HOA dice que debe",
        body: "La dirección, el nombre de la HOA, el último estado de cuenta o carta del abogado y si también está atrasado con la hipoteca.",
      },
      {
        title: "Reciba un número por la casa como está",
        body: "Nuestros especialistas ven la casa y le muestran el precio, el saldo estimado de la HOA, el saldo de la hipoteca y lo que le queda a usted.",
      },
      {
        title: "Cierre y pague a la HOA",
        body: "Una compañía de títulos del condado de Maricopa pide a la HOA el saldo y la declaración de reventa, paga a la HOA y la hipoteca con la venta y le paga a usted el resto.",
      },
    ],
    rules: [
      {
        title: "Cuándo puede ejecutar una HOA",
        body: "Solo después de un año de atraso o $1,200 adeudados, lo que ocurra primero. La HOA tiene que ir a la Corte Superior, así que hay una demanda y tiempo para responder antes de cualquier venta.",
      },
      {
        title: "Los recargos tienen límite",
        body: "Arizona limita el recargo de una HOA a $15 o 10% de la cuota sin pagar, lo que sea mayor (A.R.S. § 33-1803). Pida un estado de cuenta detallado y revíselo.",
      },
      {
        title: "El saldo de la HOA al cierre",
        body: "Cuando vende, la HOA tiene que dar a la compañía de títulos un saldo y una declaración de reventa (A.R.S. § 33-1806), y la ley limita lo que puede cobrar por eso. El saldo se paga con el precio de venta.",
      },
    ],
    gather: [
      "El nombre de la HOA y de la compañía administradora",
      "El último estado de cuenta o carta de cobranza de la HOA",
      "Cualquier carta o demanda del abogado de la HOA",
      "El último estado de cuenta de la hipoteca",
      "Cualquier aviso de violación de la HOA",
      "Los nombres de todos los que aparecen en la escritura",
    ],
    faqs: [
      {
        question: "¿Una HOA puede quitarme la casa en Arizona?",
        answer:
          "Sí, pero solo después de un año de atraso o de deber $1,200 o más, lo que ocurra primero, y solo con un caso en la corte. Las multas por violar reglas, por lo general, no pueden ser la base de la ejecución.",
      },
      {
        question: "¿Puedo vender mi casa si le debo a la HOA?",
        answer:
          "Sí. La compañía de títulos pide el saldo a la HOA y lo paga con el precio de venta al cierre, junto con la hipoteca. No tiene que pagarle a la HOA primero.",
      },
      {
        question: "El abogado de la HOA me mandó una carta. ¿Cuánto tiempo tengo?",
        answer:
          "Depende de cuánto debe y de si ya se presentó una demanda. Busque las fechas en la carta y llámenos a nosotros o a un abogado pronto. Una venta puede cerrar a tiempo si los papeles están en orden, pero más tiempo le da más opciones.",
      },
      {
        question: "¿Puedo negociar el saldo con la HOA?",
        answer:
          "A veces. Muchas HOA aceptan un plan de pagos, y algunas reducen honorarios o recargos para cobrar. Pida un estado de cuenta detallado por escrito. Si el plan es vender, la compañía de títulos paga el monto acordado al cierre.",
      },
      {
        question: "¿Una ejecución de la HOA borra mi hipoteca?",
        answer:
          "No. Una primera hipoteca registrada antes de la deuda con la HOA, por lo general, sigue sobre la casa, y usted puede seguir debiéndole al banco. Por eso una venta que paga las dos suele ser mejor que dejar que la HOA ejecute.",
      },
      {
        question: "La casa tiene violaciones abiertas con la HOA. ¿Igual la compran?",
        answer:
          "Sí. Díganos qué le citó la HOA. Tomamos en cuenta las reparaciones en el precio y las hacemos después del cierre, así no tiene que arreglar el jardín, la pintura o el techo primero.",
      },
    ],
    related: [
      foreclosure,
      { href: "/es/vender/impuestos-atrasados", label: "¿También debe impuestos a la propiedad?" },
      cashOffer,
    ],
  },
  {
    enSlug: "mobile-home",
    slug: "casa-movil",
    updatedAt: "2026-12-07",
    label: "Casa móvil o prefabricada",
    title: "Vender una casa móvil en Phoenix al contado",
    description:
      "Venda una casa móvil o prefabricada en el condado de Maricopa al contado, en un parque o en su propio terreno. Cómo funcionan el título de la MVD, la aprobación del parque y los impuestos.",
    eyebrow: "Casas móviles y prefabricadas en Arizona",
    h1: "Venda su casa móvil al contado, en un parque o en su propio terreno.",
    heroLine:
      "Los bancos y la mayoría de los prestamistas evitan las casas móviles, sobre todo las más viejas. Nosotros las compramos tal como están, le ayudamos con el papeleo del título y pagamos de contado.",
    blurb: "Una casa móvil en un parque, o una prefabricada en su propio lote.",
    intro: [
      "Vender una casa móvil en Arizona no es igual que vender una casa. La primera pregunta no es el precio, sino qué tipo de propiedad es la casa en los papeles.",
      "Si la casa está en un parque o en un terreno que no es suyo, normalmente tiene un título de la División de Vehículos Motorizados (MVD) de ADOT, parecido al de un carro, y paga impuestos como propiedad personal. Si está en su propio terreno y se registró una declaración de fijación (affidavit of affixture), es bien raíz y se vende con el terreno mediante una escritura. Algunas casas quedan a medias porque el papeleo nunca se terminó. Revisamos cuál es su caso antes de hablar de números.",
      "Después de eso, el estado de la casa importa menos de lo que cree. Pisos blandos, techo viejo, un enfriador que ya no sirve o una casa hecha antes del código HUD de 1976: la compramos tal como está, y no tiene que arreglarla ni vaciarla. Patrick y Jaime compran casas móviles en todo el Valle, incluidos los parques de Mesa, Phoenix, Glendale y El Mirage, y en terrenos en las orillas del condado.",
    ],
    fact: {
      text: "Una casa móvil fijada de forma permanente a un terreno del mismo dueño se vuelve bien raíz cuando se registra una declaración de fijación con el registrador del condado (A.R.S. § 42-15203). Mientras tanto, su título sigue en la MVD de ADOT.",
      note: "¿No sabe cuál es su caso? El Asesor del condado de Maricopa muestra si la casa está como propiedad personal o como parte de un lote. Podemos buscarlo con usted.",
    },
    problems: [
      {
        title: "Los bancos no la financian",
        body: "Muchos compradores necesitan un préstamo, y muchos prestamistas no prestan para una casa móvil vieja o en un parque. Eso deja solo a compradores de contado, y son menos.",
      },
      {
        title: "El parque tiene que aprobar al comprador",
        body: "En un parque, el dueño puede reservarse el derecho de aprobar como inquilino a quien compre su casa. Eso puede atrasar o cancelar una venta privada. Nosotros hacemos la solicitud con el parque.",
      },
      {
        title: "Un título perdido o a otro nombre",
        body: "El título se perdió, sigue a nombre de un papá o de una expareja, o nunca se liberó un gravamen de un préstamo viejo. Revisamos el papeleo de la MVD con usted en lugar de retirarnos.",
      },
      {
        title: "Impuestos, renta del lote o reparaciones",
        body: "Los impuestos de propiedad personal sin pagar quedan en el registro de la casa, y el parque puede cobrar renta atrasada. Las dos cosas se pueden pagar con la venta para que no lo sigan.",
      },
    ],
    steps: [
      {
        title: "Cuéntenos de la casa",
        body: "La dirección o el parque y el número de espacio, el año y tamaño si los sabe, a nombre de quién está el título y si el terreno es suyo o rentado.",
      },
      {
        title: "Reciba un número de contado",
        body: "Nuestros especialistas revisan la casa y los papeles, y le dan un precio con las cuentas, incluidos los impuestos, la renta del lote o los gravámenes que haya que pagar.",
      },
      {
        title: "Firme el título y reciba su dinero",
        body: "Si la casa tiene título de la MVD, hacemos el traspaso con usted. Si es parte del terreno, una compañía de títulos del condado de Maricopa la cierra como una casa. Usted elige la fecha.",
      },
    ],
    rules: [
      {
        title: "Casa con título o bien raíz",
        body: "Una casa que no está fijada tiene título de la MVD de ADOT, y el nuevo dueño debe pasarla a su nombre dentro de los 15 días de la compra. Una casa fijada se vende con el terreno por escritura, con una compañía de títulos.",
      },
      {
        title: "Aprobación del comprador en el parque",
        body: "Según A.R.S. § 33-1452, el parque no puede impedirle vender su casa al precio que usted elija. Puede reservarse el derecho de aprobar al comprador como inquilino, pero no puede negarlo sin una razón válida.",
      },
      {
        title: "Impuestos de la casa",
        body: "Los impuestos atrasados de una casa móvil se anotan en su registro de vehículo (A.R.S. § 42-19155), y para mover una casa móvil se necesita el permiso 504 del Asesor del condado. Pagarlos con la venta resuelve las dos cosas.",
      },
    ],
    gather: [
      "El título, o una copia, y a nombre de quién está",
      "El año, la marca, el tamaño y el número de serie (VIN), si los tiene",
      "Nombre del parque, número de espacio y el contrato de renta, si está en un parque",
      "El último estado de cuenta de impuestos de la casa",
      "Cualquier préstamo o gravamen sobre la casa",
      "Fotos de adentro y de afuera, si es fácil",
    ],
    faqs: [
      {
        question: "¿Compran casas móviles que están en un parque?",
        answer:
          "Sí. Compramos casas en parques y en terrenos privados. En un parque también hacemos la solicitud como nuevos dueños, porque el parque puede pedir aprobar al comprador.",
      },
      {
        question: "¿Compran casas móviles hechas antes de 1976?",
        answer:
          "Sí. Las casas hechas antes de que entrara el código HUD en junio de 1976 son difíciles de financiar, y por eso los dueños buscan un comprador de contado. La edad se refleja en el precio, no es razón para decir que no.",
      },
      {
        question: "No encuentro el título. ¿Igual puedo vender?",
        answer:
          "Muchas veces sí. El dueño que aparece en el registro normalmente puede pedir un título nuevo a la MVD de ADOT. Si ese dueño ya falleció, el papeleo depende de la herencia. Díganos qué tiene y lo revisamos con usted.",
      },
      {
        question: "¿Puedo vender la casa móvil y el terreno juntos?",
        answer:
          "Sí. Si los dos son suyos, podemos comprarlos juntos. Si la casa ya se fijó con una declaración registrada, ya es parte del terreno y se vende por escritura con una compañía de títulos.",
      },
      {
        question: "¿Y si debo impuestos o renta del lote?",
        answer:
          "Díganos cuánto. Los impuestos y lo que se le debe al parque se pueden pagar con el precio de venta, así no tiene que pagarlos antes de vender.",
      },
      {
        question: "¿Tengo que sacar mis cosas o arreglar algo?",
        answer:
          "No. Llévese lo que quiera, deje lo demás y no arregle nada. El precio ya toma en cuenta el estado de la casa.",
      },
    ],
    related: [
      { href: "/es/vender/tal-como-esta", label: "Vender una casa que necesita reparaciones" },
      { href: "/es/vender/terreno", label: "¿También vende el terreno?" },
      { href: "/es/vender/casa-heredada", label: "¿Heredó la casa móvil?" },
    ],
  },
  {
    enSlug: "land",
    slug: "terreno",
    updatedAt: "2026-12-07",
    label: "Terreno o lote baldío",
    title: "Vender un terreno o lote en Arizona al contado",
    description:
      "Venda un lote baldío o un terreno en el condado de Maricopa al contado. Qué significan la declaración de divulgación de Arizona, el acceso legal, el agua y los impuestos atrasados.",
    eyebrow: "Terrenos y lotes baldíos en Arizona",
    h1: "Venda su terreno o lote sin esperar al comprador perfecto.",
    heroLine:
      "Un terreno puede pasar mucho tiempo en venta, y los impuestos siguen llegando. Compramos lotes y terrenos al contado, incluso sin servicios, con acceso difícil o con impuestos atrasados.",
    blurb: "Un lote baldío, un terreno en el desierto o una parcela heredada que nunca usó.",
    intro: [
      "Vender un terreno es más tranquilo. Nadie vive ahí, así que no hay prisa hasta que la hay: un impuesto sin pagar, una herencia que hay que cerrar o un lote comprado hace años para una casa que nunca se construyó.",
      "Lo difícil es que los compradores de terrenos hacen preguntas que una casa no tiene. ¿Hay acceso legal? ¿Puede tener luz y agua? ¿Se puede sacar un permiso de construcción? ¿Qué zonificación tiene? En las zonas no incorporadas del condado de Maricopa, la ley de Arizona pide que el vendedor ponga muchas de esas respuestas en una declaración jurada para el comprador antes del cierre.",
      "Revisamos esas respuestas con usted y hacemos una oferta que ya las toma en cuenta. Eso incluye lotes dentro de Phoenix, Mesa y Glendale, y terrenos hacia Buckeye, Tonopah, Wittmann, New River y Rio Verde.",
    ],
    fact: {
      text: "Cuando se venden cinco parcelas o menos de terreno no subdividido en una zona no incorporada de un condado, el vendedor debe dar al comprador una declaración de divulgación (affidavit of disclosure) al menos siete días antes del traspaso y registrarla con la escritura (A.R.S. § 33-422).",
      note: "El comprador tiene cinco días para cancelar después de recibirla, así que una declaración honesta y completa protege la venta. Le ayudamos a llenarla con los registros del condado.",
    },
    problems: [
      {
        title: "Impuestos sin ningún ingreso",
        body: "Un terreno vacío recibe una factura de impuestos cada año. Si no se paga, el condado puede vender un gravamen fiscal sobre él, y la deuda crece con intereses.",
      },
      {
        title: "Sin acceso, luz ni agua",
        body: "Muchos terrenos en el desierto no tienen acceso legal registrado, líneas de servicios cerca ni pozo. La mayoría de los compradores se retiran. Nosotros lo tomamos en cuenta en el precio.",
      },
      {
        title: "Usted vive lejos",
        body: "Muchos dueños en otros estados nunca han visto el lote. No necesita venir. Podemos verlo, mandarle fotos y cerrar por correo con una compañía de títulos.",
      },
      {
        title: "Heredado o con varios dueños",
        body: "Los terrenos pasan por las familias y terminan con varios dueños. Todos los que están en la escritura tienen que firmar, y podemos mostrarle a cada uno la misma oferta.",
      },
    ],
    steps: [
      {
        title: "Mande el número de parcela o la dirección",
        body: "El número de parcela del Asesor (APN) basta para empezar. Díganos el tamaño, los impuestos atrasados que conozca y quién está en la escritura.",
      },
      {
        title: "Reciba una oferta de contado por el terreno tal como está",
        body: "Nuestros especialistas revisan la zonificación, el acceso, los servicios, los mapas de inundación y los registros de impuestos, y le mandan un precio con las razones.",
      },
      {
        title: "Cierre con una compañía de títulos",
        body: "Una compañía de títulos del condado de Maricopa prepara la escritura, registra la declaración si se requiere, paga los impuestos atrasados y le manda el resto. Puede firmar a distancia.",
      },
    ],
    rules: [
      {
        title: "La declaración de divulgación",
        body: "En terrenos no subdivididos de zonas no incorporadas, el vendedor debe informar cosas como el acceso legal, los servicios, el agua, la zonificación y si la parcela se dividió legalmente (A.R.S. § 33-422). Se firma bajo juramento y se registra con la escritura.",
      },
      {
        title: "Dividir un terreno tiene límites",
        body: "Dividir un terreno en seis lotes o más de menos de 36 acres es una subdivisión según la ley estatal, con reglas adicionales. Si la parcela viene de una división anterior, el condado puede tener que confirmarla antes de dar un permiso de construcción.",
      },
      {
        title: "Impuestos atrasados y gravámenes fiscales",
        body: "Los impuestos sin pagar de un terreno funcionan igual que los de una casa: el condado puede vender un gravamen fiscal, y quien lo compra puede después intentar una ejecución. Una venta paga los impuestos con el precio al cierre.",
      },
    ],
    gather: [
      "El número de parcela del Asesor (APN) o la descripción legal",
      "La escritura y los nombres de todos los que aparecen",
      "La última factura de impuestos y cualquier aviso de impuestos sin pagar",
      "Lo que sepa del camino de acceso, la luz, el agua o un pozo",
      "Cualquier levantamiento topográfico, papeles de división del lote o documentos de la HOA",
      "Cualquier préstamo o gravamen sobre el terreno",
    ],
    faqs: [
      {
        question: "¿Compran terrenos sin camino, luz ni agua?",
        answer:
          "Sí. Eso cambia el precio, no si compramos. Díganos lo que sabe y revisamos lo demás en los registros del condado.",
      },
      {
        question: "¿Tengo que ir a ver el terreno para venderlo?",
        answer:
          "No. Muchos dueños de terrenos viven en otro estado. La compañía de títulos puede mandarle los papeles para firmar con un notario cerca de usted, y el dinero se transfiere después del cierre.",
      },
      {
        question: "¿Qué es la declaración de divulgación de Arizona?",
        answer:
          "Es un formulario jurado que el vendedor de un terreno no subdividido en una zona no incorporada le da al comprador antes del cierre. Incluye el acceso, los servicios, el agua, la zonificación y si la división del terreno fue legal. Le ayudamos a llenarla con registros públicos.",
      },
      {
        question: "El terreno debe impuestos. ¿Igual lo puedo vender?",
        answer:
          "Sí. La compañía de títulos paga los impuestos con el precio de venta al cierre. Si se vendió un gravamen fiscal, se paga de la misma forma, y el comprador recibe un título limpio.",
      },
      {
        question: "Varios familiares son dueños del terreno. ¿Cómo funciona?",
        answer:
          "Todos los que están en la escritura tienen que firmar. Si uno de ellos falleció, primero hay que resolver en la herencia quién firma por esa parte. Podemos mostrarle a cada dueño la misma oferta y las mismas cuentas.",
      },
      {
        question: "¿También compran lotes dentro de la ciudad?",
        answer:
          "Sí. Compramos lotes pequeños en ciudades como Phoenix, Mesa y Glendale, y también terrenos grandes en las zonas no incorporadas del condado.",
      },
    ],
    related: [
      { href: "/es/vender/impuestos-atrasados", label: "¿Debe impuestos a la propiedad?" },
      { href: "/es/vender/casa-movil", label: "¿Hay una casa móvil en el terreno?" },
      { href: "/es/vender/casa-heredada", label: "¿Heredó la propiedad?" },
    ],
  },
  {
    enSlug: "probate",
    slug: "sucesion",
    updatedAt: "2026-12-07",
    label: "Casa en sucesión (probate)",
    title: "Vender una casa en sucesión (probate) en Arizona",
    description:
      "¿Vende una casa durante una sucesión en el condado de Maricopa? Qué puede firmar el representante personal, cuándo la corte debe confirmar la venta y cómo una venta de contado ayuda a cerrar la herencia.",
    eyebrow: "Representantes personales en Arizona",
    h1: "Venda una casa en sucesión cuando la corte le dé la autoridad.",
    heroLine:
      "Lo nombraron representante personal, o está por pasar. La casa es el bien más grande de la herencia y también el que sigue costando dinero. Así es como una venta encaja en la sucesión.",
    blurb: "Usted es el representante personal y la herencia tiene que vender la casa.",
    intro: [
      "Esta página es para quien maneja la herencia: el representante personal, a veces llamado albacea. Si usted es heredero y todavía no sabe si hace falta una sucesión, empiece mejor por nuestra página de casa heredada.",
      "La mayoría de las sucesiones en el condado de Maricopa son informales. Se presenta una solicitud ante el registrador de sucesiones de la Corte Superior, y cuando la corte lo nombra y emite las cartas (letters), usted tiene el poder de actuar por la herencia. En una administración sin supervisión, eso incluye vender la casa sin una orden aparte de la corte.",
      "Compramos la casa tal como está, a la herencia, con la firma del representante personal. La compañía de títulos registra la escritura, paga la hipoteca, los gravámenes y los costos de cierre con el precio, y manda lo que queda a la cuenta de la herencia, para que pueda pagar las deudas y repartir el resto como diga el testamento o la ley.",
    ],
    fact: {
      text: "En Arizona, un representante personal puede vender los bienes inmuebles de la herencia al contado o a crédito (A.R.S. § 14-3715). Solo en una administración supervisada cada venta de bienes inmuebles necesita la confirmación de la corte (A.R.S. § 14-3504).",
      note: "La compañía de títulos le pedirá una copia certificada y reciente de sus cartas. Pida varias copias al Secretario de la Corte Superior cuando lo nombren.",
    },
    problems: [
      {
        title: "Gastos mientras la herencia sigue abierta",
        body: "La hipoteca, los impuestos, el seguro, la HOA y los servicios siguen corriendo mientras la herencia está abierta. Vender antes puede evitar que esos gastos salgan de lo que reciben los herederos.",
      },
      {
        title: "Herederos que quieren cosas distintas",
        body: "Como representante personal, usted tiene un deber con todos. Una oferta de contado por escrito, con las cuentas, es algo que cada heredero puede revisar.",
      },
      {
        title: "Una casa que nadie tiene tiempo de arreglar",
        body: "Las casas de una herencia muchas veces necesitan arreglos que se dejaron por años. No tiene que manejar contratistas desde otra ciudad ni adelantar dinero que la herencia no tiene.",
      },
      {
        title: "Acreedores y el plazo para reclamar",
        body: "Los acreedores tienen un tiempo fijo para presentar reclamos, y la herencia tiene que pagar los válidos antes de repartir todo. La venta convierte la casa en dinero para eso.",
      },
    ],
    steps: [
      {
        title: "Díganos en qué va la sucesión",
        body: "Si ya lo nombraron, el número de caso si lo tiene, quién está en la escritura y cuánto se debe de la casa.",
      },
      {
        title: "Reciba un número por escrito por la casa tal como está",
        body: "Nuestros especialistas ven la casa y le mandan una oferta con las cuentas, para que la comparta con los herederos y con el abogado de la herencia.",
      },
      {
        title: "Cierre con sus cartas",
        body: "Una compañía de títulos del condado de Maricopa revisa su autoridad, prepara la escritura del representante personal, paga el préstamo y los gravámenes y manda el resto a la herencia.",
      },
    ],
    rules: [
      {
        title: "Quién puede firmar la escritura",
        body: "Cuando lo nombran y le dan cartas, el representante personal firma por la herencia. Antes de eso nadie puede firmar por la persona que falleció, por eso el nombramiento es el primer paso para vender.",
      },
      {
        title: "Aviso a los acreedores",
        body: "El representante personal publica un aviso, y los acreedores, por lo general, tienen cuatro meses desde la primera publicación para presentar reclamos (A.R.S. § 14-3801). Los reclamos válidos se pagan antes de repartir la herencia.",
      },
      {
        title: "Cuando no hace falta una sucesión",
        body: "Una escritura de beneficiario, la propiedad conjunta con derecho de supervivencia o una declaración jurada de patrimonio pequeño (A.R.S. § 14-3971, hasta $300,000 de bienes inmuebles en Arizona después de restar las deudas, seis meses después del fallecimiento) pueden pasar la casa sin una sucesión completa.",
      },
    ],
    gather: [
      "Sus cartas de nombramiento, o el número de caso de la sucesión",
      "Una copia del testamento, si existe",
      "El último estado de cuenta de la hipoteca y cualquier otro préstamo",
      "Los estados de cuenta de impuestos y de la HOA",
      "Los nombres de los herederos o beneficiarios",
      "El contacto del abogado de la herencia, si tiene uno",
    ],
    faqs: [
      {
        question: "¿Puedo vender una casa mientras la sucesión sigue abierta en Arizona?",
        answer:
          "Sí. Cuando la corte lo nombra y emite las cartas, un representante personal en una administración sin supervisión puede vender los bienes inmuebles sin una orden aparte. En una administración supervisada, la venta necesita la confirmación de la corte.",
      },
      {
        question: "¿Todos los herederos tienen que estar de acuerdo?",
        answer:
          "Firma el representante personal, no cada heredero. Aun así, tiene el deber de actuar en el mejor interés de la herencia, y muchos representantes comparten la oferta con los herederos antes de aceptarla. Si un heredero se opone, hable con el abogado de la herencia.",
      },
      {
        question: "¿Pueden comprar la casa antes de que me nombren?",
        answer:
          "Podemos ver la casa y darle un número antes, para que sepa dónde está parado. La venta solo puede cerrar cuando alguien tenga la autoridad legal para firmar.",
      },
      {
        question: "¿La herencia tiene que esperar a que termine el plazo de los acreedores?",
        answer:
          "Para vender, no. El plazo de cuatro meses afecta sobre todo cuándo se puede repartir el dinero a los herederos sin riesgo. La venta puede cerrar antes y el dinero se queda en la cuenta de la herencia.",
      },
      {
        question: "La casa todavía tiene hipoteca. ¿Qué pasa con ella?",
        answer:
          "La compañía de títulos paga la hipoteca con el precio de venta al cierre, junto con los gravámenes y los impuestos que se deban. La herencia recibe lo que queda.",
      },
      {
        question: "¿Tenemos que vaciar la casa primero?",
        answer:
          "No. La familia puede llevarse lo importante y dejar lo demás. Nosotros nos encargamos de lo que quede después del cierre.",
      },
    ],
    related: [
      { href: "/es/vender/casa-heredada", label: "¿No sabe si hace falta sucesión? Casa heredada" },
      { href: "/es/vender/tal-como-esta", label: "La casa necesita reparaciones" },
      cashOffer,
    ],
  },
  {
    enSlug: "behind-on-mortgage",
    slug: "atrasado-hipoteca",
    updatedAt: "2026-12-07",
    label: "Atrasado con la hipoteca",
    title: "¿Atrasado con la hipoteca en Phoenix? Venda a tiempo",
    description:
      "¿Debe de uno a cuatro pagos de hipoteca en el condado de Maricopa? Qué pasa antes de que pueda empezar una ejecución, sus opciones con el banco y cuándo conviene una venta de contado.",
    eyebrow: "Atrasado con la hipoteca en Arizona",
    h1: "¿Atrasado con la hipoteca, pero todavía sin aviso de ejecución?",
    heroLine:
      "Esta es la etapa con más opciones y más tiempo. Su banco tiene reglas que seguir antes de empezar una ejecución. Use esos meses para decidir, no para esperar.",
    blurb: "De uno a cuatro pagos atrasados, recargos y llamadas del banco.",
    intro: [
      "Atrasarse con un pago de la hipoteca no significa una ejecución mañana. En la mayoría de los préstamos de vivienda, las reglas federales le dan un tiempo antes de que el banco pueda siquiera empezar el proceso, y Arizona agrega 90 días o más una vez que se anuncia una venta del fiduciario.",
      "Ese tiempo vale mucho. Es cuando un plan de pagos, un aplazamiento o una modificación del préstamo tienen más probabilidad de funcionar, y cuando una venta todavía puede dejarle dinero en vez de perderlo en recargos y costos legales. Si ya tiene un Aviso de Venta del Fiduciario en la puerta, vaya directo a nuestra página de ejecución hipotecaria.",
      "Si quedarse con la casa es realista, llame primero a su banco, y se lo diremos. Si no lo es, podemos comprar la casa tal como está, pagar el préstamo al cierre y cerrar en una fecha mucho antes de cualquier venta.",
    ],
    fact: {
      text: "En la mayoría de los préstamos de vivienda, el administrador del préstamo no puede hacer el primer aviso o trámite de ejecución hasta que el préstamo tenga más de 120 días de atraso (12 C.F.R. § 1024.41(f)).",
      note: "El administrador también tiene que mandarle un aviso por escrito sobre sus opciones alrededor del día 45 de atraso (12 C.F.R. § 1024.39). Léalo: dice a quién llamar.",
    },
    problems: [
      {
        title: "Recargos y la diferencia que crece",
        body: "Cada mes atrasado suma un recargo, y lo que necesita para ponerse al día crece. Después de unos meses, un cheque rara vez alcanza para cerrar la diferencia.",
      },
      {
        title: "Llamadas y cartas cada semana",
        body: "Los bancos tienen que comunicarse con usted. Las llamadas estresan, pero también son la puerta a las opciones de ayuda del banco. Pida por escrito qué hay disponible.",
      },
      {
        title: "Otras deudas también atrasadas",
        body: "Cuando la hipoteca se atrasa, muchas veces también los impuestos, la HOA o un segundo préstamo. Una venta puede pagar todo en un solo cierre.",
      },
      {
        title: "No saber cuánto vale la casa hoy",
        body: "Si debe casi lo que vale la casa, las opciones cambian. Le mostramos los números para que vea si una venta deja algo después de pagar el préstamo.",
      },
    ],
    steps: [
      {
        title: "Díganos qué tan atrasado está",
        body: "La dirección, el banco, cuántos pagos debe, las cartas que ha recibido y si ya pidió ayuda.",
      },
      {
        title: "Compare sus opciones lado a lado",
        body: "Nuestros especialistas le muestran un precio de contado, el saldo estimado y lo que le quedaría, junto a lo que costaría ponerse al día o una modificación.",
      },
      {
        title: "Cierre antes de que se acabe el tiempo",
        body: "Si vende, una compañía de títulos del condado de Maricopa pide el saldo a su banco, lo paga al cierre y el préstamo termina. Usted elige una fecha que le funcione.",
      },
    ],
    rules: [
      {
        title: "La ventana de 120 días",
        body: "Las reglas federales, por lo general, no dejan que el administrador empiece una ejecución hasta que tenga más de 120 días de atraso. Pedir ayuda durante ese tiempo puede darle más protección.",
      },
      {
        title: "Las ventas del fiduciario en Arizona",
        body: "La mayoría de los préstamos de vivienda en Arizona usan una escritura de fideicomiso, así que la ejecución casi siempre es fuera de la corte. Una vez registrado el Aviso de Venta del Fiduciario, la venta no puede ser antes de 90 días.",
      },
      {
        title: "Puede ponerse al día o vender hasta el final",
        body: "Arizona le permite reinstalar el préstamo pagando lo atrasado hasta las 5:00 p.m. del último día hábil antes de la venta del fiduciario (A.R.S. § 33-813). Una venta que paga el préstamo también funciona hasta ese momento.",
      },
    ],
    gather: [
      "El último estado de cuenta de la hipoteca",
      "Las cartas del banco o del administrador del préstamo",
      "Una cifra para ponerse al día o el saldo total, si la tiene",
      "Un segundo préstamo o línea de crédito, si existe",
      "Los estados de cuenta de impuestos y de la HOA",
      "Los nombres de todos los que están en la escritura y en el préstamo",
    ],
    faqs: [
      {
        question: "¿Cuántos pagos puedo deber antes de que empiece la ejecución en Arizona?",
        answer:
          "En la mayoría de los préstamos de vivienda, las reglas federales no dejan que el administrador empiece el proceso hasta que tenga más de 120 días de atraso. Después de registrar el Aviso de Venta del Fiduciario, Arizona exige al menos 90 días más antes de la venta.",
      },
      {
        question: "¿Llamo al banco o vendo?",
        answer:
          "Llame primero al banco si quiere quedarse con la casa y sus ingresos pueden con el pago. Un plan de pagos o una modificación pueden funcionar. Vender tiene sentido cuando el pago ya no es realista y la casa vale lo suficiente para pagar el préstamo.",
      },
      {
        question: "¿Puedo vender mi casa si estoy atrasado con los pagos?",
        answer:
          "Sí. La compañía de títulos pide a su banco el saldo, que incluye los pagos atrasados y los recargos, y lo paga con el precio de venta al cierre.",
      },
      {
        question: "¿Vender ahora protege mi crédito?",
        answer:
          "Los pagos atrasados que ya se reportaron se quedan en su reporte. Una venta que paga el préstamo evita una ejecución completa encima de eso, que suele dañar mucho más.",
      },
      {
        question: "¿Y si debo más de lo que vale la casa?",
        answer:
          "Entonces una venta de contado normal puede no cubrir el saldo. Su banco puede considerar una venta corta, o tomar los pagos puede funcionar. Le diremos cuál tiene sentido, si alguna.",
      },
      {
        question: "¿Puedo vivir en la casa hasta el cierre?",
        answer:
          "Sí. Usted vive ahí hasta el cierre, y acordamos la fecha con usted.",
      },
    ],
    related: [foreclosure, takeOver, cashOffer],
  },
  {
    enSlug: "vacant-house",
    slug: "casa-vacia",
    updatedAt: "2026-12-07",
    label: "Casa vacía",
    title: "Vender una casa vacía en Phoenix al contado",
    description:
      "¿Tiene una casa vacía en el condado de Maricopa? Los riesgos de seguro, de código y de robo de una casa sola, y cómo venderla tal como está al contado, aunque viva en otro estado.",
    eyebrow: "Casas vacías en el Valle",
    h1: "Venda su casa vacía antes de que se vuelva un segundo trabajo.",
    heroLine:
      "Nadie vive ahí, pero las cuentas, el jardín, el calor del verano y la preocupación de quién pueda entrar siguen necesitando a alguien. Compramos casas vacías tal como están, y no tiene que viajar.",
    blurb: "Una casa vacía que usted sigue pagando: se mudó, la heredó o se fue el inquilino.",
    intro: [
      "Las casas se quedan vacías por razones comunes. Alguien se muda a una residencia de cuidado. Un trabajo lleva a la familia a otro estado. Un inquilino se va y la casa necesita demasiado para volver a rentarla. Una casa heredada espera mientras la familia decide.",
      "Una casa vacía en el Valle es más difícil de cuidar de lo que parece. El jardín se seca, la alberca se pone verde, una tormenta del monzón encuentra el punto débil del techo, y una casa oscura en una calle transitada puede atraer robos o personas que se quedan sin permiso.",
      "Compramos casas vacías tal como están, a dueños de aquí o de cualquier otro lugar. No tiene que vaciarla, prender los servicios para visitas ni manejar reparaciones a distancia. Una compañía de títulos puede mandarle los papeles para firmar donde usted vive.",
    ],
    fact: {
      text: "Muchas pólizas de seguro de casa limitan la cobertura de algunas pérdidas, como vandalismo o daños por agua, cuando la casa lleva cierto tiempo vacía, muchas veces de 30 a 60 días. La regla exacta está en su póliza.",
      note: "Lea la sección de casa vacía o desocupada de su póliza, o pregunte a su agente si necesita una póliza para casa vacía mientras tanto.",
    },
    problems: [
      {
        title: "Un seguro que tal vez no cubra",
        body: "Una cláusula de casa vacía puede dejar sin cubrir los problemas más comunes, como vandalismo o una fuga lenta. Una póliza para casa vacía cuesta más.",
      },
      {
        title: "Gente que entra",
        body: "Los robos y las personas que se quedan sin permiso son un riesgo real en casas vacías. Sacar a alguien que dice vivir ahí puede tardar.",
      },
      {
        title: "Avisos de la ciudad o de la HOA",
        body: "Hierba crecida, una alberca verde o una ventana abierta pueden traer un aviso de la ciudad o multas de la HOA mientras usted no está para verlo.",
      },
      {
        title: "Usted vive lejos",
        body: "Manejar reparaciones, limpiezas o visitas desde otro estado es lento y caro. Nosotros podemos hacer la visita y mandarle fotos y la oferta.",
      },
    ],
    steps: [
      {
        title: "Cuéntenos de la casa",
        body: "La dirección, cuánto tiempo lleva vacía, por qué, si tiene servicios y cuánto se debe. No necesita estar ahí.",
      },
      {
        title: "La vemos y le mandamos un número",
        body: "Coordinamos el acceso, vemos la casa y le mandamos fotos y una oferta de contado por escrito con las cuentas.",
      },
      {
        title: "Cierre desde donde esté",
        body: "Una compañía de títulos del condado de Maricopa puede mandar los papeles a un notario cerca de usted, paga el préstamo y los gravámenes, y le transfiere el resto.",
      },
    ],
    rules: [
      {
        title: "Alguien en la casa sin permiso",
        body: "En Arizona, una persona sin derecho a estar ahí puede estar invadiendo, y se puede llamar a la policía. Si dice ser inquilino, puede hacer falta un caso de desalojo. Podemos comprar la casa con esa situación todavía abierta.",
      },
      {
        title: "Códigos de mantenimiento",
        body: "Phoenix y otras ciudades del Valle tienen reglas de mantenimiento que también aplican a casas vacías. Los avisos y las multas pueden volverse gravámenes si se ignoran, y esos se pagan al cierre.",
      },
      {
        title: "Los impuestos siguen llegando",
        body: "Los impuestos se deben viva o no alguien ahí. Si la casa ya no es su residencia principal, pregunte al Asesor del condado si cambia su clasificación. Los impuestos sin pagar se pagan con la venta.",
      },
    ],
    gather: [
      "La dirección y cuánto tiempo lleva vacía",
      "Si la luz y el agua están prendidas",
      "Una forma de entrar: caja de llaves, un vecino o alguien con llave",
      "El último estado de cuenta de la hipoteca, si hay préstamo",
      "Los estados de cuenta de impuestos, de la HOA y cualquier aviso de la ciudad",
      "Los nombres de todos los que están en la escritura",
    ],
    faqs: [
      {
        question: "¿Puedo vender una casa vacía sin venir a Arizona?",
        answer:
          "Sí. Podemos ver la casa sin usted, mandarle fotos, y la compañía de títulos puede mandar los documentos a un notario cerca de usted. El dinero se transfiere después del cierre.",
      },
      {
        question: "¿Tienen que estar prendidos los servicios?",
        answer:
          "No. Ayuda para la visita, pero compramos casas con la luz y el agua apagadas.",
      },
      {
        question: "Alguien vive en la casa sin permiso. ¿Igual la compran?",
        answer:
          "Muchas veces sí. Díganos lo que sabe. Tomamos la situación en cuenta en el precio y podemos comprar la casa así. Si la persona dice ser inquilino, hable con un abogado sobre la forma correcta de sacarla.",
      },
      {
        question: "La casa tiene violaciones de código o multas de la HOA. ¿Es un problema?",
        answer:
          "No. Compramos con avisos abiertos. Las multas o gravámenes se pagan con la venta al cierre.",
      },
      {
        question: "¿Tengo que vaciarla primero?",
        answer:
          "No. Llévese lo que quiera y deje lo demás. Limpiarla es trabajo nuestro después del cierre.",
      },
      {
        question: "Era una casa de alquiler. ¿La compran con los daños que dejó el inquilino?",
        answer:
          "Sí. Los daños, los aparatos que faltan y las reparaciones salen del precio, no de su tiempo.",
      },
    ],
    related: [
      { href: "/es/vender/casa-de-alquiler", label: "¿Era una casa de alquiler?" },
      { href: "/es/vender/casa-heredada", label: "¿Heredó la casa?" },
      { href: "/es/vender/mudanza", label: "¿Se mudó a otro estado?" },
    ],
  },
];

export function getSituationEs(slug: string) {
  return situationsEs.find((item) => item.slug === slug);
}

export function spanishSituationPath(enSlug: string) {
  const match = situationsEs.find((item) => item.enSlug === enSlug);
  return match ? `/es/vender/${match.slug}` : "/es/vender";
}
