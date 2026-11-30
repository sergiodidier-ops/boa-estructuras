
import type { Metadata } from "next";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Casa Infantil de Robinia | BOA Estructuras",
  description:
    "Proyecto de casa infantil de madera de robinia realizado por BOA Estructuras. Equipamiento infantil de madera natural para parques y espacios públicos.",
  alternates: {
    canonical:
      "https://www.boaestructuras.es/proyectos/casa-robinia",
  },
};

const carpeta = "/fotos/proyectos/casa-robinia";

export default function CasaRobiniaPage() {
  const directorio = path.join(
    process.cwd(),
    "public",
    "fotos",
    "proyectos",
    "casa-robinia"
  );

  const fotos = fs.existsSync(directorio)
    ? fs
        .readdirSync(directorio)
        .filter((archivo) =>
          /\.(jpg|jpeg|png|webp)$/i.test(archivo)
        )
        .sort()
    : [];

  const portada = fotos.includes("uno.jpeg")
    ? "uno.jpeg"
    : fotos[0];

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
            CASA ROBINIA
          </h1>

          <p className="text-xl text-gray-500 mt-4">
            Equipamiento infantil de madera natural
          </p>

          <div className="w-16 h-1 bg-green-500 mx-auto mt-5 rounded-full" />

          <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
            Casa infantil de madera de robinia,
            diseñada para crear espacios de juego
            que fomenten la imaginación y la diversión.
          </p>
        </header>

        {/* FOTO PRINCIPAL */}

        {portada && (
          <section className="mb-14">
            <img
              src={`${carpeta}/${encodeURIComponent(portada)}`}
              alt="Casa infantil de madera de robinia de BOA Estructuras"
              className="w-full max-h-[650px] object-contain bg-gray-50 rounded-3xl shadow-xl"
            />
          </section>
        )}

        {/* DESCRIPCIÓN */}

        <section className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Casa infantil de madera de robinia
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Proyecto de equipamiento infantil de BOA
            Estructuras que incorpora una casa de juego
            de madera de robinia, un material que destaca
            por su resistencia natural y su apariencia
            orgánica.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-5">
            Su diseño favorece el juego simbólico,
            la imaginación y la interacción entre
            los niños, integrándose en espacios
            infantiles y entornos naturales.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-5">
            La madera de robinia es especialmente
            adecuada para la fabricación de equipamientos
            infantiles destinados a espacios exteriores.
          </p>
        </section>

        {/* CARACTERÍSTICAS */}

        <section className="mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Características del proyecto
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Producto", "Casa infantil"],
              ["Material", "Madera de robinia"],
              ["Diseño", "Natural"],
              ["Categoría", "Parques infantiles"],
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
                href={`${carpeta}/${encodeURIComponent(foto)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={`${carpeta}/${encodeURIComponent(foto)}`}
                  alt={`Casa infantil de madera de robinia BOA Estructuras - Fotografía ${index + 1}`}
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
            Fabricantes de parques infantiles de robinia
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            En BOA Estructuras somos especialistas
            en equipamiento infantil, parques de madera
            natural, juegos de robinia, mobiliario
            urbano y espacios de ocio.
            Desarrollamos soluciones para ayuntamientos,
            colegios, parques públicos y espacios privados.
          </p>
        </section>

        {/* CONTACTO */}

        <section className="rounded-3xl bg-blue-950 p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            ¿Necesitas un parque infantil similar?
          </h2>

          <p className="mt-5 text-lg text-blue-100">
            Contacta con BOA Estructuras para diseñar
            tu próximo espacio de juego infantil.
          </p>

          <a
            href="https://wa.me/34676208656?text=Hola%2C%20quiero%20informacion%20sobre%20parques%20infantiles%20de%20robinia."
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
