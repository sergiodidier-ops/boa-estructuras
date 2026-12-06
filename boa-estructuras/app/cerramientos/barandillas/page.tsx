
import type { Metadata } from "next";
import Link from "next/link";

const baseUrl = "https://www.boaestructuras.es";
const telefono = "34676208656";

export const metadata: Metadata = {
  title:
    "Fabricación de Barandillas Metálicas a Medida en Valencia | BOA Estructuras",
  description:
    "Fabricantes de barandillas metálicas en Valencia. Barandillas de hierro, acero inoxidable, cristal, forja, decorativas, para escaleras, balcones y espacios urbanos. Fabricación e instalación a medida.",
  alternates: {
    canonical: `${baseUrl}/cerramientos/barandillas`,
  },
  openGraph: {
    title: "Barandillas Metálicas a Medida | BOA Estructuras",
    description:
      "Diseño, fabricación e instalación de barandillas metálicas para viviendas, empresas, constructoras y ayuntamientos.",
    url: `${baseUrl}/cerramientos/barandillas`,
    siteName: "BOA Estructuras",
    images: [
      `${baseUrl}/fotos/inicio/barandillas-metalicas.png`,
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
    nombre: "Barandillas metálicas",
    imagen: "/fotos/inicio/barandillas-metalicas.png",
    descripcion:
      "Fabricación de barandillas de hierro y acero para balcones, terrazas, viviendas y edificios. Diseños modernos con barrotes horizontales o verticales y acabados personalizados.",
  },
  {
    nombre: "Barandillas de acero inoxidable",
    imagen: "/fotos/inicio/barandillas-inox.png",
    descripcion:
      "Barandillas de acero inoxidable con diferentes configuraciones, incluyendo diseños tubulares y combinaciones con vidrio de seguridad para interiores y exteriores.",
  },
  {
    nombre: "Barandillas de forja clásica",
    imagen: "/fotos/inicio/barandillas-forja.png",
    descripcion:
      "Barandillas de estilo tradicional con barrotes ornamentales, volutas y detalles decorativos. Diseños personalizados para balcones, terrazas y viviendas.",
  },
  {
    nombre: "Barandillas decorativas",
    imagen: "/fotos/inicio/barandillas-decorativas.png",
    descripcion:
      "Barandillas metálicas con diseños geométricos, chapas decorativas y motivos personalizados, adaptadas al estilo arquitectónico de cada proyecto.",
  },
  {
    nombre: "Barandillas para escaleras",
    imagen: "/fotos/inicio/barandillas-escaleras.png",
    descripcion:
      "Fabricación de barandillas y pasamanos metálicos para escaleras interiores, exteriores, edificios, viviendas e instalaciones industriales.",
  },
  {
    nombre: "Barandillas urbanas y de protección",
    imagen: "/fotos/inicio/barandillas-urbanas.png",
    descripcion:
      "Barandillas metálicas para calles, colegios, zonas peatonales, espacios públicos y proyectos de obra civil, adaptadas a los requisitos técnicos de cada instalación.",
  },
];

const modelos = [
  {
    nombre: "BOA137",
    descripcion:
      "Barandilla metálica de seguridad para puentes, viaductos y pasos elevados.",
    imagen: "/fotos/cerramientos/barandillas/boa137/portada.jpg",
    enlace: "/cerramientos/barandillas/boa137",
  },
  {
    nombre: "BOA138",
    descripcion:
      "Barandilla urbana metálica con panel de retícula, resistente y de estética moderna.",
    imagen: "/fotos/cerramientos/barandillas/boa138/portada.jpg",
    enlace: "/cerramientos/barandillas/boa138",
  },
  {
    nombre: "BOA139",
    descripcion:
      "Barandilla urbana peatonal de barrotes verticales para calles, colegios y zonas de paso.",
    imagen: "/fotos/cerramientos/barandillas/boa139/portada.jpg",
    enlace: "/cerramientos/barandillas/boa139",
  },
  {
    nombre: "BOA140",
    descripcion:
      "Barandilla urbana recta de acero galvanizado para protección y canalización peatonal.",
    imagen: "/fotos/cerramientos/barandillas/boa140/portada.jpg",
    enlace: "/cerramientos/barandillas/boa140",
  },
];

const preguntas = [
  {
    pregunta: "¿Fabricáis barandillas metálicas a medida?",
    respuesta:
      "Sí. En BOA Estructuras fabricamos barandillas adaptadas a las dimensiones, diseños y requisitos técnicos de cada proyecto.",
  },
  {
    pregunta: "¿Fabricáis barandillas para balcones y terrazas?",
    respuesta:
      "Sí. Desarrollamos barandillas metálicas para balcones, terrazas, viviendas, comunidades de propietarios y edificios.",
  },
  {
    pregunta: "¿Fabricáis barandillas de acero inoxidable?",
    respuesta:
      "Sí. Estudiamos proyectos de barandillas de acero inoxidable, incluyendo diseños tubulares y combinaciones con vidrio de seguridad.",
  },
  {
    pregunta: "¿Puedo elegir un diseño personalizado?",
    respuesta:
      "Sí. Podemos estudiar fotografías, dibujos, planos y referencias para fabricar una barandilla adaptada al estilo de cada proyecto.",
  },
  {
    pregunta: "¿Fabricáis barandillas para escaleras?",
    respuesta:
      "Sí. Fabricamos barandillas y pasamanos metálicos para escaleras interiores, exteriores e instalaciones industriales.",
  },
  {
    pregunta: "¿Qué acabados podéis ofrecer?",
    respuesta:
      "Estudiamos diferentes acabados, incluyendo pintura, galvanizado y acero inoxidable, según las características y ubicación de la instalación.",
  },
  {
    pregunta: "¿Trabajáis para constructoras y ayuntamientos?",
    respuesta:
      "Sí. Desarrollamos trabajos de carpintería metálica para constructoras, empresas, administraciones públicas y proyectos de obra civil.",
  },
  {
    pregunta: "¿Cuánto cuesta una barandilla por metro lineal?",
    respuesta:
      "El precio depende del diseño, materiales, altura, longitud, acabados, sistemas de anclaje y condiciones de instalación. Elaboramos presupuestos personalizados.",
  },
  {
    pregunta: "¿Realizáis instalaciones en Valencia?",
    respuesta:
      "Realizamos trabajos de fabricación e instalación de carpintería metálica en Valencia y estudiamos proyectos en otras localidades.",
  },
];

function whatsapp(mensaje: string) {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}

export default function BarandillasPage() {
  const catalogoSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Fabricantes de Barandillas Metálicas en Valencia",
    description:
      "Fabricación y catálogo de barandillas metálicas para viviendas, espacios públicos, zonas peatonales, puentes y proyectos de construcción.",
    url: `${baseUrl}/cerramientos/barandillas`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: modelos.length,
      itemListElement: modelos.map((modelo, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Barandilla metálica ${modelo.nombre}`,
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
          src="/fotos/inicio/barandillas-metalicas.png"
          alt="Diseño de barandilla metálica moderna en gris antracita para balcón"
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
            {" / Barandillas"}
          </nav>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Fabricación propia · Diseño a medida
          </p>

          <h1 className="max-w-4xl break-words text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            BARANDILLAS
            <br />
            METÁLICAS.
          </h1>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Fabricación a medida en Valencia
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Fabricamos barandillas de hierro,
            acero inoxidable y diseños personalizados
            para balcones, terrazas, escaleras,
            viviendas y espacios públicos.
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
              "Barandillas metálicas adaptadas a las necesidades de cada proyecto.",
            ],
            [
              "02",
              "Diseño personalizado",
              "Diferentes estilos, dimensiones y configuraciones.",
            ],
            [
              "03",
              "Materiales y acabados",
              "Acero, acero inoxidable, galvanizado, pintura y vidrio de seguridad.",
            ],
            [
              "04",
              "Fabricación e instalación",
              "Soluciones residenciales, industriales y urbanas.",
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

      {/* TIPOS DE BARANDILLAS */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em]">
            Diseño y fabricación
          </p>

          <h2 className="mt-3 text-center text-4xl font-black md:text-5xl">
            Tipos de barandillas metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Descubre nuestras propuestas de barandillas
            modernas, clásicas, decorativas y urbanas.
            Adaptamos cada diseño a las características
            y necesidades de tu proyecto.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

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
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />

                  <span className="absolute bottom-3 right-3 rounded bg-black/60 px-3 py-1 text-xs text-white">
                    Render ilustrativo
                  </span>

                </div>

                <div className="flex flex-grow flex-col p-7">

                  <h3 className="text-2xl font-black">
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
                    className="mt-6 self-start rounded-lg bg-[#092234] px-6 py-3 font-bold text-white transition hover:bg-green-700"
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
              Fabricantes de barandillas metálicas en Valencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              En BOA Estructuras fabricamos
              barandillas metálicas a medida para
              viviendas, comunidades de propietarios,
              constructoras, empresas y ayuntamientos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Trabajamos con perfiles de acero,
              estructuras tubulares, barrotes,
              pletinas, chapas y diferentes elementos
              metálicos adaptados a cada diseño.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos las dimensiones, alturas,
              geometrías, materiales, sistemas de
              anclaje y acabados, teniendo en cuenta
              los requisitos técnicos aplicables
              a cada instalación.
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
              src="/fotos/inicio/portada-industrial.png"
              alt="Imagen ilustrativa del proceso de fabricación de carpintería metálica"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Imagen ilustrativa
            </p>

          </div>

        </div>
      </section>

      {/* BARANDILLAS PARA VIVIENDAS */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/barandillas-metalicas.png"
              alt="Diseño de barandilla metálica para balcón de vivienda moderna"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Viviendas y edificios
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Barandillas para balcones y terrazas
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos barandillas metálicas
              para balcones, terrazas, chalets,
              viviendas unifamiliares y edificios
              residenciales.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos diseños modernos,
              clásicos y decorativos con diferentes
              configuraciones de barrotes, perfiles,
              chapas y acabados.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Adaptamos cada barandilla al estilo
              arquitectónico de la vivienda y a las
              necesidades de protección del espacio.
            </p>

            <a
              href="#contacto"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Solicitar presupuesto →
            </a>

          </div>

        </div>
      </section>

      {/* BARANDILLAS DE INOX */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Diseño y materiales
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Barandillas de acero inoxidable
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Desarrollamos propuestas de barandillas
              de acero inoxidable para viviendas,
              terrazas, oficinas, edificios y espacios
              arquitectónicos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos diseños con tubos redondos,
              perfiles cuadrados, pasamanos de inox
              y combinaciones con vidrio de seguridad.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Seleccionamos los materiales,
              acabados y sistemas de fijación
              en función del uso y las condiciones
              ambientales de cada instalación.
            </p>

            <a
              href={whatsapp(
                "Hola, quiero solicitar presupuesto de una barandilla de acero inoxidable."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Consultar presupuesto de inox →
            </a>

          </div>

          <div>

            <img
              src="/fotos/inicio/barandillas-inox.png"
              alt="Barandilla de acero inoxidable combinada con vidrio para terraza"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

        </div>
      </section>

      {/* PERSONALIZACION */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-3xl font-black md:text-4xl">
            Fabricamos tu barandilla a medida
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/80">
            Cada instalación requiere una solución
            diferente. Estudiamos el diseño,
            las dimensiones, los materiales,
            los acabados y los sistemas de anclaje
            para desarrollar una barandilla personalizada.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Dimensiones personalizadas",
              "Diseños modernos y clásicos",
              "Acero y acero inoxidable",
              "Colores y acabados RAL",
              "Galvanizado y pintura",
              "Elementos ornamentales",
              "Vidrio de seguridad",
              "Fabricación bajo plano",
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

      {/* BARANDILLAS PARA ESCALERAS */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/barandillas-escaleras.png"
              alt="Barandilla metálica negra para escalera interior de vivienda"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Interior y exterior
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Barandillas y pasamanos para escaleras
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos barandillas metálicas
              y pasamanos para escaleras interiores,
              exteriores, comunidades de propietarios,
              edificios y espacios industriales.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Adaptamos cada diseño a la inclinación,
              geometría y características de la escalera,
              estudiando las dimensiones y los sistemas
              de fijación adecuados.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              También podemos estudiar la fabricación
              de la estructura metálica de la escalera
              junto con su barandilla.
            </p>

            <Link
              href="/carpinteria-metalica/escaleras"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Ver escaleras metálicas →
            </Link>

          </div>

        </div>
      </section>

      {/* BARANDILLAS DECORATIVAS */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Diseño personalizado
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Barandillas de forja y diseños decorativos
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos barandillas de estilo
              tradicional y contemporáneo,
              combinando perfiles metálicos,
              elementos ornamentales y chapas
              decorativas.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos propuestas con diseños
              geométricos, volutas, barrotes
              ornamentales y diferentes elementos
              decorativos personalizados.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Podemos estudiar la fabricación
              a partir de fotografías, referencias
              o diseños facilitados por el cliente.
            </p>

            <a
              href="#contacto"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Solicitar diseño personalizado →
            </a>

          </div>

          <div>

            <img
              src="/fotos/inicio/barandillas-decorativas.png"
              alt="Diseño de barandilla metálica decorativa con motivos geométricos"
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
        aria-labelledby="catalogo-barandillas"
        className="scroll-mt-8 bg-white px-6 py-16"
      >

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-600">
            Catálogo de productos BOA
          </p>

          <h2
            id="catalogo-barandillas"
            className="mt-3 text-center text-4xl font-black md:text-5xl"
          >
            Catálogo de barandillas metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Descubre nuestros {modelos.length} modelos
            de catálogo, especialmente orientados
            a proyectos urbanos, zonas peatonales
            y obras públicas.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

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
                      alt={`Barandilla metálica modelo ${modelo.nombre} de BOA Estructuras`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                  </div>

                </Link>

                <div className="flex flex-grow flex-col p-6">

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
                      className="rounded-lg bg-[#092234] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
                    >
                      Ver modelo →
                    </Link>

                    <a
                      href={whatsapp(
                        `Hola, quiero información y presupuesto de la barandilla metálica ${modelo.nombre} de BOA Estructuras.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Solicitar presupuesto de la barandilla ${modelo.nombre} por WhatsApp`}
                      className="rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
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

      {/* BARANDILLAS URBANAS */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/barandillas-urbanas.png"
              alt="Diseño de barandilla urbana galvanizada para protección peatonal"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-3 text-xs text-white/70">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-400">
              Obra pública y equipamiento urbano
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Barandillas urbanas y de protección peatonal
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-white/80">
              Fabricamos barandillas metálicas
              para calles, colegios, zonas peatonales,
              parques, espacios públicos y proyectos
              de obra civil.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Trabajamos con estructuras de acero,
              perfiles tubulares, barrotes y diferentes
              configuraciones de delimitación y protección.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Estudiamos proyectos para puentes,
              pasos elevados y espacios con desniveles,
              teniendo en cuenta los requisitos de
              resistencia, altura, geometría, anclaje
              y normativa aplicable.
            </p>

            <a
              href="#contacto"
              className="mt-8 inline-block rounded-lg bg-green-600 px-7 py-4 font-bold transition hover:bg-green-700"
            >
              Consultar proyecto de obra pública →
            </a>

          </div>

        </div>
      </section>

      {/* CLIENTES PROFESIONALES */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-600">
          Fabricación profesional
        </p>

        <h2 className="mt-4 text-center text-4xl font-black">
          Barandillas para constructoras y ayuntamientos
        </h2>

        <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

        <p className="mx-auto mt-6 max-w-4xl text-center text-lg leading-relaxed text-gray-600">
          En BOA Estructuras desarrollamos soluciones
          de fabricación metálica para proyectos
          residenciales, industriales, equipamientos
          municipales y obras de construcción.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            [
              "Constructoras",
              "Fabricación de barandillas bajo plano, adaptadas a las especificaciones de cada obra.",
            ],
            [
              "Ayuntamientos",
              "Barandillas urbanas y elementos de delimitación y protección peatonal.",
            ],
            [
              "Empresas",
              "Soluciones metálicas para edificios, instalaciones industriales y zonas de trabajo.",
            ],
            [
              "Particulares",
              "Barandillas personalizadas para viviendas, balcones, terrazas y escaleras.",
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

      {/* PROCESO DE FABRICACION */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-center text-3xl font-black md:text-4xl">
            Del diseño a la instalación
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                "01",
                "Estudio del proyecto",
                "Revisamos medidas, planos, características y requisitos técnicos.",
              ],
              [
                "02",
                "Presupuesto personalizado",
                "Valoramos materiales, diseño, fabricación, acabados y montaje.",
              ],
              [
                "03",
                "Fabricación",
                "Fabricamos la barandilla según las especificaciones acordadas.",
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

      {/* PROYECTOS REALIZADOS */}

      <section className="mx-auto max-w-[1600px] px-6 py-16 text-center">

        <p className="text-xs font-bold uppercase tracking-[0.3em] text-green-600">
          Nuestros trabajos
        </p>

        <h2 className="mt-4 text-4xl font-black">
          Descubre nuestros proyectos realizados
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
          Conoce algunos de los trabajos de
          carpintería metálica, fabricación,
          cerramientos y equipamiento realizados
          por BOA Estructuras.
        </p>

        <Link
          href="/proyectos"
          className="mt-8 inline-block rounded-lg bg-[#092234] px-8 py-4 font-bold text-white transition hover:bg-green-700"
        >
          Ver proyectos realizados →
        </Link>

      </section>

      {/* OTROS SERVICIOS */}

      <section className="bg-gray-50 px-6 py-14">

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
                "Vallados metálicos",
                "/cerramientos/vallados",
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

          <div className="mt-8 text-center">
            <Link
              href="/cerramientos"
              className="font-semibold text-green-700 hover:underline"
            >
              Ver todos los cerramientos metálicos →
            </Link>
          </div>

        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section className="mx-auto max-w-5xl px-6 py-16">

        <h2 className="mb-10 text-center text-3xl font-black md:text-4xl">
          Preguntas frecuentes sobre barandillas metálicas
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
          ¿Necesitas una barandilla metálica a medida?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Envíanos las medidas, metros lineales,
          fotografías, planos o el diseño de barandilla
          que necesitas. Estudiaremos tu proyecto
          y prepararemos un presupuesto personalizado.
        </p>

        <a
          href={whatsapp(
            "Hola, quiero solicitar presupuesto de fabricación e instalación de una barandilla metálica a medida."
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
