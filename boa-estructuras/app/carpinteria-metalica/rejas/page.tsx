
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Fabricación de Rejas a Medida en Valencia | BOA Estructuras",
  description:
    "Fabricantes de rejas metálicas en Valencia. Rejas modernas, clásicas, de forja, decorativas, de pecho de paloma y de seguridad para ventanas. Fabricación a medida.",
  alternates: {
    canonical:
      "https://www.boaestructuras.es/carpinteria-metalica/rejas",
  },
  openGraph: {
    title: "Rejas Metálicas a Medida | BOA Estructuras",
    description:
      "Fabricación de rejas modernas, clásicas y decorativas en Valencia.",
    images: ["/fotos/inicio/rejas-verticales.png"],
    locale: "es_ES",
    type: "website",
  },
};

const modelos = [
  {
    nombre: "Rejas de barrotes verticales",
    imagen: "/fotos/inicio/rejas-verticales.png",
    descripcion:
      "Diseño moderno de líneas rectas, ideal para ventanas, viviendas y edificios.",
  },
  {
    nombre: "Rejas de cuadrícula",
    imagen: "/fotos/inicio/rejas-cuadricula.png",
    descripcion:
      "Diseño formado por perfiles horizontales y verticales, adaptable a diferentes dimensiones.",
  },
  {
    nombre: "Rejas de barrotes horizontales",
    imagen: "/fotos/inicio/rejas-horizontales.png",
    descripcion:
      "Estética contemporánea para viviendas, oficinas y locales comerciales.",
  },
  {
    nombre: "Rejas de forja clásica",
    imagen: "/fotos/inicio/rejas-forja.png",
    descripcion:
      "Rejas de estilo tradicional con barrotes ornamentales, volutas y detalles decorativos. Ideales para viviendas clásicas y rústicas.",
  },
  {
    nombre: "Rejas de pecho de paloma",
    imagen: "/fotos/inicio/rejas-pecho-paloma.png",
    descripcion:
      "Rejas con barrotes curvados hacia el exterior y detalles ornamentales, adaptadas a la arquitectura tradicional.",
  },
  {
    nombre: "Rejas decorativas de diseño",
    imagen: "/fotos/inicio/rejas-decorativas.png",
    descripcion:
      "Diseños geométricos y ornamentales personalizados mediante chapa de acero cortada según el diseño elegido.",
  },
];

const preguntas = [
  {
    pregunta: "¿Fabricáis rejas a medida?",
    respuesta:
      "Sí. Fabricamos rejas metálicas adaptadas a las dimensiones, diseño y necesidades de cada cliente.",
  },
  {
    pregunta: "¿Fabricáis rejas clásicas y de forja?",
    respuesta:
      "Sí. Podemos fabricar rejas de estilo tradicional con adornos, volutas, barrotes ornamentales y diferentes elementos decorativos.",
  },
  {
    pregunta: "¿Fabricáis rejas de pecho de paloma?",
    respuesta:
      "Sí. Estudiamos diseños de rejas con barrotes curvados y acabados personalizados según las necesidades del proyecto.",
  },
  {
    pregunta: "¿Puedo personalizar el diseño de mi reja?",
    respuesta:
      "Sí. Podemos estudiar fotografías, dibujos, planos y referencias para desarrollar un diseño personalizado.",
  },
  {
    pregunta: "¿Qué materiales utilizáis?",
    respuesta:
      "Trabajamos con perfiles y tubos de acero, pletinas, chapas y elementos ornamentales según las características del proyecto.",
  },
  {
    pregunta: "¿Puedo elegir el color de las rejas?",
    respuesta:
      "Sí. Ofrecemos diferentes opciones de color y estudiamos tratamientos como el galvanizado y la pintura.",
  },
  {
    pregunta: "¿Cuánto cuesta fabricar una reja?",
    respuesta:
      "El precio depende de las dimensiones, materiales, diseño, acabado y condiciones de instalación. Elaboramos presupuestos personalizados.",
  },
  {
    pregunta: "¿Realizáis instalaciones en Valencia?",
    respuesta:
      "Realizamos trabajos de fabricación e instalación de carpintería metálica en Valencia y estudiamos proyectos en otros municipios de la Comunidad Valenciana.",
  },
];

