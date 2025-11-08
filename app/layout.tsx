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
  title: "José Villa - Desarrollador Full-Stack | PHP, JavaScript, MySQL",
  description: "Desarrollador Full-Stack especializado en PHP, CodeIgniter, JavaScript, React y MySQL. Experiencia en e-commerce, integración con IA y sistemas empresariales.",
  keywords: ["Desarrollador Full-Stack", "PHP", "JavaScript", "MySQL", "CodeIgniter", "React", "Next.js", "Tailwind CSS", "Valdivia", "Chile"],
  authors: [{ name: "José Villa" }],
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: "José Villa - Desarrollador Full-Stack",
    description: "Desarrollador Full-Stack especializado en PHP, CodeIgniter, JavaScript, React y MySQL.",
    type: "website",
    locale: "es_CL",
  },
  twitter: {
    card: "summary_large_image",
    title: "José Villa - Desarrollador Full-Stack",
    description: "Desarrollador Full-Stack especializado en PHP, CodeIgniter, JavaScript, React y MySQL.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
