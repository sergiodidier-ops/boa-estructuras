
import type { Metadata } from "next";
import Link from "next/link";

const baseUrl = "https://www.boaestructuras.es";
const telefono = "34676208656";

export const metadata: Metadata = {
  title:
    "Fabricantes de Parques Infantiles en Valencia | BOA Estructuras",
  description:
    "Diseño, fabricación e instalación de parques infantiles en Valencia. Parques metálicos, de madera, robinia, columpios y muelles para ayuntamientos, colegios y espacios públicos.",
  alternates: {
    canonical: `${baseUrl}/parques-infantiles`,
  },
  openGraph: {
    title: "Parques Infantiles | BOA Estructuras",
    description:
      "Diseñamos diversión. Fabricamos sonrisas. Descubre nuestros parques infantiles y equipamientos de juego.",
    url: `${baseUrl}/parques-infantiles`,
    siteName: "BOA Estructuras",
    type: "website",
    locale: "es_ES",
    images: [
      `${baseUrl}/fotos/inicio/parques-infantiles.png`,
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const categorias = [
  {
    nombre: "Parques Infantiles Metálicos",
    subtitulo: "Serie Metal",
    descripcion:
      "Conjuntos de juego infantiles con estructuras metálicas, plataformas, toboganes y diferentes elementos de actividad.",
    imagen: "/fotos/metal/mod-ksa-roco/portada.png",
    enlace: "/parques-infantiles/metal",
    fondo: "#E5F0FC",
    color: "#2563EB",
    numero: "01",
  },
  {
    nombre: "Parques Infantiles de Madera",
    subtitulo: "Serie Madera",
    descripcion:
      "Parques infantiles con estructuras de madera y múltiples configuraciones para colegios, jardines y espacios públicos.",
    imagen: "/fotos/madera/mod-kdiz/portada.png",
    enlace: "/parques-infantiles/madera",
    fondo: "#FFF2D6",
    color: "#B7791F",
    numero: "02",
  },
  {
    nombre: "Parques Infantiles de Robinia",
    subtitulo: "Serie Robinia",
    descripcion:
      "Juegos infantiles de madera de robinia con diseños naturales para parques, colegios y entornos recreativos.",
    imagen: "/fotos/robinia/mod-rbn01/portada.png",
    enlace: "/parques-infantiles/robinia",
    fondo: "#E4F3E4",
    color: "#15803D",
    numero: "03",
  },
  {
    nombre: "Jugar es Crecer",
    subtitulo: "Serie Jugar es Crecer",
    descripcion:
      "Conjuntos de juego infantiles con diferentes diseños, plataformas y actividades para espacios de juego.",
    imagen: "/fotos/jugar-es-crecer/mod-castano/portada.png",
    enlace: "/parques-infantiles/jugar-es-crecer",
    fondo: "#FCE8E3",
    color: "#C2410C",
    numero: "04",
  },
  {
    nombre: "Juegos Independientes",
    subtitulo: "Columpios y Muelles",
    descripcion:
      "Catálogo de columpios, balancines, muelles y juegos infantiles independientes para completar parques.",
    imagen: "/fotos/independiente/columpios/col-metal-duo/portada.png",
    enlace: "/parques-infantiles/independiente",
    fondo: "#EEE8FA",
    color: "#7C3AED",
    numero: "05",
  },
];

function whatsapp(mensaje: string) {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}

export default function ParquesInfantilesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Parques Infantiles | BOA Estructuras",
    url: `${baseUrl}/parques-infantiles`,
    description:
      "Catálogo de parques infantiles y equipamiento de juego fabricado por BOA Estructuras.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categorias.length,
      itemListElement: categorias.map((categoria, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: categoria.nombre,
        url: `${baseUrl}${categoria.enlace}`,
      })),
    },
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#10243b]">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <style>{`
        @keyframes boaEntrada {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes boaFlotar {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .boa-entrada {
          animation: boaEntrada 0.8s ease-out both;
        }

        .boa-flotar {
          animation: boaFlotar 7s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .boa-entrada,
          .boa-flotar {
            animation: none !important;
          }
        }
      `}</style>

      {/* MENU PRINCIPAL */}

      <header className="bg-[#092234] text-white">

        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-5 px-6 py-4">

          <Link href="/">
            <img
              src="/fotos/inicio/logo-boa.png"
              alt="BOA Estructuras"
              className="h-20 w-24 object-contain mix-blend-screen"
              style={{ filter: "grayscale(1) contrast(3)" }}
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap gap-6 text-sm font-semibold"
          >
            <Link href="/">Inicio</Link>

            <Link href="/carpinteria-metalica">
              Carpintería metálica
            </Link>

            <Link
              href="/parques-infantiles"
              className="text-green-400"
            >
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
            className="rounded-lg bg-green-600 px-6 py-3 font-bold transition hover:bg-green-700"
          >
            WhatsApp · 676 208 656
          </a>

        </div>

      </header>

      {/* PORTADA PRINCIPAL */}

      <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-[#092234] text-white">

        <img
          src="/fotos/inicio/parques-infantiles.png"
          alt="Propuesta de parque infantil de madera de robinia en un espacio recreativo"
          className="absolute inset-0 h-full w-full object-cover object-[center_55%]"
          fetchPriority="high"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#081d30]/95 via-[#081d30]/55 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-20 md:px-12">

          <nav
            aria-label="Ruta de navegación"
            className="mb-8 text-sm text-white/80"
          >
            <Link href="/">Inicio</Link>
            {" / Parques infantiles"}
          </nav>

          <p className="boa-entrada mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Diseño · Fabricación · Diversión
          </p>

          <h1 className="boa-entrada max-w-5xl text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            DISEÑAMOS
            <br />
            DIVERSIÓN.
            <br />
            <span className="text-green-400">
              FABRICAMOS
              <br />
              SONRISAS.
            </span>
          </h1>

          <h2 className="mt-7 text-xl font-bold md:text-3xl">
            Fabricantes de parques infantiles
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
            Transformamos espacios públicos llenándolos
            de vida, seguridad y diversión.
            Diseñamos y fabricamos espacios donde
            los niños pueden imaginar, jugar y crecer.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#catalogo"
              className="rounded-full bg-green-600 px-8 py-4 font-bold transition hover:bg-green-700"
            >
              Descubre nuestros parques →
            </a>

            <a
              href="#contacto"
              className="rounded-full border border-white px-8 py-4 font-bold transition hover:bg-white hover:text-[#092234]"
            >
              Solicitar presupuesto
            </a>

          </div>

          <p className="mt-5 text-xs text-white/80">
            Render ilustrativo
          </p>

        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute bottom-[-1px] left-0 h-12 w-full md:h-20"
        >
          <path
            fill="#ffffff"
            d="M0,45 C240,100 480,0 720,45 C960,90 1200,0 1440,45 L1440,90 L0,90 Z"
          />
        </svg>

      </section>

      {/* PRESENTACION */}

      <section className="relative overflow-hidden px-6 py-20">

        <div
          aria-hidden="true"
          className="boa-flotar pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-yellow-100 opacity-70"
        />

        <div
          aria-hidden="true"
          className="boa-flotar pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-green-100 opacity-70"
        />

        <div className="relative mx-auto max-w-5xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-green-700">
            Mucho más que jugar
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
            Creamos espacios
            <br />
            <span className="text-green-700">
              para crecer.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-gray-600">
            En BOA Estructuras diseñamos y fabricamos
            parques infantiles para ayuntamientos,
            colegios, urbanizaciones y espacios públicos.
            Desarrollamos diferentes colecciones de juegos
            para crear entornos de diversión,
            aprendizaje y actividad física.
          </p>

          <div className="mx-auto mt-8 flex justify-center gap-3">

            {[
              "#3B82F6",
              "#FACC15",
              "#22C55E",
              "#FB923C",
              "#A78BFA",
            ].map((color) => (
              <span
                key={color}
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: color }}
              />
            ))}

          </div>

        </div>

      </section>

      {/* CATEGORIAS DEL CATALOGO */}

      <section
        id="catalogo"
        aria-labelledby="catalogo-titulo"
        className="relative scroll-mt-8 overflow-hidden bg-[#F5F9FC] px-6 py-20"
      >

        {/* FORMAS DECORATIVAS */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full border-[35px] border-blue-100"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-20 h-80 w-80 rotate-12 rounded-[80px] bg-yellow-100 opacity-50"
        />

        <div className="relative mx-auto max-w-[1500px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-700">
            Descubre nuestras colecciones
          </p>

          <h2
            id="catalogo-titulo"
            className="mt-4 text-center text-4xl font-black md:text-5xl"
          >
            Un mundo de posibilidades
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Cinco colecciones de parques infantiles
            y juegos para diferentes espacios,
            edades y necesidades.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-6">

            {categorias.map((categoria, index) => (
              <article
                key={categoria.enlace}
                className={`boa-entrada group flex flex-col overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl motion-reduce:transform-none lg:col-span-2 ${
                  index === 3 ? "lg:col-start-2" : ""
                }`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >

                <Link
                  href={categoria.enlace}
                  className="relative block"
                >

                  <div
                    className="relative flex aspect-[4/3] items-center justify-center overflow-hidden p-7"
                    style={{
                      backgroundColor: categoria.fondo,
                    }}
                  >

                    <div className="absolute right-4 top-4 h-20 w-20 rounded-full bg-white/40" />

                    <span
                      className="absolute left-5 top-5 text-5xl font-black opacity-20"
                      style={{ color: categoria.color }}
                    >
                      {categoria.numero}
                    </span>

                    <img
                      src={categoria.imagen}
                      alt={`${categoria.nombre} de BOA Estructuras`}
                      loading="lazy"
                      decoding="async"
                      className="relative z-10 h-full w-full object-contain mix-blend-multiply transition duration-700 group-hover:scale-110 motion-reduce:transform-none"
                    />

                  </div>

                </Link>

                <div className="flex flex-grow flex-col p-7">

                  <span
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: categoria.color }}
                  >
                    {categoria.subtitulo}
                  </span>

                  <h3 className="mt-3 text-2xl font-black">
                    {categoria.nombre}
                  </h3>

                  <div
                    className="mt-4 h-1 w-12 rounded-full"
                    style={{
                      backgroundColor: categoria.color,
                    }}
                  />

                  <p className="mt-5 flex-grow leading-relaxed text-gray-600">
                    {categoria.descripcion}
                  </p>

                  <Link
                    href={categoria.enlace}
                    className="mt-7 flex items-center justify-between rounded-full bg-[#092234] px-6 py-4 font-bold text-white transition hover:bg-green-700"
                  >
                    Ver colección
                    <span aria-hidden="true">→</span>
                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* VALORES BOA */}

      <section className="relative overflow-hidden bg-[#092234] px-6 py-20 text-white">

        <div className="mx-auto max-w-[1500px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-400">
            Nuestro compromiso
          </p>

          <h2 className="mt-4 text-center text-4xl font-black md:text-5xl">
            Jugar es crecer
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-white/80">
            Diseñamos espacios pensando en la infancia,
            el entorno y las necesidades de cada proyecto.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                numero: "01",
                titulo: "Diseño",
                texto:
                  "Espacios de juego con diferentes formas, colores y actividades.",
                color: "#60A5FA",
              },
              {
                numero: "02",
                titulo: "Diversión",
                texto:
                  "Juegos que fomentan la imaginación y la actividad física.",
                color: "#FACC15",
              },
              {
                numero: "03",
                titulo: "Seguridad",
                texto:
                  "Estudiamos los requisitos de seguridad y normativa de cada instalación.",
                color: "#4ADE80",
              },
              {
                numero: "04",
                titulo: "Fabricación",
                texto:
                  "Diferentes materiales y configuraciones adaptadas al proyecto.",
                color: "#C4B5FD",
              },
            ].map((item) => (
              <article
                key={item.numero}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
              >

                <span
                  className="text-5xl font-black"
                  style={{ color: item.color }}
                >
                  {item.numero}
                </span>

                <h3 className="mt-5 text-2xl font-black">
                  {item.titulo}
                </h3>

                <p className="mt-4 leading-relaxed text-white/75">
                  {item.texto}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* FABRICACION PROPIA */}

      <section className="mx-auto max-w-[1500px] px-6 py-20">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-700">
              Fabricación propia
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Fabricantes de parques infantiles en Valencia
            </h2>

            <div className="mt-6 h-1 w-16 rounded-full bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-600">
              En BOA Estructuras fabricamos equipamiento
              infantil con diferentes materiales,
              diseños y configuraciones.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Nuestro catálogo incluye conjuntos multijuego,
              estructuras metálicas, juegos de madera,
              robinia, columpios y muelles para
              diferentes espacios infantiles.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Estudiamos cada proyecto en función del espacio,
              las edades previstas, las dimensiones,
              el presupuesto y los requisitos de seguridad
              aplicables.
            </p>

            <a
              href="#contacto"
              className="mt-8 inline-block rounded-full bg-green-700 px-8 py-4 font-bold text-white transition hover:bg-green-800"
            >
              Cuéntanos tu proyecto →
            </a>

          </div>

          <div className="relative">

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 h-40 w-40 rounded-full bg-yellow-200"
            />

            <img
              src="/fotos/inicio/parques-infantiles.png"
              alt="Propuesta de parque infantil en un entorno natural"
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-[35px] object-cover"
            />

            <p className="relative mt-3 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

        </div>

      </section>

      {/* CLIENTES */}

      <section className="bg-[#EFF8EF] px-6 py-20">

        <div className="mx-auto max-w-[1500px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-700">
            Espacios para todos
          </p>

          <h2 className="mt-4 text-center text-4xl font-black md:text-5xl">
            Parques infantiles para cada proyecto
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                titulo: "Ayuntamientos",
                texto:
                  "Parques municipales, plazas y espacios públicos.",
                color: "#DBEAFE",
              },
              {
                titulo: "Colegios",
                texto:
                  "Zonas de juego para centros educativos y patios escolares.",
                color: "#FEF3C7",
              },
              {
                titulo: "Urbanizaciones",
                texto:
                  "Equipamiento infantil para residenciales y comunidades.",
                color: "#DCFCE7",
              },
              {
                titulo: "Constructoras",
                texto:
                  "Soluciones de equipamiento infantil para nuevos proyectos.",
                color: "#F3E8FF",
              },
            ].map((item) => (
              <article
                key={item.titulo}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none"
              >

                <div
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: item.color,
                  }}
                >

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 48"
                    className="h-9 w-9"
                    fill="none"
                    stroke="#092234"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 39V19L24 7l17 12v20" />
                    <path d="M4 39h40M19 39V25h10v14M14 19h3M31 19h3" />
                  </svg>

                </div>

                <h3 className="text-2xl font-black">
                  {item.titulo}
                </h3>

                <p className="mt-4 leading-relaxed text-gray-600">
                  {item.texto}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* PROYECTOS REALES */}

      <section className="mx-auto max-w-[1500px] px-6 py-20">

        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-green-700">
          De la idea a la realidad
        </p>

        <h2 className="mt-4 text-center text-4xl font-black md:text-5xl">
          Nuestros parques, nuestros proyectos
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
          Descubre algunos de los trabajos realizados
          por BOA Estructuras.
        </p>

        <div className="mt-12 grid gap-7 md:grid-cols-2">

          {[
            {
              nombre: "CEIP Montserrat",
              imagen: "/fotos/proyectos/ceip-Montserrat/balancin.JPG",
              enlace: "/proyectos/ceip-montserrat",
            },
            {
              nombre: "Casa Robinia",
              imagen: "/fotos/proyectos/casa-robinia/uno.jpeg",
              enlace: "/proyectos/casa-robinia",
            },
          ].map((proyecto) => (
            <Link
              key={proyecto.enlace}
              href={proyecto.enlace}
              className="group relative flex min-h-[340px] items-end overflow-hidden rounded-[30px] bg-[#092234] text-white"
            >

              <img
                src={proyecto.imagen}
                alt={`Proyecto ${proyecto.nombre} realizado por BOA Estructuras`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transform-none"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#092234]/95 via-transparent to-transparent" />

              <div className="relative z-10 w-full p-8">

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-400">
                  Proyecto realizado
                </p>

                <h3 className="mt-3 text-3xl font-black">
                  {proyecto.nombre}
                </h3>

                <p className="mt-4 font-bold">
                  Ver proyecto →
                </p>

              </div>

            </Link>
          ))}

        </div>

        <div className="mt-10 text-center">

          <Link
            href="/proyectos"
            className="inline-block rounded-full border-2 border-[#092234] px-8 py-4 font-bold transition hover:bg-[#092234] hover:text-white"
          >
            Ver todos nuestros proyectos →
          </Link>

        </div>

      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-4xl">

          <h2 className="mb-10 text-center text-3xl font-black md:text-4xl">
            Preguntas frecuentes
          </h2>

          <div className="space-y-4">

            {[
              [
                "¿Fabricáis parques infantiles a medida?",
                "Estudiamos diferentes diseños, dimensiones y configuraciones según las necesidades de cada proyecto.",
              ],
              [
                "¿Qué materiales utilizáis?",
                "Disponemos de colecciones de parques infantiles metálicos, de madera y madera de robinia, además de diferentes juegos independientes.",
              ],
              [
                "¿Trabajáis para ayuntamientos y colegios?",
                "Sí. Desarrollamos proyectos de equipamiento infantil para ayuntamientos, centros educativos, constructoras y comunidades.",
              ],
              [
                "¿Tenéis en cuenta la normativa de seguridad?",
                "Estudiamos los requisitos aplicables a cada equipamiento e instalación, incluyendo la normativa UNE-EN 1176 cuando corresponde.",
              ],
              [
                "¿Cómo puedo solicitar presupuesto?",
                "Puedes enviarnos las dimensiones del espacio, fotografías, modelos de interés y características del proyecto para preparar una valoración personalizada.",
              ],
            ].map(([pregunta, respuesta]) => (
              <details
                key={pregunta}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >

                <summary className="cursor-pointer text-lg font-bold">
                  {pregunta}
                </summary>

                <p className="mt-4 leading-relaxed text-gray-600">
                  {respuesta}
                </p>

              </details>
            ))}

          </div>

        </div>

      </section>

      {/* CONTACTO */}

      <section
        id="contacto"
        className="relative scroll-mt-8 overflow-hidden bg-[#092234] px-6 py-20 text-center text-white"
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-green-500/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-blue-500/10"
        />

        <div className="relative mx-auto max-w-5xl">

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Hagamos realidad tu proyecto
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-6xl">
            ¿Creamos algo divertido?
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-white/80">
            Cuéntanos qué espacio quieres transformar.
            En BOA Estructuras estudiaremos tu proyecto
            de parque infantil y prepararemos
            un presupuesto personalizado.
          </p>

          <a
            href={whatsapp(
              "Hola, quiero solicitar presupuesto de parques infantiles de BOA Estructuras."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-green-600 px-9 py-5 font-bold transition hover:bg-green-700"
          >
            Solicitar presupuesto por WhatsApp →
          </a>

          <p className="mt-7">
            <a href="tel:+34676208656">
              676 208 656
            </a>
          </p>

          <p className="mt-3 break-all">
            <a href="mailto:administracion@boaestructuras.es">
              administracion@boaestructuras.es
            </a>
          </p>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="bg-[#061725] px-6 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BOA Estructuras · Valencia, España
      </footer>

    </main>
  );
}
