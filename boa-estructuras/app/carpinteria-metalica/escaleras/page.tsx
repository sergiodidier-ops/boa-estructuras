
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Fabricación de Escaleras Metálicas a Medida en Valencia | BOA Estructuras",
  description:
    "Fabricantes de escaleras metálicas a medida en Valencia. Escaleras interiores, exteriores, de caracol, industriales, de emergencia y de acero inoxidable con cristal.",
  alternates: {
    canonical:
      "https://www.boaestructuras.es/carpinteria-metalica/escaleras",
  },
  openGraph: {
    title: "Escaleras Metálicas a Medida | BOA Estructuras",
    description:
      "Diseño y fabricación de escaleras metálicas personalizadas para viviendas, empresas e instalaciones industriales.",
    images: [
      "https://www.boaestructuras.es/fotos/inicio/escaleras-interiores.png",
    ],
    locale: "es_ES",
    type: "website",
  },
};

const modelos = [
  {
    nombre: "Escaleras interiores",
    imagen: "/fotos/inicio/escaleras-interiores.png",
    descripcion:
      "Escaleras de estructura metálica con peldaños de madera o acero. Diseños modernos y personalizados para viviendas y oficinas.",
  },
  {
    nombre: "Escaleras exteriores",
    imagen: "/fotos/inicio/escaleras-exteriores.png",
    descripcion:
      "Escaleras metálicas para jardines, terrazas, patios y accesos exteriores. Diferentes acabados y tratamientos para su exposición a la intemperie.",
  },
  {
    nombre: "Escaleras de caracol",
    imagen: "/fotos/inicio/escaleras-caracol.png",
    descripcion:
      "Escaleras helicoidales con estructura de acero, ideales para aprovechar espacios reducidos y aportar un diseño exclusivo.",
  },
  {
    nombre: "Escaleras industriales",
    imagen: "/fotos/inicio/escaleras-industriales.png",
    descripcion:
      "Escaleras de acero para naves industriales, almacenes, altillos, plataformas y zonas de trabajo.",
  },
  {
    nombre: "Escaleras de acero inoxidable y cristal",
    imagen: "/fotos/inicio/escaleras-diseno.png",
    descripcion:
      "Escaleras de diseño contemporáneo con estructura de acero inoxidable y barandillas de vidrio de seguridad. Elegancia y personalización.",
  },
  {
    nombre: "Escaleras de emergencia",
    imagen: "/fotos/inicio/escaleras-emergencia.png",
    descripcion:
      "Fabricación de escaleras metálicas de evacuación según los requisitos técnicos y normativos aplicables a cada edificio.",
  },
];

const preguntas = [
  {
    pregunta: "¿Fabricáis escaleras metálicas a medida?",
    respuesta:
      "Sí. Fabricamos estructuras metálicas para escaleras adaptadas a las dimensiones, distribución y necesidades de cada proyecto.",
  },
  {
    pregunta: "¿Fabricáis escaleras interiores y exteriores?",
    respuesta:
      "Sí. Desarrollamos soluciones para viviendas, terrazas, edificios, oficinas, naves industriales y otras instalaciones.",
  },
  {
    pregunta: "¿Puedo combinar acero con madera o cristal?",
    respuesta:
      "Estudiamos diferentes combinaciones de estructuras metálicas con peldaños de madera, acero y barandillas de vidrio de seguridad.",
  },
  {
    pregunta: "¿Fabricáis escaleras de acero inoxidable?",
    respuesta:
      "Estudiamos proyectos de escaleras y barandillas de acero inoxidable, adaptando el material y los acabados a cada instalación.",
  },
  {
    pregunta: "¿Fabricáis escaleras industriales y de emergencia?",
    respuesta:
      "Sí. Estudiamos proyectos de escaleras para instalaciones industriales y evacuación, conforme a los requisitos técnicos y documentación de cada obra.",
  },
  {
    pregunta: "¿Qué acabados podéis ofrecer?",
    respuesta:
      "Podemos estudiar acabados pintados, galvanizados y en acero inoxidable, según el diseño, la ubicación y las características del proyecto.",
  },
  {
    pregunta: "¿Cuánto cuesta una escalera metálica a medida?",
    respuesta:
      "El precio depende de la altura, dimensiones, materiales, número de peldaños, barandillas, acabados y condiciones de instalación. Elaboramos presupuestos personalizados.",
  },
  {
    pregunta: "¿Realizáis instalaciones en Valencia?",
    respuesta:
      "Realizamos trabajos de fabricación e instalación de carpintería metálica en Valencia y estudiamos proyectos en otros municipios de la Comunidad Valenciana.",
  },
];

