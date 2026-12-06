
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.boaestructuras.es"),

  title:
    "Carpintería Metálica, Parques Infantiles y Casas Modulares en Valencia | BOA Estructuras",

  description:
    "BOA Estructuras. Fabricación e instalación de carpintería metálica a medida en Valencia. Rejas, puertas, vallados, barandillas, escaleras, estructuras metálicas, parques infantiles y estructuras de acero para casas modulares.",

  applicationName: "BOA Estructuras",

  authors: [{ name: "BOA Estructuras" }],

  creator: "BOA Estructuras",

  publisher: "BOA Estructuras",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title:
      "BOA Estructuras | Carpintería Metálica, Parques Infantiles y Casas Modulares",

    description:
      "Fabricación de carpintería metálica, rejas, puertas, vallados, barandillas, escaleras, estructuras de acero, parques infantiles y estructuras para viviendas modulares en Valencia.",

    siteName: "BOA Estructuras",

    locale: "es_ES",

    type: "website",

    images: [
      {
        url: "/fotos/inicio/portada-industrial.png",
        alt: "BOA Estructuras - Fabricación de carpintería metálica en Valencia",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "BOA Estructuras | Fabricación Metálica en Valencia",

    description:
      "Carpintería metálica a medida, estructuras de acero, parques infantiles y casas modulares.",

    images: [
      "/fotos/inicio/portada-industrial.png",
    ],
  },

  icons: {
    icon: "/logo/logo.png",
    apple: "/logo/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
