
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Fabricación de Puertas Metálicas a Medida en Valencia | BOA Estructuras",
  description:
    "Fabricantes de puertas metálicas en Valencia. Puertas correderas, batientes, peatonales, industriales, de forja y decorativas. Fabricación de puertas de hierro y acero a medida.",
  alternates: {
    canonical:
      "https://www.boaestructuras.es/carpinteria-metalica/puertas",
  },
  openGraph: {
    title: "Puertas Metálicas a Medida | BOA Estructuras",
    description:
      "Fabricación de puertas metálicas para viviendas, parcelas, empresas e instalaciones industriales.",
    images: [
      "https://www.boaestructuras.es/fotos/inicio/puertas-correderas.png",
    ],
    locale: "es_ES",
    type: "website",
  },
};

const modelos = [
  {
    nombre: "Puertas correderas",
    imagen: "/fotos/inicio/puertas-correderas.png",
    descripcion:
      "Puertas metálicas de apertura lateral para garajes, parcelas, viviendas y accesos de vehículos. Fabricación adaptada a cada espacio.",
  },
  {
    nombre: "Puertas batientes",
    imagen: "/fotos/inicio/puertas-batientes.png",
    descripcion:
      "Puertas metálicas de una o dos hojas con apertura batiente. Diseños modernos y tradicionales, fabricados a medida.",
  },
  {
    nombre: "Puertas peatonales",
    imagen: "/fotos/inicio/puertas-peatonales.png",
    descripcion:
      "Puertas de acceso peatonal para viviendas, jardines, comunidades, parcelas e instalaciones públicas o privadas.",
  },
  {
    nombre: "Puertas de forja clásica",
    imagen: "/fotos/inicio/puertas-forja.png",
    descripcion:
      "Puertas de estilo tradicional con barrotes ornamentales, volutas y detalles decorativos personalizados.",
  },
  {
    nombre: "Puertas industriales",
    imagen: "/fotos/inicio/puertas-industriales.png",
    descripcion:
      "Fabricación de puertas metálicas de grandes dimensiones para empresas, naves industriales, almacenes y cerramientos perimetrales.",
  },
  {
    nombre: "Puertas decorativas",
    imagen: "/fotos/inicio/puertas-decorativas.png",
    descripcion:
      "Puertas de diseño contemporáneo con motivos geométricos, chapas decorativas y diferentes opciones de personalización.",
  },
];

const preguntas = [
  {
    pregunta: "¿Fabricáis puertas metálicas a medida?",
    respuesta:
      "Sí. En BOA Estructuras fabricamos puertas metálicas adaptadas a las dimensiones, diseño y necesidades de cada cliente.",
  },
  {
    pregunta: "¿Fabricáis puertas correderas y batientes?",
    respuesta:
      "Sí. Fabricamos puertas correderas, batientes de una o dos hojas y puertas peatonales para diferentes tipos de accesos.",
  },
  {
    pregunta: "¿Las puertas pueden prepararse para motorizar?",
    respuesta:
      "Podemos estudiar la fabricación de puertas preparadas para incorporar sistemas de motorización compatibles. La automatización se valorará según las características del proyecto.",
  },
  {
    pregunta: "¿Puedo elegir el diseño y el color?",
    respuesta:
      "Sí. Estudiamos diferentes diseños, perfiles, chapas, elementos decorativos, colores y acabados según las preferencias del cliente.",
  },
  {
    pregunta: "¿Fabricáis puertas de grandes dimensiones?",
    respuesta:
      "Estudiamos proyectos de puertas metálicas para accesos industriales, parcelas, empresas y otras instalaciones que requieren dimensiones especiales.",
  },
  {
    pregunta: "¿Cuánto cuesta una puerta metálica a medida?",
    respuesta:
      "El precio depende de las dimensiones, materiales, diseño, sistema de apertura, acabado y condiciones de instalación. Elaboramos presupuestos personalizados.",
  },
  {
    pregunta: "¿Realizáis instalaciones en Valencia?",
    respuesta:
      "Realizamos trabajos de fabricación e instalación de carpintería metálica en Valencia y estudiamos proyectos en otros municipios de la Comunidad Valenciana.",
  },
];