export default function RejasPage() {
  return (
    <main className="min-h-screen bg-white text-[#10243b]">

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
            href="https://wa.me/34676208656"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-green-600 px-6 py-3 font-bold hover:bg-green-700"
          >
            WhatsApp · 676 208 656
          </a>

        </div>
      </header>

      {/* PORTADA PRINCIPAL */}

      <section className="relative flex min-h-[55vh] items-center overflow-hidden bg-[#092234] text-white">

        <img
          src="/fotos/inicio/rejas-verticales.png"
          alt="Diseño de rejas metálicas de barrotes verticales para ventanas"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#081d30]/95 via-[#081d30]/65 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-16 md:px-12">

          <p className="mb-6 text-sm text-white/80">
            <Link href="/">Inicio</Link>
            {" / "}
            <Link href="/carpinteria-metalica">
              Carpintería metálica
            </Link>
            {" / Rejas"}
          </p>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Fabricación propia · Diseño a medida
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-7xl">
            REJAS
            <br />
            METÁLICAS.
          </h1>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Fabricación a medida en Valencia
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Fabricamos rejas modernas, clásicas,
            ornamentales y decorativas para ventanas,
            viviendas, edificios y locales comerciales.
            Diseños personalizados para cada proyecto.
          </p>

          <a
            href="#contacto"
            className="mt-8 inline-block rounded-lg bg-green-600 px-8 py-4 font-bold hover:bg-green-700"
          >
            Solicitar presupuesto →
          </a>

          <p className="mt-5 text-xs text-white/80">
            Render ilustrativo
          </p>

        </div>
      </section>

      {/* VENTAJAS */}

      <section className="border-b border-gray-200 bg-white px-6 py-10">

        <div className="mx-auto grid max-w-[1600px] gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            ["01", "Protección", "Soluciones adaptadas al uso de cada espacio."],
            ["02", "Diseño a medida", "Fabricación según dimensiones y necesidades."],
            ["03", "Acabados", "Diferentes colores y tratamientos del acero."],
            ["04", "Fabricación propia", "Trabajos personalizados de carpintería metálica."],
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

      {/* GALERÍA DE SEIS MODELOS */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em]">
            Diseño y fabricación
          </p>

          <h2 className="mt-3 text-center text-4xl font-black md:text-5xl">
            Modelos de rejas metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Descubre nuestras propuestas de rejas
            modernas, tradicionales y decorativas.
            Adaptamos cada diseño a las medidas,
            estilo y necesidades de tu vivienda o instalación.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {modelos.map((modelo) => (
              <article
                key={modelo.nombre}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
              >

                <div className="relative aspect-[16/10] overflow-hidden">

                  <img
                    src={modelo.imagen}
                    alt={`${modelo.nombre} a medida - BOA Estructuras`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />

                  <span className="absolute bottom-3 right-3 rounded bg-black/60 px-3 py-1 text-xs text-white">
                    Render ilustrativo
                  </span>

                </div>

                <div className="flex flex-grow flex-col p-7">

                  <h3 className="text-2xl font-black">
                    {modelo.nombre}
                  </h3>

                  <p className="mt-4 flex-grow leading-relaxed text-gray-600">
                    {modelo.descripcion}
                  </p>

                  <a
                    href={`https://wa.me/34676208656?text=${encodeURIComponent(
                      "Hola, quiero solicitar presupuesto para " +
                      modelo.nombre
                    )}`}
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

      {/* FABRICACIÓN PROPIA */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              BOA Estructuras
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Fabricantes de rejas para ventanas en Valencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              En BOA Estructuras fabricamos rejas metálicas
              personalizadas para viviendas, comunidades
              de propietarios, locales comerciales,
              edificios e instalaciones industriales.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos desde rejas modernas de
              líneas rectas hasta modelos de estilo
              clásico, rejas ornamentales, de pecho de
              paloma y diseños decorativos personalizados.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Trabajamos con perfiles de acero,
              pletinas, tubos y chapas metálicas,
              estudiando los materiales, anclajes
              y acabados adecuados para cada proyecto.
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
              alt="Imagen ilustrativa del proceso de fabricación metálica"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Imagen ilustrativa
            </p>
          </div>

        </div>
      </section>

      {/* PERSONALIZACIÓN */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-3xl font-black md:text-4xl">
            Diseñamos tus rejas a medida
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/80">
            Cada vivienda es diferente. Por eso estudiamos
            las dimensiones, el estilo arquitectónico,
            los acabados y las necesidades de cada cliente
            para desarrollar una solución personalizada.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Medidas personalizadas",
              "Diseños modernos y clásicos",
              "Colores y acabados",
              "Elementos ornamentales",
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

      {/* OTROS SERVICIOS */}

      <section className="bg-gray-50 px-6 py-14">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-center text-3xl font-black">
            Otros trabajos de carpintería metálica
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              ["Vallados metálicos", "/cerramientos/vallados"],
              ["Barandillas", "/cerramientos/barandillas"],
              ["Cerramientos deportivos", "/cerramientos/deportivos"],
              ["Carpintería metálica", "/carpinteria-metalica"],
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
          Preguntas frecuentes sobre rejas metálicas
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
        className="bg-[#092234] px-6 py-16 text-center text-white"
      >

        <h2 className="text-4xl font-black md:text-5xl">
          ¿Necesitas rejas metálicas a medida?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Envíanos las medidas de tus ventanas,
          fotografías, planos o el diseño de reja
          que te gustaría fabricar.
          Estudiaremos tu proyecto y prepararemos
          un presupuesto personalizado.
        </p>

        <a
          href="https://wa.me/34676208656?text=Hola%2C%20quiero%20solicitar%20presupuesto%20de%20rejas%20metalicas%20a%20medida."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-lg bg-green-600 px-8 py-4 font-bold hover:bg-green-700"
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
