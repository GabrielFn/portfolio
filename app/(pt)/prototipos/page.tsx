import type { Metadata } from "next";
import { pt } from "@/content/pt";
import { Harness } from "@/components/prototypes/Harness";

// superfície isolada de exploração de design: fora do índice e do sitemap
export const metadata: Metadata = {
  title: "Protótipos de redesign",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Harness d={pt} />;
}
