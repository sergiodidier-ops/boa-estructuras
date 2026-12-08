import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

const base = 'https://www.boaestructuras.es';
const wa = 'https://wa.me/34676208656';
const assets = '/fotos/inicio';

export const metadata: Metadata = {
  title: 'Carpintería metálica, parques infantiles y casas modulares | BOA Estructuras',
  description: 'Fabricación a medida de rejas, puertas metálicas, vallados, barandillas, estructuras de acero, parques infantiles y casas modulares en Valencia. Solicita presupuesto a BOA Estructuras.',
  alternates: { canonical: base },
  openGraph: {
    title: 'BOA Estructuras | Carpintería metálica, parques infantiles y casas modulares',
    description: 'Diseño, fabricación e instalación en Valencia.',
    url: base,
    siteName: 'BOA Estructuras',
    locale: 'es_ES',
    type: 'website',
  },
};

const services = [
  { name: 'Rejas', href: '/carpinteria-metalica/rejas', icon: 'rejas', text: 'Rejas de acero a medida para ventanas y accesos.' },
  { name: 'Puertas metálicas', href: '/carpinteria-metalica/puertas', icon: 'puertas', text: 'Puertas batientes, correderas y peatonales.' },
  { name: 'Vallados y cerramientos', href: '/cerramientos/vallados', icon: 'vallados', text: 'Cerramientos perimetrales y vallas metálicas.' },
  { name: 'Barandillas', href: '/cerramientos/barandillas', icon: 'barandillas', text: 'Protecciones para balcones, escaleras y espacios públicos.' },
  { name: 'Escaleras metálicas', href: '/carpinteria-metalica/escaleras', icon: 'escaleras', text: 'Fabricación de escaleras según medidas y planos.' },
  { name: 'Estructuras metálicas', href: '/carpinteria-metalica/estructuras', icon: 'estructuras', text: 'Bastidores, soportes y conjuntos de acero.' },
];

const projects = [
  {
    name: 'Parque infantil de Jumilla',
    img: '/fotos/proyectos/jumilla/portada.webp',
    href: '/proyectos/jumilla',
  },
  {
    name: 'Polideportivo Castellar-Oliveral',
    img: '/fotos/proyectos/polideportivo-castellar-oliveral/dos.jpeg',
    href: '/proyectos/polideportivo-castellar-oliveral',
  },
  {
    name: 'IES La Mar – Jávea',
    img: '/fotos/proyectos/ies-la-mar-javea/IMG_7870.jpeg',
    href: '/proyectos/ies-la-mar-javea',
  },
  {
    name: 'CEIP Montserrat',
    img: '/fotos/proyectos/ceip-Montserrat/balancin.JPG',
    href: '/proyectos/ceip-montserrat',
  },
  {
    name: 'Casa Robinia',
    img: '/fotos/proyectos/casa-robinia/torre-a.jpeg',
    href: '/proyectos/casa-robinia',
  },
];

function ServiceIcon({ kind }: { kind: string }) {
  const shapes: Record<string, React.ReactNode> = {
    rejas: <><rect x="7" y="10" width="50" height="44" /><path d="M17 10v44M27 10v44M37 10v44M47 10v44M7 25h50M7 39h50" /></>,
    puertas: <path d="M7 56V20Q32 0 57 20V56ZM32 9v47M17 15v41M47 15v41M7 43h50" />,
    vallados: <path d="M8 56V17l5-7 5 7v39M24 56V17l5-7 5 7v39M40 56V17l5-7 5 7v39M5 29h50M5 45h50" />,
    barandillas: <path d="M7 52h12V40h13V28h13V16h12M7 29L57 5M12 27v25M26 20v20M40 13v15M54 7v9" />,
    escaleras: <path d="M5 55h14V42h14V29h14V16h12v39ZM5 55V43h10V30h14V17h14V5h16v11" />,
    estructuras: <path d="M5 55V24L32 5l27 19v31M5 24h54M32 5v19M5 24L19 15l13 9 13-9 14 9M15 24v31M49 24v31" />,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="mx-auto h-16 w-16 text-green-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[kind]}
    </svg>
  );
}