export default function PuertasPage() {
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
          src="/fotos/inicio/puertas-correderas.png"
          alt="Diseño de puerta corredera metálica de lamas horizontales en gris antracita"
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
            {" / Puertas"}
          </p>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Fabricación propia · Diseño a medida
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-7xl">
            PUERTAS
            <br />
            METÁLICAS.
          </h1>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Fabricación a medida en Valencia
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Fabricamos puertas correderas, batientes,
            peatonales, industriales y decorativas
            para viviendas, parcelas, empresas
            e instalaciones públicas y privadas.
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
              "Puertas metálicas fabricadas según las necesidades del proyecto.",
            ],
            [
              "02",
              "Diseño personalizado",
              "Diferentes dimensiones, estilos y sistemas de apertura.",
            ],
            [
              "03",
              "Materiales y acabados",
              "Perfiles de acero, chapas y diferentes tratamientos.",
            ],
            [
              "04",
              "Soluciones a medida",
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
            Modelos de puertas metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Descubre nuestras propuestas de puertas
            metálicas modernas, clásicas e industriales.
            Adaptamos cada diseño a las dimensiones,
            estilo y necesidades de tu proyecto.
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
              Fabricantes de puertas de hierro y acero en Valencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              En BOA Estructuras estamos especializados
              en la fabricación de puertas metálicas
              a medida para viviendas, comunidades
              de propietarios, constructoras, empresas
              y administraciones públicas.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Fabricamos puertas de acceso para vehículos,
              puertas peatonales, puertas de jardín,
              puertas para parcelas y soluciones
              para instalaciones industriales.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Trabajamos con perfiles tubulares de acero,
              chapas, pletinas, barrotes y elementos
              decorativos, estudiando los materiales,
              herrajes y acabados de cada proyecto.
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
              alt="Render ilustrativo de fabricación de estructuras metálicas en taller"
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
            Fabricamos tu puerta a medida
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/80">
            Cada acceso requiere una solución diferente.
            Estudiamos las dimensiones disponibles,
            el sistema de apertura, los materiales,
            el diseño y los acabados para desarrollar
            una puerta adaptada a tus necesidades.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Dimensiones personalizadas",
              "Diseños modernos y clásicos",
              "Colores y acabados",
              "Preparación para motorización",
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

      {/* PUERTAS Y VALLADOS */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/carpinteria-vallado.png"
              alt="Diseño de puerta corredera con vallado metálico de barrotes verticales"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Soluciones integradas
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Puertas y vallados metálicos a juego
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Podemos combinar la fabricación de puertas
              metálicas con vallados perimetrales
              del mismo diseño, material y acabado.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos soluciones para parcelas,
              viviendas, comunidades, instalaciones
              deportivas y accesos industriales.
            </p>

            <Link
              href="/cerramientos/vallados"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Ver vallados metálicos →
            </Link>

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
              [
                "Rejas metálicas",
                "/carpinteria-metalica/rejas",
              ],
              [
                "Vallados metálicos",
                "/cerramientos/vallados",
              ],
              [
                "Barandillas",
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
          Preguntas frecuentes sobre puertas metálicas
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
          ¿Necesitas una puerta metálica a medida?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Envíanos las medidas del acceso,
          fotografías, planos o el diseño
          de puerta que te gustaría fabricar.
          Estudiaremos tu proyecto y prepararemos
          un presupuesto personalizado.
        </p>

        <a
          href="https://wa.me/34676208656?text=Hola%2C%20quiero%20solicitar%20presupuesto%20de%20una%20puerta%20metalica%20a%20medida."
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
