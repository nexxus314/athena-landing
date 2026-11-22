import { Anton, Inter, Yellowtail } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import Providers from "@/components/Providers";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Athena Gaming Café",
  description: "PS5, Xbox Series X, Nintendo Switch and racing rigs. Walk in, sit down, play.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
