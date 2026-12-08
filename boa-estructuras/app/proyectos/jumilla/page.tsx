import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const carpeta = "/fotos/proyectos/jumilla";
const fotos = [
  "j-a.jpeg", "j-b.jpeg", "j-c.jpeg", "j-d.jpeg", "j-e.jpeg",
  "j-f.jpeg", "j-g.jpeg", "j-h.jpeg", "j-i.jpeg", "j-k.jpeg",
  "j-l.jpeg", "j-m.jpeg", "j-n.jpeg", "j-o.jpeg", "j-p.jpeg",
];

export const metadata: Metadata = {
  title: "Parque infantil de Jumilla | BOA Estructuras",
  description:
    "Parque infantil en Jumilla, Murcia, con castillo de juego, toboganes, columpio nido y tirolina.",
  alternates: {
    canonical: "https://www.boaestructuras.es/proyectos/jumilla",
  },
};

export default function JumillaPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <Link href="/proyectos" className="font-semibold text-blue-900 hover:underline">
        ← Volver a proyectos realizados
      </Link>

      <header className="my-12 text-center">
        <p className="text-gray-500">Jumilla, Murcia</p>
        <h1 className="mt-4 text-4xl font-black text-gray-900">
          Parque infantil de Jumilla
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
          Castillo de juego con torres, pasarelas y toboganes, acompañado de
          un columpio nido, una tirolina y juegos con motivos de uva.
        </p>
      </header>

      <Image
        src={`${carpeta}/portada.jpeg`}
        alt="Vista general del parque infantil de Jumilla"
        width={2856}
        height={2142}
        sizes="(max-width: 1280px) 100vw, 1280px"
        className="mx-auto h-auto max-h-[650px] w-auto max-w-full rounded-3xl"
      />

      <section className="mt-14">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Galería del proyecto
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fotos.map((foto, index) => (
            <a
              key={foto}
              href={`${carpeta}/${foto}`}
              className="relative block aspect-[4/3] overflow-hidden rounded-2xl"
              aria-label={`Ver foto ${index + 1} del parque a tamaño completo`}
            >
              <Image
                src={`${carpeta}/${foto}`}
                alt={`Parque infantil de Jumilla, foto ${index + 1}`}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover"
              />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}