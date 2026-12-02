import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const displaySans = Bricolage_Grotesque({
  variable: "--font-display-sans",
  subsets: ["latin"],
  display: "swap",
});

const bodySans = Plus_Jakarta_Sans({
  variable: "--font-body-sans",
  subsets: ["latin"],
  display: "swap",
});

const monoCode = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  display: "swap",
});

const title = "CodeDrilos — Desarrollo de software a medida";
const description =
  "Equipo de desarrollo que construye aplicaciones web y sistemas internos para empresas. Del prototipo a producción.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "es_MX", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${displaySans.variable} ${bodySans.variable} ${monoCode.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
