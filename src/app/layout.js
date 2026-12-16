import { League_Spartan, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  title: "Fahiyan Shah Chand",
  description: "Portfolio of Fahiyan Shah Chand",
};

// Runs before first paint so there's no light/dark flash. Saved choice wins, else OS setting.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${leagueSpartan.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Sticky, full-width bar: translucent + blurred so content scrolls softly behind it */}
        <header className="sticky top-0 z-50 border-b border-gray-300/60 bg-background/70 backdrop-blur-md dark:border-gray-700/60">
          <div className="container mx-auto px-4 py-3">
            <Navbar />
          </div>
        </header>
        <main className="container p-4 mx-auto">{children}</main>
      </body>
    </html>
  );
}
