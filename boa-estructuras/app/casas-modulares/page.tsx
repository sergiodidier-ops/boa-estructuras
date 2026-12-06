import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const base = 'https://www.boaestructuras.es';
const assets = '/fotos/inicio';
const wa = 'https://wa.me/34676208656';
const presupuesto = `${wa}?text=${encodeURIComponent('Hola, quiero información y presupuesto para un proyecto de casa modular.')}`;
export const metadata: Metadata = {
  title: 'Casas modulares en Valencia | Estructuras de acero | BOA Estructuras',
  description: 'Fabricación de estructuras metálicas para casas modulares en Valencia. Viviendas personalizadas con acabados realizados por empresas colaboradoras. Solicita presupuesto.',
  alternates: { canonical: `${base}/casas-modulares` },
  openGraph: { title: 'Casas modulares | BOA Estructuras', description: 'Construcción modular con estructura de acero a medida.', url: `${base}/casas-modulares`, siteName: 'BOA Estructuras', locale: 'es_ES', type: 'website', images: [`${assets}/casa-modular-1.png`] },
};
const modelos = [
  { nombre: 'Vivienda modular en L', foto: 'casa-modular-1.png', texto: 'Distribución en torno a una terraza, con grandes ventanales y conexión con el jardín.' },
  { nombre: 'Vivienda de una planta', foto: 'casa-modular-2.png', texto: 'Diseño contemporáneo de líneas rectas, espacios abiertos y acabados personalizables.' },
  { nombre: 'Vivienda de dos plantas', foto: 'casa-modular-3.png', texto: 'Propuesta de vivienda en dos niveles, con terraza y amplias zonas acristaladas.' },
];
const fases = [
  ['01', 'Estudio del proyecto', 'Valoramos tus necesidades, dimensiones, planos y características de la parcela.'],
  ['02', 'Definición técnica', 'Se concretan las soluciones constructivas con los profesionales técnicos correspondientes.'],
  ['03', 'Fabricación metálica', 'En BOA fabricamos la estructura de acero conforme a las especificaciones del proyecto.'],
  ['04', 'Acabados y montaje', 'Empresas colaboradoras especializadas completan las fases de vivienda acordadas en cada presupuesto.'],
];
export default function CasasModularesPage() {
  return (
    <main className="min-h-screen bg-white text-[#10243b]">
      <header className="bg-[#071e30] text-white">
        <div className="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between gap-5 px-5 py-3 lg:px-10">
          <Link href="/" aria-label="BOA Estructuras, inicio" className="relative shrink-0 mix-blend-screen"><Image src={`${assets}/logo-boa.png`} alt="BOA Estructuras" width={110} height={110} className="h-24 w-32 object-contain" style={{filter:'grayscale(1) contrast(3)', mixBlendMode:'screen', transform:'scale(1.35)'}} priority /></Link>
          <nav aria-label="Navegación principal" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <Link href="/">Inicio</Link><Link href="/carpinteria-metalica">Carpintería metálica</Link><Link href="/parques-infantiles">Parques infantiles</Link><Link href="/casas-modulares" aria-current="page" className="text-green-400">Casas modulares</Link><Link href="/proyectos">Proyectos</Link><Link href="/#catalogos">Catálogos</Link><a href="#contacto">Contacto</a>
          </nav>
          <a href={wa} className="rounded-lg bg-green-700 px-6 py-3 font-bold hover:bg-green-800">WhatsApp · 676 208 656</a>
        </div>
      </header>
      <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-[#071e30] px-6 py-20 text-white lg:min-h-[72vh] lg:px-12">
        <Image src={`${assets}/casa-modular-1.png`} alt="Render de casa modular en L con estructura de acero y jardín" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071e30]/90 via-[#071e30]/50 to-transparent" />
        <div className="mx-auto w-full max-w-[1340px]">
          <p className="mb-6 border-l-4 border-green-500 pl-4 text-sm font-bold tracking-[.22em]">DISEÑO · ACERO · CONSTRUCCIÓN MODULAR</p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">CASAS<br/>MODULARES.</h1>
          <p className="mt-5 text-2xl font-bold">Construimos tu futuro a medida.</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">Fabricamos estructuras de acero para viviendas modulares en Valencia, con soluciones de acabado a través de empresas colaboradoras.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href="#modelos" className="rounded-lg border border-white px-6 py-3 font-bold hover:bg-white hover:text-[#071e30]">Descubre los diseños →</a><a href="#contacto" className="rounded-lg bg-green-700 px-6 py-3 font-bold hover:bg-green-800">Solicita presupuesto</a></div>
          <p className="mt-5 text-xs text-white/90">Render ilustrativo · propuesta de diseño</p>
        </div>
      </section>
      <section id="modelos" className="mx-auto max-w-[1920px] scroll-mt-6 px-5 py-14 lg:px-8">
        <p className="text-center text-xs font-bold tracking-[.25em]">INSPIRACIÓN PARA TU VIVIENDA</p>
        <h2 className="mt-3 text-center text-3xl font-black md:text-5xl">Diseños de casas modulares</h2>
        <p className="mx-auto mt-5 max-w-3xl text-center text-gray-600">Tres propuestas visuales para explorar distintas distribuciones. Cada proyecto requiere estudio técnico y presupuesto personalizado.</p>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {modelos.map(m => <article key={m.foto} className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="relative aspect-[16/10]"><Image src={`${assets}/${m.foto}`} alt={`Render ilustrativo: ${m.nombre}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover"/></div><div className="p-6"><p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Propuesta de diseño</p><h3 className="mt-2 text-2xl font-black">{m.nombre}</h3><p className="mt-3 leading-relaxed text-gray-600">{m.texto}</p><a href={presupuesto} className="mt-5 inline-block font-bold text-green-800 underline underline-offset-4">Consultar proyecto →</a></div></article>)}
        </div>
      </section>
      <section className="bg-slate-50 px-6 py-14"><div className="mx-auto grid max-w-[1600px] items-center gap-8 lg:grid-cols-2"><div className="relative min-h-[340px] overflow-hidden rounded-xl"><Image src={`${assets}/portada-industrial.png`} alt="Ilustración de fabricación de estructuras de acero en taller" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/><span className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs text-white">Imagen ilustrativa</span></div><div><h2 className="text-3xl font-black md:text-4xl">La estructura es el principio de todo</h2><div className="mt-5 h-1 w-16 bg-green-600"/><p className="mt-6 text-lg leading-relaxed text-gray-700">En BOA Estructuras fabricamos estructuras metálicas a medida para construcción modular. Trabajamos a partir de planos y especificaciones técnicas, adaptando los elementos de acero a cada proyecto.</p><p className="mt-4 text-lg leading-relaxed text-gray-700">La terminación de las viviendas se realiza con empresas colaboradoras especializadas. El alcance de cada servicio, los acabados y las responsabilidades se definen en el presupuesto correspondiente.</p><Link href="/carpinteria-metalica" className="mt-6 inline-block rounded-lg bg-[#071e30] px-6 py-3 font-bold text-white">Conoce nuestra fabricación metálica →</Link></div></div></section>
      <section className="mx-auto max-w-[1600px] px-6 py-14"><h2 className="text-center text-3xl font-black md:text-4xl">Cómo desarrollamos tu proyecto</h2><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{fases.map(([n,t,d]) => <article key={n} className="rounded-xl border border-slate-200 p-6"><span className="text-3xl font-black text-green-700">{n}</span><h3 className="mt-4 text-xl font-black">{t}</h3><p className="mt-3 leading-relaxed text-gray-600">{d}</p></article>)}</div></section>
      <section className="bg-slate-50 px-6 py-14"><div className="mx-auto max-w-5xl"><h2 className="text-3xl font-black">Preguntas frecuentes</h2><div className="mt-7 space-y-4">{[
        ['¿Se puede personalizar la vivienda?', 'Sí, estudiamos las dimensiones y distribución deseadas junto con los requisitos técnicos y la viabilidad del proyecto.'],
        ['¿Cuánto cuesta una casa modular?', 'El coste depende de la superficie, estructura, acabados, transporte, montaje y condiciones de la parcela. Elaboramos presupuestos según el alcance acordado.'],
        ['¿La vivienda necesita licencias?', 'La construcción de una vivienda modular requiere comprobar la normativa urbanística y los permisos aplicables con el ayuntamiento y los técnicos competentes.'],
        ['¿Fabricáis toda la vivienda?', 'BOA fabrica la estructura metálica. Las demás fases se realizan con empresas colaboradoras especializadas, según las condiciones de cada proyecto.'],
      ].map(([q,a]) => <details key={q} className="rounded-lg border border-slate-200 bg-white p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-relaxed text-gray-600">{a}</p></details>)}</div></div></section>
      <section id="contacto" className="bg-[#071e30] px-6 py-16 text-center text-white"><h2 className="text-4xl font-black">¿Diseñamos tu próximo proyecto?</h2><p className="mx-auto mt-5 max-w-2xl text-lg text-slate-200">Cuéntanos qué vivienda tienes en mente, su superficie aproximada y la ubicación de la parcela.</p><a href={presupuesto} className="mt-8 inline-block rounded-lg bg-green-700 px-8 py-4 font-bold hover:bg-green-800">Solicitar presupuesto por WhatsApp</a><p className="mt-6"><a href="tel:+34676208656">676 208 656</a></p><p className="mt-2 break-all"><a href="mailto:administracion@boaestructuras.es">administracion@boaestructuras.es</a></p></section>
      <footer className="bg-[#061725] px-6 py-8 text-center text-sm text-gray-300"><Link href="/" className="font-bold text-white">BOA Estructuras</Link><p className="mt-3">© {new Date().getFullYear()} BOA Estructuras · Valencia, España</p></footer>
    </main>
  );
}
