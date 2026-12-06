
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Fabricación de Estructuras Metálicas en Valencia | BOA Estructuras",
  description:
    "Fabricantes de estructuras metálicas a medida en Valencia. Pérgolas, marquesinas, altillos, estructuras industriales, bastidores y estructuras de acero para casas modulares. Fabricación bajo plano.",
  alternates: {
    canonical:
      "https://www.boaestructuras.es/carpinteria-metalica/estructuras",
  },
  openGraph: {
    title: "Fabricación de Estructuras Metálicas | BOA Estructuras",
    description:
      "Fabricación de estructuras de acero a medida para particulares, constructoras, arquitectos y empresas.",
    images: [
      "https://www.boaestructuras.es/fotos/inicio/estructuras-industriales.png",
    ],
    locale: "es_ES",
    type: "website",
  },
};

const modelos = [
  {
    nombre: "Pérgolas metálicas",
    imagen: "/fotos/inicio/estructuras-pergolas.png",
    descripcion:
      "Fabricación de pérgolas de acero a medida para jardines, terrazas, viviendas y espacios exteriores. Diseños modernos y acabados personalizados.",
  },
  {
    nombre: "Marquesinas y cubiertas",
    imagen: "/fotos/inicio/estructuras-marquesinas.png",
    descripcion:
      "Estructuras metálicas para cubiertas, porches, aparcamientos, accesos y zonas exteriores de viviendas y empresas.",
  },
  {
    nombre: "Altillos metálicos",
    imagen: "/fotos/inicio/estructuras-altillos.png",
    descripcion:
      "Fabricación de estructuras para altillos, entreplantas y plataformas metálicas, adaptadas a las necesidades de almacenes, talleres y naves industriales.",
  },
  {
    nombre: "Estructuras industriales",
    imagen: "/fotos/inicio/estructuras-industriales.png",
    descripcion:
      "Fabricación de pilares, vigas, pórticos y estructuras de acero para proyectos industriales y constructivos, según documentación técnica.",
  },
  {
    nombre: "Estructuras para casas modulares",
    imagen: "/fotos/inicio/estructuras-modulares.png",
    descripcion:
      "Fabricación de bastidores y estructuras metálicas para viviendas modulares, módulos habitables y construcción industrializada.",
  },
  {
    nombre: "Bastidores y estructuras especiales",
    imagen: "/fotos/inicio/estructuras-bastidores.png",
    descripcion:
      "Fabricación bajo plano de bastidores de acero, soportes metálicos, bancadas para maquinaria y estructuras especiales personalizadas.",
  },
];

const preguntas = [
  {
    pregunta: "¿Fabricáis estructuras metálicas a medida?",
    respuesta:
      "Sí. En BOA Estructuras fabricamos estructuras de acero adaptadas a las dimensiones, planos y requisitos técnicos de cada proyecto.",
  },
  {
    pregunta: "¿Trabajáis bajo plano?",
    respuesta:
      "Sí. Podemos estudiar planos, documentación técnica y diseños facilitados por clientes, arquitectos, ingenierías y constructoras.",
  },
  {
    pregunta: "¿Fabricáis estructuras para casas modulares?",
    respuesta:
      "Sí. Fabricamos estructuras metálicas y bastidores para viviendas modulares y proyectos de construcción industrializada.",
  },
  {
    pregunta: "¿Fabricáis pérgolas y marquesinas metálicas?",
    respuesta:
      "Sí. Desarrollamos estructuras metálicas para pérgolas, porches, cubiertas, aparcamientos y espacios exteriores.",
  },
  {
    pregunta: "¿Fabricáis estructuras soldadas y atornilladas?",
    respuesta:
      "Estudiamos diferentes sistemas de fabricación y unión, incluyendo estructuras soldadas y atornilladas, según los requisitos técnicos del proyecto.",
  },
  {
    pregunta: "¿Qué materiales y acabados utilizáis?",
    respuesta:
      "Trabajamos con perfiles estructurales, tubos de acero, vigas, chapas y pletinas. Estudiamos diferentes tratamientos, como pintura y galvanizado.",
  },
  {
    pregunta: "¿Trabajáis para constructoras y empresas?",
    respuesta:
      "Sí. Ofrecemos soluciones de fabricación metálica para constructoras, arquitectos, ingenierías, empresas industriales, particulares y administraciones públicas.",
  },
  {
    pregunta: "¿Cuánto cuesta una estructura metálica?",
    respuesta:
      "El precio depende de las dimensiones, peso del acero, perfiles, complejidad de fabricación, acabados y condiciones de montaje. Elaboramos presupuestos personalizados.",
  },
  {
    pregunta: "¿Realizáis trabajos fuera de Valencia?",
    respuesta:
      "Trabajamos en Valencia y estudiamos proyectos en otros municipios y provincias según las características y necesidades de cada obra.",
  },
];

