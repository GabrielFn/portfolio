import "@fontsource-variable/archivo/wdth.css";
import "../globals.css";
import { pt } from "@/content/pt";
import { buildMetadata } from "@/lib/meta";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = buildMetadata(pt, "/og-pt.png");
export { viewport } from "@/lib/meta";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