const button = 'inline-flex items-center justify-center rounded-lg bg-green-700 px-6 py-3.5 font-bold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BOA Estructuras',
    url: base,
    logo: `${base}${assets}/logo-boa.png`,
    telephone: '+34 676 208 656',
    email: 'administracion@boaestructuras.es',
    description: 'Fabricación de carpintería metálica, parques infantiles y estructuras de acero para casas modulares en Valencia.',
  };

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <header className="bg-[#071e30] text-white">
        <div className="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between gap-5 px-5 py-3 lg:px-10">
          <Link href="/" aria-label="BOA Estructuras, inicio" className="relative shrink-0 mix-blend-screen">
            <Image
              src={`${assets}/logo-boa.png`}
              alt="BOA Estructuras"
              width={110}
              height={110}
              className="h-24 w-32 object-contain"
              style={{ filter: 'grayscale(1) contrast(3)', mixBlendMode: 'screen', transform: 'scale(1.35)' }}
              priority
            />
          </Link>

          <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
            <Link href="/">Inicio</Link>
            <Link href="/carpinteria-metalica">Carpintería metálica</Link>
            <Link href="/parques-infantiles">Parques infantiles</Link>
            <Link href="/casas-modulares">Casas modulares</Link>
            <Link href="/proyectos">Proyectos</Link>
            <a href="#catalogos">Catálogos</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a href={wa} className={button}>WhatsApp · 676 208 656</a>
        </div>
      </header>

      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#071e30] px-6 py-20 text-white lg:min-h-[82vh] lg:px-12">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-[center_55%]"
          style={{ backgroundImage: `linear-gradient(90deg,rgba(7,30,48,.68),rgba(7,30,48,.25) 45%,rgba(7,30,48,.02)),url('${assets}/portada-industrial.png')` }}
        />
        <div className="mx-auto w-full max-w-[1340px]">
          <p className="mb-6 border-l-4 border-green-500 pl-4 text-xs font-bold tracking-[.22em] sm:text-sm">
            DISEÑO · FABRICACIÓN · INSTALACIÓN
          </p>
          <h1 className="max-w-3xl text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            Fabricamos.<br />Construimos.<br />Transformamos.
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed sm:text-2xl">
            Carpintería metálica, estructuras a medida, parques infantiles y casas modulares en Valencia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/proyectos" className={button}>Descubre nuestros trabajos →</Link>
            <a href="#contacto" className="rounded-lg border border-white px-6 py-3.5 font-bold hover:bg-white hover:text-slate-950">
              Solicita presupuesto
            </a>
          </div>
          <p className="mt-6 text-xs text-white/80">Imagen ilustrativa</p>
        </div>
      </section>

      <section id="carpinteria-metalica" className="mx-auto grid max-w-[1920px] scroll-mt-6 gap-4 px-4 py-4 md:grid-cols-2 lg:grid-cols-3 lg:px-5">
        <article className="relative isolate flex min-h-[360px] md:min-h-[420px] flex-col justify-end overflow-hidden rounded-xl bg-[#071e30] p-8 text-white">
          <div
            className="absolute inset-0 -z-10 bg-cover bg-center"
            style={{ backgroundImage: `linear-gradient(90deg,rgba(7,30,48,.78),rgba(7,30,48,.20) 55%,transparent),linear-gradient(0deg,rgba(7,30,48,.40),transparent 55%),url('${assets}/carpinteria-vallado.png')` }}
          />
          <div className="mb-4 h-1 w-12 bg-green-500" />
          <h2 className="text-3xl font-black">Carpintería metálica</h2>
          <p className="mt-2 max-w-md text-lg">Rejas, puertas, vallados, barandillas y estructuras a medida.</p>
          <Link href="/carpinteria-metalica" className="mt-5 self-start rounded-lg border border-white px-5 py-3 font-bold hover:bg-white hover:text-slate-950">
            Ver carpintería metálica →
          </Link>
          <p className="mt-3 text-xs text-white/80">Render ilustrativo</p>
        </article>

        <article className="relative isolate flex min-h-[360px] md:min-h-[420px] flex-col justify-end overflow-hidden rounded-xl bg-[#071e30] p-8 text-white">
          <Image
            src={`${assets}/parques-infantiles.png`}
            alt="Render de barco infantil de madera de robinia en un parque"
            fill
            unoptimized
            className="-z-20 object-cover object-[center_55%]"
          />
          <div
            className="absolute inset-0 -z-10"
            style={{ backgroundImage: 'linear-gradient(90deg,rgba(7,30,48,.78) 0%,rgba(7,30,48,.30) 38%,transparent 68%),linear-gradient(0deg,rgba(7,30,48,.25),transparent 40%)' }}
          />
          <div className="mb-4 h-1 w-12 bg-green-500" />
          <h2 className="text-3xl font-black">Parques infantiles</h2>
          <p className="mt-2 max-w-md text-lg">Diseño, fabricación y equipamiento de espacios infantiles.</p>
          <Link href="/parques-infantiles" className="mt-5 self-start rounded-lg border border-white px-5 py-3 font-bold hover:bg-white hover:text-slate-950">
            Ver parques infantiles →
          </Link>
          <p className="mt-3 text-xs text-white/80">Render ilustrativo</p>
        </article>

        <article className="relative isolate flex min-h-[360px] md:min-h-[420px] flex-col justify-end overflow-hidden rounded-xl bg-[#071e30] p-8 text-white md:col-span-2 lg:col-span-1">
          <Image
            src={`${assets}/casa-modular-1.png`}
            alt="Propuesta de vivienda modular de acero con revestimiento de madera"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="-z-20 object-cover object-center"
          />
          <div
            className="absolute inset-0 -z-10"
            style={{ backgroundImage: 'linear-gradient(90deg,rgba(7,30,48,.65),transparent 90%),linear-gradient(0deg,rgba(7,30,48,.82),transparent 75%)' }}
          />
          <div className="mb-4 h-1 w-12 bg-green-500" />
          <h2 className="text-3xl font-black">Casas modulares</h2>
          <p className="mt-2 max-w-md text-lg">
            Viviendas personalizadas con estructura de acero y acabados en colaboración con empresas especializadas.
          </p>
          <Link href="/casas-modulares" className="mt-5 self-start rounded-lg border border-white px-5 py-3 font-bold hover:bg-white hover:text-slate-950">
            Ver casas modulares →
          </Link>
          <p className="mt-3 text-xs text-white/80">Render ilustrativo</p>
        </article>
      </section>

      <section id="servicios" className="scroll-mt-6 bg-slate-50 px-4 py-9 lg:px-5">
        <div className="mx-auto max-w-[1920px]">
          <p className="text-center text-xs font-bold tracking-[.25em]">NUESTROS SERVICIOS</p>
          <h2 className="mt-3 text-center text-3xl font-black sm:text-4xl">Fabricación metálica a medida</h2>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {services.map(service => (
              <Link
                key={service.icon}
                href={service.href}
                className="rounded-xl border border-slate-200 bg-white p-5 text-center transition hover:border-green-700 hover:shadow-md"
              >
                <ServiceIcon kind={service.icon} />
                <h3 className="mt-4 font-black text-lg">{service.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{service.text}</p>
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-5 text-sm font-semibold text-slate-700">
            <Link href="/cerramientos">Todos los cerramientos →</Link>
            <Link href="/cerramientos/deportivos">Cerramientos deportivos →</Link>
            <Link href="/mobiliario">Mobiliario urbano →</Link>
            <Link href="/deporte">Equipamiento deportivo y calistenia →</Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-9 lg:px-5">
        <div className="mx-auto max-w-[1920px]">
          <p className="text-center text-xs font-bold tracking-[.25em]">PROYECTOS REALIZADOS</p>
          <h2 className="mt-3 text-center text-3xl font-black sm:text-4xl">Últimos trabajos</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map(project => (
              <Link
                key={project.href}
                href={project.href}
                className="group relative isolate flex aspect-[5/4] items-end overflow-hidden rounded-xl bg-[#071e30] p-5 text-white"
              >
                <Image
                  src={project.img}
                  alt={project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="-z-20 object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                <span className="flex w-full items-center justify-between gap-3 font-bold">
                  {project.name}
                  <span aria-hidden="true" className="rounded-full border border-white px-2 py-1">→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/proyectos" className="font-bold text-blue-950 underline underline-offset-4">
              Ver todos los proyectos →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="text-3xl font-black">
            Fabricantes de carpintería metálica, parques infantiles y estructuras para viviendas modulares
          </h2>
          <p className="mt-5 leading-relaxed text-slate-700">
            En BOA Estructuras fabricamos elementos de acero a medida para viviendas, empresas, constructoras, colegios y ayuntamientos. Estudiamos planos, dimensiones, materiales, anclajes y acabados, incluyendo opciones de galvanizado y pintura según cada proyecto.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            También desarrollamos parques infantiles metálicos, de madera y robinia, mobiliario urbano, pistas deportivas y equipamiento de calistenia. Trabajamos desde Valencia y estudiamos proyectos en la Comunidad Valenciana.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Fabricamos también estructuras de acero para{' '}
            <Link href="/casas-modulares" className="font-bold underline">casas modulares</Link>
            , con acabados realizados por empresas colaboradoras especializadas.
          </p>
        </div>
      </section>

      <section id="catalogos" className="mx-auto max-w-[1920px] scroll-mt-6 px-5 py-9">
        <h2 className="text-center text-3xl font-black">Catálogos BOA Estructuras</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a download href="/catalogos/Catálogo BOA Estructuras Metálicas.pdf" className="rounded-lg border border-slate-300 px-6 py-4 font-bold hover:bg-slate-100">
            Descargar catálogo estructuras ↓
          </a>
          <a download href="/catalogos/Catálogo BOA parques infantiles.pdf" className="rounded-lg border border-slate-300 px-6 py-4 font-bold hover:bg-slate-100">
            Descargar catálogo parques ↓
          </a>
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-[1920px] scroll-mt-6 px-5 pb-10 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-xl bg-[#071e30] p-8 text-white md:p-12">
          <div>
            <h2 className="text-3xl font-black">¿Hablamos de tu próximo proyecto?</h2>
            <p className="mt-3 text-slate-200">Envíanos tus medidas, planos o fotografías para solicitar presupuesto.</p>
          </div>
          <a
            href={`${wa}?text=${encodeURIComponent('Hola, quiero solicitar presupuesto a BOA Estructuras.')}`}
            className={button}
          >
            Solicitar presupuesto por WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-[#071e30] px-6 py-10 text-slate-200">
        <div className="mx-auto flex max-w-[1920px] flex-wrap justify-between gap-8">
          <div>
            <Link href="/" className="text-xl font-black text-white">BOA Estructuras</Link>
            <p className="mt-3">Carpintería metálica, parques infantiles y casas modulares · Valencia, España</p>
          </div>
          <div className="space-y-2 break-all">
            <p><a href="tel:+34676208656">676 208 656</a></p>
            <p><a href="mailto:sergio.fraile@boaestructuras.es">sergio.fraile@boaestructuras.es</a></p>
            <p><a href="mailto:administracion@boaestructuras.es">administracion@boaestructuras.es</a></p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-[1920px] border-t border-white/15 pt-5 text-sm">
          © {new Date().getFullYear()} BOA Estructuras.
        </p>
      </footer>
    </main>
  );
}