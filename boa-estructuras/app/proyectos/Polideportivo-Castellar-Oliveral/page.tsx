
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Cerramiento Deportivo Polideportivo Castellar-Oliveral | BOA Estructuras",
  description:
    "Fabricación e instalación de vallado metálico y cerramiento deportivo a medida en el Polideportivo de Castellar-Oliveral, Valencia, por BOA Estructuras.",
  alternates: {
    canonical:
      "https://www.boaestructuras.es/proyectos/polideportivo-castellar-oliveral",
  },
};

const fotos = [
  "uno.jpeg",
  "dos.jpeg",
  "tres.jpeg",
  "cuatro.jpeg",
  "cinco.jpeg",
];

const carpeta =
  "/fotos/proyectos/polideportivo-castellar-oliveral";

export default function PolideportivoCastellarPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="max-w-7xl mx-auto">

        {/* VOLVER A PROYECTOS */}

        <Link
          href="/proyectos"
          className="inline-block text-blue-900 font-semibold mb-8 hover:underline"
        >
          ← Volver a proyectos realizados
        </Link>

        {/* CABECERA */}

        <header className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
            BOA Estructuras · Proyecto realizado
          </span>

          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-4">
            POLIDEPORTIVO CASTELLAR-OLIVERAL
          </h1>

          <p className="text-xl text-gray-500 mt-4">
            Castellar-Oliveral, Valencia
          </p>

          <div className="w-16 h-1 bg-green-500 mx-auto mt-5 rounded-full" />

          <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
            Fabricación e instalación de cerramiento
            metálico a medida para instalaciones
            deportivas.
          </p>
        </header>

        {/* FOTO PRINCIPAL */}

        <section className="mb-14">
          <img
            src={`${carpeta}/dos.jpeg`}
            alt="Cerramiento metálico deportivo fabricado por BOA Estructuras en Castellar-Oliveral, Valencia"
            className="w-full max-h-[650px] object-cover rounded-3xl shadow-xl"
          />
        </section>

        {/* DESCRIPCIÓN DEL PROYECTO */}

        <section className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Fabricación e instalación de vallado deportivo
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            BOA Estructuras ha realizado los trabajos
            de fabricación e instalación del cerramiento
            metálico de las pistas deportivas del
            Polideportivo de Castellar-Oliveral, Valencia.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-5">
            El proyecto consiste en un vallado
            formado por bastidores metálicos de acero,
            postes estructurales y malla electrosoldada,
            con acabado en color negro e instalación
            sobre muro perimetral.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-5">
            Una solución de carpintería metálica a medida
            orientada a proporcionar seguridad,
            resistencia y durabilidad en instalaciones
            deportivas de uso público.
          </p>
        </section>

        {/* CARACTERÍSTICAS */}

        <section className="mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Características del proyecto
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Ubicación", "Castellar-Oliveral, Valencia"],
              ["Producto", "Cerramiento deportivo"],
              ["Material", "Acero y malla electrosoldada"],
              ["Servicio", "Fabricación e instalación"],
            ].map(([titulo, valor]) => (
              <div
                key={titulo}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6"
              >
                <p className="text-sm uppercase tracking-wider text-gray-500">
                  {titulo}
                </p>

                <p className="text-lg font-bold text-gray-900 mt-3">
                  {valor}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* GALERÍA DE FOTOGRAFÍAS */}

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Galería del proyecto
          </h2>

          <div className="w-16 h-1 bg-green-500 mx-auto mb-10 rounded-full" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fotos.map((foto, index) => (
              <a
                key={foto}
                href={`${carpeta}/${foto}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={`${carpeta}/${foto}`}
                  alt={`Vallado metálico deportivo en Castellar-Oliveral realizado por BOA Estructuras - Fotografía ${index + 1}`}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover hover:scale-105 transition duration-500"
                />
              </a>
            ))}
          </div>
        </section>

        {/* INFORMACIÓN SEO */}

        <section className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Fabricantes de cerramientos deportivos en Valencia
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            En BOA Estructuras somos especialistas en
            fabricación e instalación de estructuras
            metálicas, carpintería metálica a medida,
            vallados y cerramientos deportivos.
            Realizamos trabajos para ayuntamientos,
            centros educativos, polideportivos,
            empresas y clientes particulares.
          </p>
        </section>

        {/* CONTACTO */}

        <section className="rounded-3xl bg-blue-950 p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            ¿Necesitas un cerramiento similar?
          </h2>

          <p className="mt-5 text-lg text-blue-100">
            Fabricamos cerramientos metálicos a medida,
            adaptados a las necesidades de cada proyecto.
          </p>

          <a
            href="https://wa.me/34676208656?text=Hola%2C%20quiero%20solicitar%20presupuesto%20para%20un%20cerramiento%20metalico."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Solicitar presupuesto
          </a>
        </section>

      </div>
    </main>
  );
}