export default function EstructurasPage() {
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

      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-[#092234] text-white">

        <img
          src="/fotos/inicio/estructuras-industriales.png"
          alt="Render de una estructura metálica industrial de acero con pilares y vigas"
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
            {" / Estructuras"}
          </p>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">
            Fabricación propia · Soluciones a medida
          </p>

          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            ESTRUCTURAS
            <br />
            METÁLICAS.
          </h1>

          <h2 className="mt-5 text-2xl font-bold md:text-3xl">
            Fabricación a medida en Valencia
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            Fabricamos estructuras de acero,
            pérgolas, marquesinas, altillos,
            bastidores y estructuras industriales.
            Soluciones personalizadas para
            particulares, constructoras y empresas.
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
              "Fabricación de estructuras y componentes metálicos personalizados.",
            ],
            [
              "02",
              "Fabricación bajo plano",
              "Adaptación a la documentación técnica de cada proyecto.",
            ],
            [
              "03",
              "Soluciones a medida",
              "Diferentes dimensiones, perfiles y configuraciones.",
            ],
            [
              "04",
              "Fabricación e instalación",
              "Soluciones para proyectos residenciales e industriales.",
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

      {/* GALERÍA DE ESTRUCTURAS */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto max-w-[1600px]">

          <p className="text-center text-xs font-bold uppercase tracking-[0.3em]">
            Diseño y fabricación
          </p>

          <h2 className="mt-3 text-center text-4xl font-black md:text-5xl">
            Tipos de estructuras metálicas
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 bg-green-600" />

          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
            Desarrollamos soluciones de fabricación
            metálica para viviendas, empresas,
            instalaciones industriales y proyectos
            de construcción a medida.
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
                    alt={`${modelo.nombre} a medida en Valencia - BOA Estructuras`}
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
              Fabricantes de estructuras metálicas en Valencia
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              En BOA Estructuras desarrollamos trabajos
              de fabricación metálica a medida para
              particulares, constructoras, arquitectos,
              ingenierías y empresas industriales.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Fabricamos estructuras de acero mediante
              perfiles estructurales, tubos cuadrados
              y rectangulares, vigas, chapas, pletinas
              y diferentes componentes metálicos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos cada proyecto de forma
              personalizada, teniendo en cuenta sus
              dimensiones, materiales, sistemas de unión,
              acabados y condiciones de instalación.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Trabajamos según planos y documentación
              técnica, adaptando el proceso de fabricación
              a las características de cada estructura.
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
              alt="Imagen ilustrativa de fabricación de estructuras de acero en taller"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Imagen ilustrativa
            </p>

          </div>

        </div>
      </section>

      {/* CAPACIDADES DE FABRICACIÓN */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto max-w-[1600px]">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-400">
            Fabricación metálica
          </p>

          <h2 className="mt-4 text-3xl font-black md:text-4xl">
            Soluciones de acero para cada proyecto
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/80">
            Desarrollamos trabajos personalizados
            de carpintería metálica y fabricación
            de estructuras de acero, desde pequeños
            componentes hasta conjuntos metálicos
            de mayores dimensiones.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Fabricación bajo plano",
              "Estructuras soldadas",
              "Estructuras atornilladas",
              "Perfiles estructurales",
              "Bastidores y soportes",
              "Pilares y vigas",
              "Pintura y galvanizado",
              "Fabricación personalizada",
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

      {/* ESTRUCTURAS PARA CASAS MODULARES */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/estructuras-modulares.png"
              alt="Estructura metálica de acero para fabricación de viviendas modulares"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Construcción industrializada
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Fabricación de estructuras para casas modulares
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Una de nuestras líneas de actividad
              es la fabricación de estructuras metálicas
              para viviendas modulares y módulos habitables.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Fabricamos bastidores, estructuras de suelo,
              pilares y estructuras de cubierta adaptadas
              a las dimensiones y documentación técnica
              de cada vivienda.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Colaboramos con empresas especializadas
              en construcción modular para desarrollar
              proyectos de viviendas y soluciones
              industrializadas personalizadas.
            </p>

            <Link
              href="/casas-modulares"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Descubre nuestras casas modulares →
            </Link>

          </div>

        </div>
      </section>

      {/* ESTRUCTURAS INDUSTRIALES */}

      <section className="bg-gray-50 px-6 py-16">

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Soluciones profesionales
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Estructuras metálicas para empresas e industria
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos componentes y conjuntos
              metálicos para instalaciones industriales,
              almacenes, talleres y proyectos constructivos.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos bastidores, bancadas,
              soportes, plataformas y estructuras especiales
              adaptadas a las necesidades de cada empresa.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Los proyectos estructurales se desarrollan
              de acuerdo con la documentación técnica,
              los cálculos correspondientes y los requisitos
              normativos aplicables.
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
              src="/fotos/inicio/estructuras-bastidores.png"
              alt="Bastidor de acero para aplicaciones industriales fabricado con perfiles metálicos"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

        </div>
      </section>

      {/* PÉRGOLAS Y MARQUESINAS */}

      <section className="mx-auto max-w-[1600px] px-6 py-16">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>

            <img
              src="/fotos/inicio/estructuras-pergolas.png"
              alt="Diseño de pérgola metálica moderna para terraza y jardín"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />

            <p className="mt-2 text-xs text-gray-500">
              Render ilustrativo
            </p>

          </div>

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-600">
              Viviendas y espacios exteriores
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Pérgolas, porches y marquesinas metálicas
            </h2>

            <div className="mt-5 h-1 w-16 bg-green-600" />

            <p className="mt-7 text-lg leading-relaxed text-gray-700">
              Fabricamos estructuras metálicas
              para jardines, terrazas, porches,
              aparcamientos y espacios exteriores.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Desarrollamos diseños personalizados
              con diferentes perfiles, colores y acabados,
              adaptando cada estructura al espacio
              disponible y al estilo de la vivienda.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-gray-700">
              Estudiamos soluciones para estructuras
              independientes o adosadas a edificios,
              según los requisitos de cada proyecto.
            </p>

            <a
              href="#contacto"
              className="mt-7 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Solicitar presupuesto de pérgola →
            </a>

          </div>

        </div>
      </section>

      {/* PROCESO DE FABRICACIÓN */}

      <section className="bg-[#092234] px-6 py-16 text-white">

        <div className="mx-auto max-w-[1600px]">

          <h2 className="text-center text-3xl font-black md:text-4xl">
            Del plano a la fabricación
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-center text-lg text-white/80">
            Estudiamos cada proyecto para ofrecer
            una solución adaptada a las necesidades
            del cliente.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                "01",
                "Estudio del proyecto",
                "Revisamos planos, dimensiones y requisitos técnicos.",
              ],
              [
                "02",
                "Presupuesto",
                "Valoramos materiales, fabricación y acabados.",
              ],
              [
                "03",
                "Fabricación",
                "Fabricamos los elementos metálicos según la documentación del proyecto.",
              ],
              [
                "04",
                "Entrega e instalación",
                "Organizamos el suministro y montaje según el alcance contratado.",
              ],
            ].map(([numero, titulo, texto]) => (
              <article
                key={numero}
                className="rounded-xl border border-white/20 p-7"
              >

                <span className="text-4xl font-black text-green-400">
                  {numero}
                </span>

                <h3 className="mt-4 text-xl font-black">
                  {titulo}
                </h3>

                <p className="mt-3 leading-relaxed text-white/70">
                  {texto}
                </p>

              </article>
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
                "Vallados metálicos",
                "/cerramientos/vallados",
              ],
              [
                "Barandillas metálicas",
                "/cerramientos/barandillas",
              ],
              [
                "Casas modulares",
                "/casas-modulares",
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

      {/* PROYECTOS REALIZADOS */}

      <section className="mx-auto max-w-[1600px] px-6 py-16 text-center">

        <p className="text-xs font-bold uppercase tracking-[0.3em] text-green-600">
          Nuestros trabajos
        </p>

        <h2 className="mt-4 text-4xl font-black">
          Descubre nuestros proyectos realizados
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
          Conoce algunos de los trabajos de fabricación,
          carpintería metálica y equipamiento realizados
          por BOA Estructuras.
        </p>

        <Link
          href="/proyectos"
          className="mt-8 inline-block rounded-lg bg-[#092234] px-8 py-4 font-bold text-white transition hover:bg-green-700"
        >
          Ver proyectos realizados →
        </Link>

      </section>

      {/* PREGUNTAS FRECUENTES */}

      <section className="mx-auto max-w-5xl px-6 py-16">

        <h2 className="mb-10 text-center text-3xl font-black md:text-4xl">
          Preguntas frecuentes sobre estructuras metálicas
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
          ¿Necesitas fabricar una estructura metálica?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Envíanos tus planos, medidas, fotografías
          o documentación técnica. Estudiaremos
          tu proyecto y prepararemos un presupuesto
          personalizado de fabricación metálica.
        </p>

        <a
          href="https://wa.me/34676208656?text=Hola%2C%20quiero%20solicitar%20presupuesto%20de%20fabricacion%20de%20una%20estructura%20metalica."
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
