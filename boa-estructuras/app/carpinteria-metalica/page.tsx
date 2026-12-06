import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Carpintería Metálica en Valencia | Fabricación a Medida | BOA Estructuras',
  description: 'Fabricación de rejas, puertas metálicas, vallados, barandillas, escaleras y estructuras metálicas a medida en Valencia. Solicita presupuesto a BOA Estructuras.',
  alternates: { canonical: 'https://www.boaestructuras.es/carpinteria-metalica' },
};

const servicios = [
  { nombre: 'Rejas metálicas', descripcion: 'Fabricación de rejas de acero a medida para ventanas, viviendas, locales y edificios.', enlace: '/carpinteria-metalica/rejas', icono: 'rejas' },
  { nombre: 'Puertas metálicas', descripcion: 'Fabricación de puertas batientes, correderas, peatonales e industriales a medida.', enlace: '/carpinteria-metalica/puertas', icono: 'puertas' },
  { nombre: 'Vallados y cerramientos', descripcion: 'Vallados de barrotes, malla electrosoldada y cerramientos perimetrales.', enlace: '/cerramientos/vallados', icono: 'vallados' },
  { nombre: 'Barandillas metálicas', descripcion: 'Barandillas para balcones, terrazas, escaleras, edificios y espacios públicos.', enlace: '/cerramientos/barandillas', icono: 'barandillas' },
  { nombre: 'Escaleras metálicas', descripcion: 'Fabricación de escaleras de acero para viviendas, empresas e instalaciones industriales.', enlace: '/carpinteria-metalica/escaleras', icono: 'escaleras' },
  { nombre: 'Estructuras metálicas', descripcion: 'Bastidores, soportes y estructuras de acero fabricadas según planos y necesidades.', enlace: '/carpinteria-metalica/estructuras', icono: 'estructuras' },
];
const proyectos = [
  { nombre: 'Polideportivo Castellar-Oliveral', ubicacion: 'Valencia', imagen: '/fotos/proyectos/polideportivo-castellar-oliveral/dos.jpeg', enlace: '/proyectos/polideportivo-castellar-oliveral' },
  { nombre: 'IES La Mar – Jávea', ubicacion: 'Alicante', imagen: '/fotos/proyectos/ies-la-mar-javea/IMG_7870.jpeg', enlace: '/proyectos/ies-la-mar-javea' },
];
function IconoServicio({ tipo }: { tipo: string }) {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 text-green-600" aria-hidden="true">
    {tipo === 'rejas' && <><rect x="8" y="12" width="48" height="40"/><path d="M20 12v40M32 12v40M44 12v40M8 26h48M8 39h48"/></>}
    {tipo === 'puertas' && <><path d="M8 54V17L32 8l24 9v37M32 8v46M8 54h48"/><path d="M20 14v40M44 14v40"/></>}
    {tipo === 'vallados' && <><path d="M8 22h48M8 46h48"/><path d="M12 54V12l4-5 4 5v42M28 54V12l4-5 4 5v42M44 54V12l4-5 4 5v42"/></>}
    {tipo === 'barandillas' && <path d="M8 30L56 9M8 52l48-21M12 28v22M26 22v22M40 16v22M54 10v22"/>}
    {tipo === 'escaleras' && <><path d="M5 55h14V43h13V31h13V19h14M5 55h54V19"/><path d="M8 43L56 5M19 34v9M32 24v7M45 14v5"/></>}
    {tipo === 'estructuras' && <path d="M6 57V24L32 7l26 17v33M6 24h52M32 7v17M6 24L32 40l26-16M20 33v24M44 33v24"/>}
  </svg>;
}
export default function CarpinteriaMetalicaPage() {
  return <main className="min-h-screen bg-white text-[#10243b]">
    <header className="bg-[#092234] text-white">
      <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-5 px-6 py-4">
        <Link href="/" aria-label="BOA Estructuras, inicio"><img src="/fotos/inicio/logo-boa.png" alt="BOA Estructuras" className="h-20 w-24 object-contain mix-blend-screen" style={{filter:'grayscale(1) contrast(3)'}}/></Link>
        <nav aria-label="Navegación principal" className="flex flex-wrap gap-6 text-sm font-semibold">
          <Link href="/">Inicio</Link><Link href="/carpinteria-metalica" className="text-green-400">Carpintería metálica</Link><Link href="/parques-infantiles">Parques infantiles</Link><Link href="/casas-modulares">Casas modulares</Link><Link href="/proyectos">Proyectos</Link><Link href="/#catalogos">Catálogos</Link><a href="#contacto">Contacto</a>
        </nav>
        <a href="https://wa.me/34676208656" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-6 py-3 font-bold hover:bg-green-700">WhatsApp · 676 208 656</a>
      </div>
    </header>
    {/* PORTADA PRINCIPAL */}
    <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#081d30] text-white md:min-h-[65vh]">
      <img src="/fotos/inicio/carpinteria-vallado.png" alt="Render de vallado metálico de barrotes verticales y puerta corredera en gris antracita" className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_center] md:object-center"/>
      <div className="absolute inset-0 -z-10" style={{background:'linear-gradient(90deg,rgba(8,29,48,.92) 0%,rgba(8,29,48,.68) 32%,rgba(8,29,48,.18) 60%,transparent 100%)'}}/>
      <div className="relative mx-auto w-full max-w-[1600px] px-8 py-16 md:px-12">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-green-400">Diseño · Fabricación · Instalación</p>
        <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-7xl">CARPINTERÍA<br/>METÁLICA.</h1>
        <h2 className="mt-4 text-2xl font-bold md:text-3xl">Fabricación a medida en Valencia</h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/90">Fabricamos rejas, puertas, vallados, barandillas, escaleras y estructuras metálicas para particulares, constructoras, empresas y ayuntamientos.</p>
        <a href="#contacto" className="mt-8 inline-block rounded-lg bg-green-600 px-8 py-4 font-bold hover:bg-green-700">Solicitar presupuesto →</a>
        <p className="mt-5 text-xs text-white/80">Render ilustrativo</p>
      </div>
    </section>
    <section id="servicios" className="bg-gray-50 px-6 py-16"><div className="mx-auto max-w-[1600px]">
      <p className="text-center text-xs font-bold uppercase tracking-[0.3em]">Nuestros servicios</p><h2 className="mt-3 text-center text-4xl font-black md:text-5xl">Fabricación metálica a medida</h2><div className="mx-auto mt-5 h-1 w-16 bg-green-600"/>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{servicios.map(servicio => <article key={servicio.nombre} className="flex flex-col rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><IconoServicio tipo={servicio.icono}/><h3 className="mt-5 text-2xl font-black">{servicio.nombre}</h3><p className="mt-4 flex-grow leading-relaxed text-gray-600">{servicio.descripcion}</p><Link href={servicio.enlace} className="mt-6 font-bold text-blue-900 hover:text-green-600">Más información →</Link></article>)}</div>
    </div></section>
    <section className="mx-auto max-w-7xl px-6 py-16"><h2 className="text-4xl font-black">Fabricantes de carpintería metálica</h2><div className="mt-5 h-1 w-16 bg-green-600"/><p className="mt-7 text-lg leading-relaxed text-gray-700">En BOA Estructuras desarrollamos trabajos de carpintería metálica y cerrajería a medida. Fabricamos elementos de acero adaptados a las dimensiones, planos y requisitos técnicos de cada proyecto.</p><p className="mt-5 text-lg leading-relaxed text-gray-700">Trabajamos con perfiles estructurales, tubos de acero, pletinas, chapas y mallas electrosoldadas. Estudiamos diferentes acabados y tratamientos, como el galvanizado y la pintura, según las necesidades de cada instalación.</p><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{['Fabricación a medida','Estudio de planos','Diferentes acabados','Fabricación e instalación'].map(texto => <div key={texto} className="rounded-lg bg-gray-100 p-6 text-center font-bold">{texto}</div>)}</div></section>
    <section className="bg-gray-50 px-6 py-16"><div className="mx-auto max-w-[1600px]"><p className="text-center text-xs font-bold uppercase tracking-[0.3em]">Proyectos realizados</p><h2 className="mt-3 text-center text-4xl font-black">Nuestros últimos trabajos</h2><div className="mt-10 grid gap-5 md:grid-cols-2">{proyectos.map(proyecto => <Link key={proyecto.nombre} href={proyecto.enlace} className="group relative min-h-[360px] overflow-hidden rounded-xl"><img src={proyecto.imagen} alt={`Trabajo de carpintería metálica en ${proyecto.nombre}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#081d30]/95 via-transparent to-transparent"/><div className="absolute bottom-0 left-0 right-0 p-7 text-white"><p className="text-sm text-white/80">{proyecto.ubicacion}</p><h3 className="mt-2 text-2xl font-black">{proyecto.nombre}</h3><p className="mt-3 font-semibold">Ver proyecto →</p></div></Link>)}</div><div className="mt-8 text-center"><Link href="/proyectos" className="inline-block rounded-lg bg-[#092234] px-8 py-4 font-bold text-white">Ver todos los trabajos realizados →</Link></div></div></section>
    <section className="mx-auto max-w-7xl px-6 py-16"><h2 className="text-3xl font-black">Fabricación de cerramientos deportivos</h2><p className="mt-5 text-lg leading-relaxed text-gray-600">Fabricamos cerramientos metálicos para polideportivos, pistas deportivas, colegios e instalaciones públicas y privadas.</p><Link href="/cerramientos/deportivos" className="mt-6 inline-block rounded-lg bg-[#092234] px-7 py-3 font-bold text-white">Ver cerramientos deportivos →</Link></section>
    <section id="contacto" className="bg-[#092234] px-6 py-16 text-center text-white"><h2 className="text-4xl font-black md:text-5xl">¿Hablamos de tu próximo proyecto?</h2><p className="mx-auto mt-6 max-w-3xl text-lg text-white/80">Envíanos tus medidas, fotografías o planos. Estudiaremos tu proyecto y prepararemos un presupuesto personalizado.</p><div className="mt-8 space-y-3"><p><a href="tel:+34676208656">676 208 656</a></p><p><a href="mailto:administracion@boaestructuras.es" className="break-all">administracion@boaestructuras.es</a></p></div><a href="https://wa.me/34676208656?text=Hola%2C%20quiero%20solicitar%20presupuesto%20de%20carpinteria%20metalica." target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-lg bg-green-600 px-8 py-4 font-bold hover:bg-green-700">Solicitar presupuesto por WhatsApp</a></section>
    <footer className="bg-[#061725] px-6 py-8 text-center text-sm text-gray-400">© {new Date().getFullYear()} BOA Estructuras · Valencia, España</footer>
  </main>;
}
