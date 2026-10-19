import type { Metadata } from "next";
import Lyra2Experience from "./Lyra2Experience";

export const metadata: Metadata = {
    title: "Lyra · Atlas Beta 2",
    description: "A world of color. Explore the Atlas Beta 2 roadmap: spectral light, richer materials, soft bodies, cloth and a wider world of platforms.",
    alternates: { canonical: "/releases/lyra2" },
    openGraph: {
        title: "Atlas Beta 2 Lyra — A world of color",
        description: "Explore the next chapter of Atlas. A release preview built around light, matter and motion.",
        url: "/releases/lyra2",
        images: [{ url: "/images/landingDay.png", width: 1672, height: 941, alt: "A glass dragon in an Atlas landscape" }],
    },
};

export default function Lyra2Page() {
    return <main id="top" className="overflow-clip font-sans"><Lyra2Experience /></main>;
}
