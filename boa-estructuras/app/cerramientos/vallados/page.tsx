
import type { Metadata } from "next";
import Link from "next/link";

const baseUrl = "https://www.boaestructuras.es";
const telefono = "34676208656";

export const metadata: Metadata = {
  title:
    "Fabricación e Instalación de Vallados Metálicos en Valencia | BOA Estructuras",
  description:
    "Fabricantes de vallados metálicos a medida en Valencia. Vallas de barrotes, lamas horizontales, malla electrosoldada, simple torsión, cerramientos deportivos, industriales y decorativos.",
  alternates: {
    canonical: `${baseUrl}/cerramientos/vallados`,
  },
  openGraph: {
    title: "Vallados Metálicos a Medida | BOA Estructuras",
    description:
      "Fabricación e instalación de vallas y cerramientos metálicos para viviendas, empresas, constructoras y ayuntamientos.",
    url: `${baseUrl}/cerramientos/vallados`,
    siteName: "BOA Estructuras",
    images: [
      `${baseUrl}/fotos/inicio/vallados-verticales.png`,
    ],
    locale: "es_ES",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tipos = [
  {
    nombre: "Vallados de barrotes verticales",
    imagen: "/fotos/inicio/vallados-verticales.png",
    descripcion:
      "Vallas metálicas de diseño moderno con barrotes y perfiles verticales. Fabricación a medida para viviendas, parcelas y comunidades.",
  },
  {
    nombre: "Vallados de lamas horizontales",
    imagen: "/fotos/inicio/vallados-horizontales.png",
    descripcion:
      "Cerramientos metálicos de líneas horizontales que permiten combinar privacidad, diseño contemporáneo y diferentes acabados.",
  },
  {
    nombre: "Vallados electrosoldados tipo Hércules",
    imagen: "/fotos/inicio/vallados-electrosoldados.png",
    descripcion:
      "Cerramientos mediante paneles rígidos de malla electrosoldada plegada para parcelas, colegios, empresas e instalaciones públicas.",
  },
  {
    nombre: "Vallados de simple torsión",
    imagen: "/fotos/inicio/vallados-simple-torsion.png",
    descripcion:
      "Soluciones de cerramiento perimetral con malla de simple torsión, postes metálicos y diferentes alturas para terrenos e instalaciones industriales.",
  },
  {
    nombre: "Cerramientos deportivos",
    imagen: "/fotos/inicio/vallados-deportivos.png",
    descripcion:
      "Fabricación de cerramientos metálicos para pistas deportivas, polideportivos, colegios y zonas de juego.",
  },
  {
    nombre: "Vallados decorativos",
    imagen: "/fotos/inicio/vallados-decorativos.png",
    descripcion:
      "Vallas de diseño personalizado con chapas decorativas, motivos geométricos y diferentes posibilidades de fabricación.",
  },
  {
    nombre: "Vallados de forja clásica",
    imagen: "/fotos/inicio/vallados-forja.png",
    descripcion:
      "Vallas metálicas de estilo tradicional con barrotes ornamentales, volutas y detalles decorativos para viviendas y jardines.",
  },
  {
    nombre: "Vallados industriales",
    imagen: "/fotos/inicio/vallados-industriales.png",
    descripcion:
      "Cerramientos perimetrales metálicos para naves industriales, almacenes, empresas y recintos que requieren protección y delimitación.",
  },
];

const modelos = [
  {
    nombre: "BOA131",
    descripcion:
      "Valla metálica de lamas verticales con diseño moderno, resistente y de difícil escalada.",
    imagen: "/fotos/cerramientos/vallados/boa131/portada.jpg",
    enlace: "/cerramientos/vallados/boa131",
  },
  {
    nombre: "BOA132",
    descripcion:
      "Valla metálica de barras verticales galvanizadas, robusta y especialmente indicada para instalaciones deportivas.",
    imagen: "/fotos/cerramientos/vallados/boa132/portada.jpg",
    enlace: "/cerramientos/vallados/boa132",
  },
  {
    nombre: "BOA133",
    descripcion:
      "Valla urbana metálica con diseño decorativo en cruz para protección y delimitación de zonas peatonales.",
    imagen: "/fotos/cerramientos/vallados/boa133/portada.jpg",
    enlace: "/cerramientos/vallados/boa133",
  },
  {
    nombre: "BOA134",
    descripcion:
      "Valla urbana de barrotes verticales diseñada para calles, colegios y zonas de tránsito peatonal.",
    imagen: "/fotos/cerramientos/vallados/boa134/portada.jpg",
    enlace: "/cerramientos/vallados/boa134",
  },
  {
    nombre: "BOA135",
    descripcion:
      "Vallado modular de chapa perforada que combina privacidad, resistencia y una estética moderna.",
    imagen: "/fotos/cerramientos/vallados/boa135/portada.jpg",
    enlace: "/cerramientos/vallados/boa135",
  },
  {
    nombre: "BOA136",
    descripcion:
      "Panel de malla electrosoldada plegada con gran resistencia y múltiples posibilidades de acabado.",
    imagen: "/fotos/cerramientos/vallados/boa136/portada.jpg",
    enlace: "/cerramientos/vallados/boa136",
  },
];

const preguntas = [
  {
    pregunta: "¿Fabricáis vallados metálicos a medida?",
    respuesta:
      "Sí. En BOA Estructuras fabricamos vallas metálicas adaptadas a las dimensiones, alturas, diseños y necesidades de cada proyecto.",
  },
  {
    pregunta: "¿Realizáis instalaciones de vallados en Valencia?",
    respuesta:
      "Sí. Realizamos trabajos de fabricación e instalación de vallados metálicos en Valencia y estudiamos proyectos en otras localidades.",
  },
  {
    pregunta: "¿Qué tipos de vallados ofrecéis?",
    respuesta:
      "Ofrecemos soluciones de barrotes verticales, lamas horizontales, malla electrosoldada, simple torsión, forja clásica, chapa decorativa y cerramientos deportivos e industriales.",
  },
  {
    pregunta: "¿Fabricáis vallados para parcelas y viviendas?",
    respuesta:
      "Sí. Desarrollamos vallados personalizados para chalets, jardines, terrazas, parcelas, urbanizaciones y comunidades de propietarios.",
  },
  {
    pregunta: "¿Trabajáis con vallados galvanizados?",
    respuesta:
      "Sí. Estudiamos diferentes tratamientos de protección frente a la corrosión, incluyendo galvanizado y pintura según las características del proyecto.",
  },
  {
    pregunta: "¿Puedo elegir el color y la altura del vallado?",
    respuesta:
      "Estudiamos diferentes dimensiones, alturas, diseños y colores, teniendo en cuenta las necesidades de instalación y los requisitos técnicos aplicables.",
  },
  {
    pregunta: "¿Fabricáis puertas a juego con el vallado?",
    respuesta:
      "Sí. Fabricamos puertas peatonales, batientes y correderas que pueden combinarse con el diseño y acabado del cerramiento.",
  },
  {
    pregunta: "¿Trabajáis para constructoras y ayuntamientos?",
    respuesta:
      "Sí. Desarrollamos trabajos de carpintería metálica y cerramientos para obras públicas, empresas, constructoras, colegios y administraciones públicas.",
  },
  {
    pregunta: "¿Cuánto cuesta un vallado metálico por metro lineal?",
    respuesta:
      "El precio depende del tipo de valla, altura, materiales, acabados, longitud total, puertas y condiciones de instalación. Elaboramos presupuestos personalizados.",
  },
];

function whatsapp(mensaje: string) {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}

export default function ValladosPage() {
  const catalogoSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Fabricantes de Vallados Metálicos en Valencia",
    description:
      "Catálogo de vallas y vallados metálicos para instalaciones deportivas, espacios urbanos, industriales y residenciales.",
    url: `${baseUrl}/cerramientos/vallados`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: modelos.length,
      itemListElement: modelos.map((modelo, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Vallado metálico ${modelo.nombre}`,
        url: `${baseUrl}${modelo.enlace}`,
      })),
    },
  };

  return (
    <main className="min-h-screen bg-white text-[#10243b]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(catalogoSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* CABECERA */}

      <header className="bg-[#092234] text-white">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-5 px-6 py-4">

          <Link href="/">
            <img
              src="/fotos/inicio/logo-boa.png"
              alt="BOA Estructuras"
              className="h-20 w-24 object-contain mix-blend-screen"
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap gap-6 text-sm font-semibold"
          >
            <Link href="/">Inicio</Link>

            <Link
              href="/carpinteria-metalica"
              className="text-green-400"
            >
              Carpintería metálica
            </Link>

            <Link href="/parques-infantiles">
              Parques infantiles
            </Link>

            <Link href="/casas-modulares">
              Casas modulares
            </Link>

            <Link href="/proyectos">Proyectos</Link>

            <Link href="/#catalogos">Catálogos</Link>

            <a href="#contacto">Contacto</a>
          </nav>

          <a
            href={`https://wa.me/${telefono}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-green-600 px-6 py-3 font-bold hover:bg-green-700"
          >
            WhatsApp · 676 208 656
          </a>

        </div>
      </header>

      {/* PORTADA PRINCIPAL */}

      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-[#092234] text-white">

        <img
          src="/fotos/inicio/vallados-verticales.png"
          alt="Diseño de vallado metálico de barrotes verticales en gris antracita"
          className="absolute inset-0 h-full w-full object-cover object-[center_55%]"
          fetchPriority="high"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#081d30]/95 via-[#081d30]/45 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-16 md:px-12">

          <nav
            aria-label="Ruta de navegación"
            className="mb-6 text-sm text-white/80"
          >
            <Link href="/">Inicio</Link>
            {" / "}
            <Link href="/cerramientos">
              Cerramientos
            </Link>
            {" / Vallados"}
          </nav>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Fabricación propia · Instalación · Diseño a medida
          </p>

          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            VALLADOS Y
            <br />
            CERRAMIENTOS.
          </h1>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Fabricación de vallados metálicos en Valencia
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Fabricamos vallas metálicas y cerramientos
            a medida para viviendas, parcelas,
            empresas, instalaciones deportivas
            y espacios públicos.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#contacto"
              className="rounded-lg bg-green-600 px-8 py-4 font-bold transition hover:bg-green-700"
            >
              Solicitar presupuesto →
            </a>

            <a
              href="#catalogo"
              className="rounded-lg border border-white px-8 py-4 font-bold transition hover:bg-white hover:text-[#092234]"
            >
              Ver catálogo BOA
            </a>

          </div>

          <p className="mt-5 text-xs text-white/80">
            Render ilustrativo
          </p>

        </div>
      </section>

      {/* VENTAJAS */}

      <section className="border-b border-gray-200 bg-white px-6 py-10">

        <div className="mx-auto grid max-w-[1600px] gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            [
              "01",
              "Fabricación propia",
              "Vallados y estructuras metálicas adaptados a cada proyecto.",
            ],
            [
              "02",
              "Diseño a medida",
              "Diferentes alturas, dimensiones, materiales y configuraciones.",
            ],
            [
              "03",
              "Acabados personalizados",
              "Soluciones galvanizadas, pintadas y diferentes colores.",
            ],
            [
              "04",
              "Fabricación e instalación",
              "Trabajos residenciales, industriales, deportivos y urbanos.",
            ],
          ].map(([numero, titulo, texto]) => (
            <article
              key={numero}
              className="rounded-xl border border-gray-100 p-6"
            >

              <span className="text-3xl font-black text-green-600">
                {numero}
              </span>

              <h3 className="mt-3 text-xl font-black">
                {titulo}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {texto}
              </p>

            </article>
          ))}

        </div>
      </section>

      {/* TIPOS DE VALLADOS A MEDIDA */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em]">
            Diseño y fabricación
          </p>

          <h2 className="mt-3 text-center text-4xl font-black md:text-5xl">
            Tipos de vallados metálicos
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Diferentes soluciones de cerramiento
            para viviendas, parcelas, empresas,
            instalaciones deportivas y espacios urbanos.
            Adaptamos cada proyecto a tus necesidades.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {tipos.map((tipo) => (
              <article
                key={tipo.nombre}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
              >

                <div className="relative aspect-[4/3] overflow-hidden">

                  <img
                    src={tipo.imagen}
                    alt={`${tipo.nombre} a medida - BOA Estructuras`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />

                  <span className="absolute bottom-3 right-3 rounded bg-black/60 px-3 py-1 text-xs text-white">
                    Render ilustrativo
                  </span>

                </div>

                <div className="flex flex-grow flex-col p-6">

                  <h3 className="text-xl font-black">
                    {tipo.nombre}
                  </h3>

                  <p className="mt-4 flex-grow leading-relaxed text-gray-600">
                    {tipo.descripcion}
                  </p>

                  <a
                    href={whatsapp(
                      `Hola, quiero solicitar presupuesto para ${tipo.nombre}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 self-start rounded-lg bg-[#092234] px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                  >
                    Solicitar presupuesto →
                  </a>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FABRICACION A MEDIDA */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              BOA Estructuras
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Fabricantes de vallas metálicas a medida en Valencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              En BOA Estructuras desarrollamos
              soluciones de vallado metálico para
              particulares, constructoras, empresas,
              comunidades de propietarios y ayuntamientos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Trabajamos con perfiles de acero,
              estructuras tubulares, barrotes,
              lamas metálicas, chapas y diferentes
              tipos de malla.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Fabricamos vallados personalizados
              según las dimensiones, alturas,
              acabados y características de cada obra,
              tanto para nuevas instalaciones
              como para reformas y ampliaciones.
            </p>

            <Link
              href="/carpinteria-metalica"
              className="mt-7 inline-block font-bold text-green-700"
            >
              Descubre todos nuestros servicios →
            </Link>

          </div>

          <div>

            <img
              src="/fotos/inicio/carpinteria-vallado.png"
              alt="Diseño de vallado metálico moderno con puerta corredera"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

        </div>
      </section>

      {/* CATALOGO ORIGINAL BOA */}

      <section
        id="catalogo"
        aria-labelledby="catalogo-vallados"
        className="scroll-mt-8 bg-gray-50 px-6 py-16"
      >

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-600">
            Catálogo de productos BOA
          </p>

          <h2
            id="catalogo-vallados"
            className="mt-3 text-center text-4xl font-black md:text-5xl"
          >
            Catálogo de vallas metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Descubre nuestros {modelos.length} modelos
            de catálogo y consulta sus características
            y fichas individuales.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {modelos.map((modelo) => (
              <article
                key={modelo.enlace}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
              >

                <Link
                  href={modelo.enlace}
                  className="group block"
                >

                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">

                    <img
                      src={modelo.imagen}
                      alt={`Vallado metálico modelo ${modelo.nombre} de BOA Estructuras`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                  </div>

                </Link>

                <div className="flex flex-grow flex-col p-7">

                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
                    Referencia de catálogo
                  </span>

                  <h3 className="mt-2 text-3xl font-black">
                    {modelo.nombre}
                  </h3>

                  <div className="mt-4 h-[3px] w-10 rounded-full bg-green-600" />

                  <p className="mt-5 flex-grow leading-relaxed text-gray-600">
                    {modelo.descripcion}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">

                    <Link
                      href={modelo.enlace}
                      className="rounded-lg bg-[#092234] px-6 py-3 font-bold text-white transition hover:bg-blue-900"
                    >
                      Ver modelo →
                    </Link>

                    <a
                      href={whatsapp(
                        `Hola, quiero información y presupuesto del vallado metálico ${modelo.nombre} de BOA Estructuras.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Solicitar presupuesto del vallado ${modelo.nombre} por WhatsApp`}
                      className="rounded-lg bg-green-600 px-5 py-3 font-bold text-white transition hover:bg-green-700"
                    >
                      Presupuesto
                    </a>

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* PERSONALIZACION */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-3xl font-black md:text-4xl">
            Fabricamos tu cerramiento a medida
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/80">
            Estudiamos cada proyecto teniendo en cuenta
            los metros lineales, altura, ubicación,
            materiales, acabados, sistemas de fijación
            y necesidades de acceso.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Alturas personalizadas",
              "Vallados galvanizados",
              "Diferentes colores RAL",
              "Malla y barrotes metálicos",
              "Puertas peatonales",
              "Puertas correderas",
              "Instalación sobre muro",
              "Instalación sobre terreno",
            ].map((texto) => (
              <div
                key={texto}
                className="rounded-xl border border-white/20 p-7 text-center font-bold"
              >
                {texto}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* VALLADOS RESIDENCIALES */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/vallados-horizontales.png"
              alt="Diseño de vallado de lamas horizontales para chalet y jardín"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Viviendas y parcelas
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Vallados metálicos para chalets, jardines y parcelas
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos vallas metálicas para
              viviendas unifamiliares, chalets,
              jardines, terrazas y urbanizaciones.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Ofrecemos diseños modernos de lamas
              horizontales y verticales, vallados
              decorativos y modelos de estilo clásico.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Podemos combinar el cerramiento
              con puertas peatonales, batientes
              y correderas del mismo diseño y acabado.
            </p>

            <Link
              href="/carpinteria-metalica/puertas"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Ver puertas metálicas →
            </Link>

          </div>

        </div>
      </section>

      {/* VALLADOS INDUSTRIALES */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Soluciones profesionales
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Cerramientos industriales y vallados perimetrales
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Desarrollamos soluciones de cerramiento
              para naves industriales, almacenes,
              recintos empresariales, instalaciones
              logísticas y terrenos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Trabajamos con vallados de acero
              galvanizado, malla electrosoldada,
              simple torsión y estructuras metálicas
              adaptadas a cada instalación.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos proyectos de diferentes
              dimensiones, incluyendo sistemas de acceso,
              puertas de grandes dimensiones
              y cerramientos perimetrales completos.
            </p>

            <a
              href="#contacto"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Consultar proyecto industrial →
            </a>

          </div>

          <div>

            <img
              src="/fotos/inicio/vallados-industriales.png"
              alt="Diseño de vallado industrial de acero galvanizado"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

        </div>
      </section>

      {/* CERRAMIENTOS DEPORTIVOS */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/vallados-deportivos.png"
              alt="Diseño de cerramiento metálico para pista polideportiva"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Equipamiento deportivo
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Vallados para pistas deportivas y polideportivos
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos cerramientos metálicos para
              pistas de fútbol, baloncesto, instalaciones
              multideportivas, colegios y polideportivos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos soluciones mediante bastidores
              metálicos, mallas, postes y estructuras
              adaptadas a las dimensiones y necesidades
              de cada instalación deportiva.
            </p>

            <Link
              href="/cerramientos/deportivos"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Ver cerramientos deportivos →
            </Link>

          </div>

        </div>
      </section>

      {/* PROYECTO REAL */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/proyectos/polideportivo-castellar-oliveral/uno.jpeg"
              alt="Trabajo de vallado metálico realizado por BOA Estructuras en el Polideportivo Castellar-Oliveral"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />

            <p className="mt-3 text-xs text-white/70">
              Fotografía de proyecto realizado
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-400">
              Proyecto realizado
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Polideportivo Castellar-Oliveral
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-white/80">
              Trabajo de vallado metálico realizado
              por BOA Estructuras en las instalaciones
              del Polideportivo Castellar-Oliveral,
              en Valencia.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Descubre las fotografías reales
              del proyecto y algunos de los trabajos
              de carpintería metálica que hemos realizado.
            </p>

            <Link
              href="/proyectos/polideportivo-castellar-oliveral"
              className="mt-8 inline-block rounded-lg bg-green-600 px-7 py-4 font-bold transition hover:bg-green-700"
            >
              Ver proyecto realizado →
            </Link>

            <Link
              href="/proyectos"
              className="ml-0 mt-5 block font-semibold text-white/90 sm:ml-5 sm:inline-block"
            >
              Todos los proyectos →
            </Link>

          </div>

        </div>
      </section>

      {/* CLIENTES PROFESIONALES */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-600">
          Fabricación profesional
        </p>

        <h2 className="mt-4 text-center text-4xl font-black">
          Vallados para constructoras y ayuntamientos
        </h2>

        <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

        <p className="mx-auto mt-6 max-w-4xl text-center text-lg leading-relaxed text-gray-600">
          Trabajamos en proyectos de carpintería
          metálica destinados a obras públicas,
          instalaciones deportivas, centros educativos,
          espacios urbanos y equipamientos municipales.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            [
              "Constructoras",
              "Fabricación bajo plano y soluciones adaptadas a cada obra.",
            ],
            [
              "Ayuntamientos",
              "Vallados y cerramientos para espacios públicos y equipamientos municipales.",
            ],
            [
              "Empresas",
              "Cerramientos industriales y soluciones de delimitación perimetral.",
            ],
            [
              "Particulares",
              "Vallas y puertas personalizadas para viviendas y parcelas.",
            ],
          ].map(([titulo, descripcion]) => (
            <article
              key={titulo}
              className="rounded-xl border border-gray-200 bg-gray-50 p-7"
            >

              <h3 className="text-xl font-black">
                {titulo}
              </h3>

              <p className="mt-4 leading-relaxed text-gray-600">
                {descripcion}
              </p>

            </article>
          ))}

        </div>
      </section>

      {/* PROCESO DE TRABAJO */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-center text-3xl font-black md:text-4xl">
            Del presupuesto a la instalación
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                "01",
                "Estudio del proyecto",
                "Revisamos medidas, planos, alturas y características de la instalación.",
              ],
              [
                "02",
                "Presupuesto personalizado",
                "Valoramos materiales, fabricación, acabados y montaje.",
              ],
              [
                "03",
                "Fabricación",
                "Preparamos los elementos metálicos según el diseño acordado.",
              ],
              [
                "04",
                "Entrega e instalación",
                "Organizamos el suministro y montaje según el alcance contratado.",
              ],
            ].map(([numero, titulo, texto]) => (
              <article
                key={numero}
                className="rounded-xl border border-gray-200 bg-white p-7"
              >

                <span className="text-4xl font-black text-green-600">
                  {numero}
                </span>

                <h3 className="mt-4 text-xl font-black">
                  {titulo}
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  {texto}
                </p>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* OTROS SERVICIOS */}

      <section className="bg-white px-6 py-14">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-center text-3xl font-black">
            Otros trabajos de carpintería metálica
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              [
                "Rejas metálicas",
                "/carpinteria-metalica/rejas",
              ],
              [
                "Puertas metálicas",
                "/carpinteria-metalica/puertas",
              ],
              [
                "Escaleras metálicas",
                "/carpinteria-metalica/escaleras",
              ],
              [
                "Estructuras metálicas",
                "/carpinteria-metalica/estructuras",
              ],
              [
                "Barandillas metálicas",
                "/cerramientos/barandillas",
              ],
              [
                "Cerramientos deportivos",
                "/cerramientos/deportivos",
              ],
            ].map(([titulo, enlace]) => (
              <Link
                key={titulo}
                href={enlace}
                className="rounded-xl border border-gray-200 bg-white p-7 text-center font-bold transition hover:border-green-600 hover:text-green-700"
              >
                {titulo} →
              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section className="mx-auto max-w-5xl px-6 py-16">

        <h2 className="mb-10 text-center text-3xl font-black md:text-4xl">
          Preguntas frecuentes sobre vallados metálicos
        </h2>

        <div className="space-y-4">

          {preguntas.map((item) => (
            <details
              key={item.pregunta}
              className="rounded-xl border border-gray-200 bg-gray-50 p-6"
            >

              <summary className="cursor-pointer text-lg font-bold">
                {item.pregunta}
              </summary>

              <p className="mt-4 leading-relaxed text-gray-600">
                {item.respuesta}
              </p>

            </details>
          ))}

        </div>
      </section>

      {/* CONTACTO */}

      <section
        id="contacto"
        className="scroll-mt-8 bg-[#092234] px-6 py-16 text-center text-white"
      >

        <h2 className="text-4xl font-black md:text-5xl">
          ¿Necesitas instalar un vallado metálico?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Envíanos los metros lineales, altura,
          fotografías, planos o el diseño de vallado
          que necesitas. Estudiaremos tu proyecto
          y prepararemos un presupuesto personalizado.
        </p>

        <a
          href={whatsapp(
            "Hola, quiero solicitar presupuesto de fabricación e instalación de un vallado metálico. Os puedo indicar los metros lineales, altura y tipo de vallado."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-lg bg-green-600 px-8 py-4 font-bold transition hover:bg-green-700"
        >
          Solicitar presupuesto por WhatsApp →
        </a>

        <p className="mt-6">
          <a href="tel:+34676208656">
            676 208 656
          </a>
        </p>

        <p className="mt-3">
          <a href="mailto:administracion@boaestructuras.es">
            administracion@boaestructuras.es
          </a>
        </p>

      </section>

      {/* FOOTER */}

      <footer className="bg-[#061725] px-6 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BOA Estructuras · Valencia, España
      </footer>

    </main>
  );
}
