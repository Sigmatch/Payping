import "./globals.css";
import { Figtree } from "next/font/google";
const font = Figtree({ subsets: ["latin"] });
export const metadata = { title: "PayPing", description: "Stop chasing payments. Let PayPing do it for you." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={font.className}>{children}</body></html>;
}