export default function EscalerasPage() {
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
          src="/fotos/inicio/escaleras-interiores.png"
          alt="Diseño de escalera metálica interior con peldaños de madera"
          className="absolute inset-0 h-full w-full object-cover object-[center_55%]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#081d30]/95 via-[#081d30]/45 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-16 md:px-12">

          <p className="mb-6 text-sm text-white/80">
            <Link href="/">Inicio</Link>
            {" / "}
            <Link href="/carpinteria-metalica">
              Carpintería metálica
            </Link>
            {" / Escaleras"}
          </p>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Fabricación propia · Diseño a medida
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-7xl">
            ESCALERAS
            <br />
            METÁLICAS.
          </h1>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Fabricación a medida en Valencia
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Fabricamos escaleras metálicas interiores,
            exteriores, industriales y de diseño.
            Soluciones personalizadas en acero,
            acero inoxidable, madera y cristal.
          </p>

          <a
            href="#contacto"
            className="mt-8 inline-block rounded-lg bg-green-600 px-8 py-4 font-bold transition hover:bg-green-700"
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
            [
              "01",
              "Fabricación propia",
              "Estructuras metálicas personalizadas para cada proyecto.",
            ],
            [
              "02",
              "Diseño a medida",
              "Adaptamos la escalera al espacio y a las necesidades del cliente.",
            ],
            [
              "03",
              "Materiales y acabados",
              "Acero, acero inoxidable, madera y vidrio de seguridad.",
            ],
            [
              "04",
              "Soluciones personalizadas",
              "Para viviendas, empresas e instalaciones industriales.",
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

      {/* GALERÍA DE MODELOS */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em]">
            Diseño y fabricación
          </p>

          <h2 className="mt-3 text-center text-4xl font-black md:text-5xl">
            Modelos de escaleras metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Descubre nuestras propuestas de escaleras
            metálicas para viviendas, edificios,
            espacios exteriores e instalaciones industriales.
            Adaptamos cada diseño a las necesidades del proyecto.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {modelos.map((modelo) => (
              <article
                key={modelo.nombre}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
              >

                <div className="relative aspect-[4/3] overflow-hidden">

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
              Fabricantes de escaleras de hierro y acero en Valencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              En BOA Estructuras desarrollamos trabajos
              de fabricación de escaleras metálicas
              personalizadas para viviendas, comunidades
              de propietarios, constructoras, empresas
              e instalaciones públicas y privadas.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Fabricamos estructuras metálicas para
              escaleras rectas, de caracol, con descansillos
              y diferentes configuraciones, adaptadas
              a las características de cada espacio.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos los perfiles estructurales,
              peldaños, anclajes, barandillas y acabados,
              teniendo en cuenta las condiciones de uso
              y los requisitos técnicos aplicables.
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
              alt="Imagen ilustrativa de fabricación de estructuras metálicas en taller"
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
            Diseñamos y fabricamos tu escalera a medida
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/80">
            Cada escalera requiere una solución diferente.
            Estudiamos la altura disponible, la distribución,
            los materiales, el tipo de peldaño y la estética
            para desarrollar una propuesta personalizada.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Estructuras de acero",
              "Peldaños metálicos o de madera",
              "Barandillas personalizadas",
              "Pintura y galvanizado",
              "Acero inoxidable",
              "Vidrio de seguridad",
              "Diseños interiores y exteriores",
              "Soluciones industriales",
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

      {/* ESCALERAS DE DISEÑO */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/escaleras-diseno.png"
              alt="Escalera de diseño en acero inoxidable con barandilla de cristal"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Diseño y personalización
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Escaleras de acero inoxidable y cristal
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Desarrollamos propuestas de escaleras
              de diseño para viviendas modernas,
              oficinas y espacios arquitectónicos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Combinamos estructuras metálicas,
              acero inoxidable y barandillas de vidrio
              de seguridad para conseguir una estética
              contemporánea, elegante y luminosa.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Cada propuesta se estudia de forma
              personalizada, incluyendo dimensiones,
              materiales, acabados y sistemas de fijación.
            </p>

            <a
              href="#contacto"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Solicitar diseño personalizado →
            </a>

          </div>

        </div>
      </section>

      {/* ESCALERAS INDUSTRIALES */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Soluciones profesionales
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Escaleras industriales y de emergencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos estructuras metálicas para
              accesos industriales, altillos, plataformas
              de trabajo, almacenes y edificios.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos soluciones con peldaños de
              rejilla metálica, chapa antideslizante,
              descansillos y barandillas de protección.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Los proyectos de escaleras industriales
              y de evacuación se desarrollan conforme
              a la documentación técnica y las exigencias
              normativas aplicables a cada instalación.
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
              src="/fotos/inicio/escaleras-industriales.png"
              alt="Escalera industrial de acero galvanizado con plataforma metálica"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

        </div>
      </section>

      {/* OTROS SERVICIOS */}

      <section className="bg-white px-6 py-14">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-center text-3xl font-black">
            Otros trabajos de carpintería metálica
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                "Barandillas metálicas",
                "/cerramientos/barandillas",
              ],
              [
                "Rejas metálicas",
                "/carpinteria-metalica/rejas",
              ],
              [
                "Puertas metálicas",
                "/carpinteria-metalica/puertas",
              ],
              [
                "Carpintería metálica",
                "/carpinteria-metalica",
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
          Preguntas frecuentes sobre escaleras metálicas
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
          ¿Necesitas una escalera metálica a medida?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Envíanos las medidas, altura disponible,
          fotografías, planos o el diseño de escalera
          que te gustaría fabricar.
          Estudiaremos tu proyecto y prepararemos
          un presupuesto personalizado.
        </p>

        <a
          href="https://wa.me/34676208656?text=Hola%2C%20quiero%20solicitar%20presupuesto%20de%20una%20escalera%20metalica%20a%20medida."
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
