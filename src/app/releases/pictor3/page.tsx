import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./pictor.module.css";

const docs = "https://docs.atlasengine.org/beta3";
const title = "Atlas Beta 3 Pictor";
const description = "Bringing a world to life with skeletal animation, state machines and light in Atlas Engine.";
const artwork = "/images/pictor/sponza.png";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/releases/pictor3" },
    openGraph: { title, description, url: "/releases/pictor3", images: [{ url: artwork, alt: "The Sponza courtyard rendered in Atlas" }] },
    twitter: { card: "summary_large_image", title, description, images: [artwork] },
};

export default function PictorPage() {
    return (
        <main id="top" className={styles.page}>
            <Navbar adaptive />
            <section className={styles.hero} aria-labelledby="pictor-title">
                <Image src={artwork} alt="Colored banners hanging between the stone arches of Sponza" fill priority unoptimized className={styles.scene} />
                <div className={styles.shade} />
                <div className={styles.caption}>
                    <h1 id="pictor-title"><small>Atlas Beta 3</small>Pictor</h1>
                    <p>Bringing a world <em>to life.</em></p>
                    <div className={styles.actions}>
                        <a href={docs + "/whats-new"}>Read the release notes <span aria-hidden="true">↗</span></a>
                        <Link href="/download">Get Atlas <span aria-hidden="true">→</span></Link>
                    </div>
                </div>
            </section>
            <section className={styles.feature}>
                <div>
                    <h2>From idle<br />to stride.</h2>
                    <p>Give each action a clip. Set the condition that starts the next one, then choose how long your character spends blending between them.</p>
                    <a href={docs + "/animation"}>Create an animation graph ↗</a>
                </div>
                <figure>
                    <Image src="/images/pictor/editorExample.png" alt="Atlas editor with the scene hierarchy, viewport and inspector" width={3726} height={2136} unoptimized />
                    <figcaption>The Atlas editor</figcaption>
                </figure>
            </section>
            <Footer />
        </main>
    );
}
