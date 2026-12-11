import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Poetsen_One } from "next/font/google";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { AmbientPointerGlow } from "@/components/motion/AmbientPointerGlow";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--nf-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--nf-geist-mono" });
const inter = Inter({
  subsets: ["latin"],
  // Only 700/800 are used (header logo, hero logo card). 500 was downloaded but never rendered.
  weight: ["700", "800"],
  // Used only in small logo text, not first paint: skip the preload to save bandwidth.
  preload: false,
  variable: "--nf-inter",
});
const poetsen = Poetsen_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--nf-poetsen",
});

export const metadata: Metadata = {
  title: "Inforisen | World's Best and Cheapest SMM Panel",
  description:
    "4,562+ services across 12 platforms. Fast delivery, low prices, one dashboard.",
  openGraph: {
    title: "Inforisen | World's Best and Cheapest SMM Panel",
    description:
      "4,562+ services across 12 platforms. Fast delivery, low prices, one dashboard.",
    type: "website",
  },
};

export default function RootLayout ( { children }: LayoutProps<"/"> )
{
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={ `${ geist.variable } ${ geistMono.variable } ${ inter.variable } ${ poetsen.variable } antialiased` }
    >
      <head>
        {/* set saved theme before first paint (no flash) */ }
        <script
          dangerouslySetInnerHTML={ {
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          } }
        />
      </head>
      <body>
        <SmoothScroll />
        <AmbientPointerGlow />
        { children }
      </body>
    </html>
  );
}