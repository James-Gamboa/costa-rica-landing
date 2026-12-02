import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"

// DESIGN.md §3: weights 400, 500, 600, 700 plus italic 500 (logo script only).
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
})

const poppinsItalic = Poppins({
  variable: "--font-poppins-italic",
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Costa Rica · Pura Vida",
  description:
    "Playas en dos océanos, volcanes, bosques nubosos y una forma de vivir sin prisa. Descubrí qué tipo de viajero sos y por dónde empieza tu viaje.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${poppinsItalic.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
