"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Box,
    Code2,
    Cpu,
    Layers3,
    Monitor,
    MoveUpRight,
    Sparkles,
    Waves,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
    button,
    container,
    copy,
    eyebrow,
    sectionHead,
    title,
} from "@/components/ui/styles";
import styles from "./lyra.module.css";

const roadmap = "https://github.com/neutralsoftware/atlas/blob/main/ROADMAP.md";
const chapters = [
    ["photon", "01", "Light"],
    ["materials", "02", "Matter"],
    ["physics", "03", "Motion"],
    ["platforms", "04", "Possibility"],
] as const;
const milestones = [
    ["M1", "Shared shader foundations", "Move engine shaders to Slang."],
    ["M2", "A stronger Opal", "Improve Vulkan backend support."],
    ["M3", "Beyond RGB", "Move Photon to spectral rendering."],
    [
        "M4",
        "Light in its element",
        "Dispersion, volumes and accurate caustics.",
    ],
    [
        "M5",
        "More expressive surfaces",
        "Iridescence and subsurface scattering in Photon.",
    ],
    ["M6", "A clearer image", "Denoising and ReSTIR direct illumination."],
    ["M7", "Toward real time", "Techniques to make Photon real-time."],
    [
        "M8",
        "A richer PBR pipeline",
        "SSR and DDGI fixes; transmission, refraction and Fresnel.",
    ],
    [
        "M9",
        "Depth you can see",
        "Physical geometry displacement and tessellation.",
    ],
    [
        "M10",
        "A softer side of physics",
        "Bezel Jolt soft bodies and cloth simulation.",
    ],
    [
        "M14",
        "Photon, made portable",
        "Move Photon to Slang in preparation for Windows.",
    ],
    ["M15", "Another path for rays", "Vulkan Ray Tracing API support."],
    ["M16", "More places to create", "Build Atlas for Windows and Linux."],
];
const materialModes = [
    {
        name: "Iridescence",
        color: "linear-gradient(135deg,#b5ece0 5%,#7e80ce 25%,#e9aec6 45%,#f3e3b0 62%,#7caf9b 85%)",
        text: "Color that shifts with your point of view. Iridescence brings a new dimension to Photon’s material palette.",
        tag: "Photon · M5",
    },
    {
        name: "Transmission",
        color: "radial-gradient(circle at 32% 24%,#ffffffee,transparent 24%),radial-gradient(circle at 70% 75%,#8adfd6,#246c68 48%,#a8d5cb 75%,#e7f3e9)",
        text: "Let the world shine through. Transmission, refraction and Fresnel are part of the Beta 2 PBR roadmap.",
        tag: "PBR · M8",
    },
    {
        name: "Subsurface",
        color: "radial-gradient(circle at 27% 25%,#ffe8c8,#e4ad88 35%,#b35c51 66%,#f0bd92 90%)",
        text: "Light doesn’t always stop at the surface. Subsurface scattering is planned to give Photon materials a softer, deeper presence.",
        tag: "Photon · M5",
    },
];

export default function Lyra2Contents() {
    const root = useRef<HTMLDivElement>(null);
    const [material, setMaterial] = useState(0);
    const [spectrum, setSpectrum] = useState(65);
    const [active, setActive] = useState("photon");
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-20% 0px -55% 0px" },
        );
        root.current
            ?.querySelectorAll("section[id]")
            .forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);
    const selected = materialModes[material];
    return (
        <div ref={root}>
            <div className="sticky top-[80px] z-30 border-y border-[#24292312] bg-[#faf8f5ed] backdrop-blur-xl max-[760px]:top-[67px]">
                <nav
                    aria-label="Release chapters"
                    className={`${container} flex items-center justify-between gap-4 py-4`}
                >
                    <a
                        href="#top"
                        className="text-sm font-semibold max-[760px]:hidden"
                    >
                        Lyra{" "}
                        <span className="ml-2 text-xs font-normal text-[#72776f]">
                            Beta 2
                        </span>
                    </a>
                    <div className="flex w-full justify-between gap-6 min-[761px]:w-auto">
                        {chapters.map(([id, number, label]) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                aria-current={
                                    active === id ? "location" : undefined
                                }
                                className={`flex items-center gap-2 text-xs transition-colors hover:text-[#2e8b7f] ${active === id ? "text-[#26786e]" : "text-[#72776f]"}`}
                            >
                                <span className="font-mono text-[9px] opacity-60 max-[480px]:hidden">
                                    {number}
                                </span>
                                {label}
                            </a>
                        ))}
                    </div>
                </nav>
            </div>

            <section
                id="discover"
                className={`${container} py-28 max-[760px]:py-20`}
            >
                <div className={sectionHead}>
                    <div>
                        <span className={eyebrow}>
                            Familiar soul. New possibilities.
                        </span>
                        <h2 className={title}>
                            The world you imagined.
                            <br />
                            <span className="text-[#839082]">
                                A little more real.
                            </span>
                        </h2>
                    </div>
                    <p className={copy}>
                        Lyra explores what happens when light becomes a
                        spectrum, surfaces gain depth and motion becomes more
                        expressive. The Beta 2 roadmap brings those ideas
                        together in the Atlas you already know.
                    </p>
                </div>
                <figure className="group relative overflow-hidden rounded-[18px] bg-[#dce6da]">
                    <Image
                        src="/images/ring.png"
                        alt="A glass dragon overlooking a sunlit mountain landscape rendered in Atlas"
                        width={1672}
                        height={941}
                        sizes="(max-width: 760px) 100vw, 1200px"
                        className="w-full transition-transform duration-[1800ms] group-hover:scale-[1.025]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#0c262bcc] to-transparent px-8 pb-7 pt-20 text-white max-[760px]:px-5 max-[760px]:pb-5">
                        <span className="text-xl tracking-tight max-[760px]:text-base">
                            Build a world worth looking closer at.
                        </span>
                        <span className="text-[10px] opacity-75">
                            Atlas scene gallery
                        </span>
                    </figcaption>
                </figure>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#72776f]">
                    <p>
                        Release preview based on the Beta 2 roadmap. Features
                        are targets, not a completion checklist.
                    </p>
                    <a
                        href={roadmap}
                        className="inline-flex items-center gap-1 text-[#26786e]"
                    >
                        Follow development <ArrowUpRight size={14} />
                    </a>
                </div>
            </section>

            <section
                id="photon"
                className="relative overflow-hidden bg-[#172b29] py-28 text-[#f5f7ef] max-[760px]:py-20"
            >
                <div className={`${container} relative`}>
                    <div className={sectionHead}>
                        <div>
                            <span className={`${eyebrow} !text-[#9ac5b5]`}>
                                01 / Photon
                            </span>
                            <h2 className={title}>
                                Light, in its
                                <br />
                                <span className={styles.spectrumText}>
                                    true colors.
                                </span>
                            </h2>
                        </div>
                        <p className={`${copy} !text-[#b0c1b8]`}>
                            Beyond three channels, a whole spectrum. Spectral
                            rendering is at the heart of Lyra’s Photon roadmap,
                            opening the door to richer interactions between
                            light and matter.
                        </p>
                    </div>
                    <div className="grid grid-cols-[1.1fr_1fr] gap-6 max-[760px]:grid-cols-1">
                        <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#102321] p-8 max-[760px]:p-6">
                            <div className="flex justify-between text-[10px] uppercase tracking-[.16em] text-[#a3bcb0]">
                                <span>The spectrum of possibility</span>
                                <Sparkles size={16} />
                            </div>
                            <svg
                                viewBox="0 0 600 250"
                                className="my-6 w-full overflow-visible"
                                role="img"
                                aria-label="Concept illustration of white light separating into a color spectrum through a prism"
                            >
                                <defs>
                                    <linearGradient
                                        id="lyra-fan"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop stopColor="#ab8cff" />
                                        <stop
                                            offset=".22"
                                            stopColor="#6ba2ff"
                                        />
                                        <stop
                                            offset=".42"
                                            stopColor="#70e2db"
                                        />
                                        <stop offset=".6" stopColor="#d8ed82" />
                                        <stop
                                            offset=".78"
                                            stopColor="#ffd28c"
                                        />
                                        <stop offset="1" stopColor="#f496b0" />
                                    </linearGradient>
                                    <linearGradient id="lyra-prism">
                                        <stop
                                            stopColor="#f5ffff"
                                            stopOpacity=".05"
                                        />
                                        <stop
                                            offset=".5"
                                            stopColor="#e6ffff"
                                            stopOpacity=".28"
                                        />
                                        <stop
                                            offset="1"
                                            stopColor="#fff"
                                            stopOpacity=".08"
                                        />
                                    </linearGradient>
                                </defs>
                                <path
                                    d={`M 290 126 L 590 ${120 - spectrum} L 590 ${132 + spectrum} Z`}
                                    fill="url(#lyra-fan)"
                                    opacity=".8"
                                    className={styles.prismFan}
                                />
                                <path
                                    d="M 0 126 H 258"
                                    stroke="#e9ffff"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M 280 35 L 380 215 L 180 215 Z"
                                    fill="url(#lyra-prism)"
                                    stroke="#d7e7e5"
                                    strokeOpacity=".65"
                                />
                                <path
                                    d="M 258 126 L 310 126"
                                    stroke="white"
                                    strokeWidth="2"
                                />
                            </svg>
                            <label className="text-xs text-[#b0c1b8]">
                                Explore the spectrum{" "}
                                <input
                                    className="mt-4 block w-full cursor-pointer accent-[#99caba]"
                                    type="range"
                                    min="15"
                                    max="100"
                                    value={spectrum}
                                    onChange={(event) =>
                                        setSpectrum(Number(event.target.value))
                                    }
                                    aria-label="Illustrated spectrum spread"
                                />
                            </label>
                            <span className="mt-3 text-[9px] uppercase tracking-widest text-[#829b91]">
                                Interactive concept · not an engine render
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-6 max-[480px]:gap-3">
                            {[
                                [
                                    "Dispersion",
                                    "One ray. Many colors.",
                                    "Split light into its constituent wavelengths.",
                                ],
                                [
                                    "Caustics",
                                    "Light leaves a signature.",
                                    "Explore the patterns formed by focused light.",
                                ],
                                [
                                    "Volumes",
                                    "Give light room to breathe.",
                                    "Bring depth to the space between surfaces.",
                                ],
                                [
                                    "Real-time ambition",
                                    "Keep the world moving.",
                                    "Denoising and ReSTIR DI join the path toward real-time Photon.",
                                ],
                            ].map(([heading, sub, text]) => (
                                <article
                                    key={heading}
                                    className="rounded-2xl border border-white/10 bg-white/[.035] p-6 max-[480px]:p-4"
                                >
                                    <span className="mb-8 block h-1 w-7 rounded-full bg-[#9ac5b5]" />
                                    <h3 className="text-lg font-medium tracking-tight">
                                        {heading}
                                    </h3>
                                    <p className="mt-2 text-xs text-[#d6e1d8]">
                                        {sub}
                                    </p>
                                    <p className="mt-3 text-xs leading-relaxed text-[#9db3a8]">
                                        {text}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                    <figure className="mt-8 overflow-hidden rounded-2xl">
                        <Image
                            src="/images/newbox.png"
                            alt="Architectural arches and colored hanging fabric in the Atlas Sponza scene"
                            width={3192}
                            height={1870}
                            sizes="(max-width: 760px) 100vw, 1200px"
                            className="max-h-[580px] w-full object-cover"
                        />
                        <figcaption className="flex justify-between gap-4 bg-[#102321] px-6 py-4 text-[10px] text-[#a3bcb0]">
                            <span>Every space begins with light.</span>
                            <span>Atlas scene gallery · Sponza</span>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section
                id="materials"
                className={`${container} py-28 max-[760px]:py-20`}
            >
                <div className={sectionHead}>
                    <div>
                        <span className={eyebrow}>
                            02 / Materials & geometry
                        </span>
                        <h2 className={title}>
                            More than
                            <br />
                            meets the surface.
                        </h2>
                    </div>
                    <p className={copy}>
                        A shimmer that changes as you move. Light that passes
                        through, or travels beneath the surface. Lyra’s material
                        roadmap is about the details that make a world feel
                        tangible.
                    </p>
                </div>
                <div className="grid grid-cols-2 overflow-hidden rounded-[18px] bg-[#e9ede6] max-[760px]:grid-cols-1">
                    <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[#dde5dc] max-[760px]:min-h-[330px]">
                        <div className={styles.orbit} aria-hidden="true" />
                        <div
                            className={styles.materialSphere}
                            style={{ background: selected.color }}
                            role="img"
                            aria-label={`${selected.name} material concept illustration`}
                        />
                        <span className="absolute bottom-6 left-7 text-[9px] uppercase tracking-[.15em] text-[#63776a]">
                            Material study · CSS illustration
                        </span>
                    </div>
                    <div className="flex flex-col justify-center p-12 max-[760px]:p-7">
                        <span className={eyebrow}>{selected.tag}</span>
                        <h3 className="text-[36px] font-medium tracking-[-.045em]">
                            A different kind
                            <br />
                            of presence.
                        </h3>
                        <div
                            role="group"
                            aria-label="Material concepts"
                            className="my-7 flex flex-wrap gap-2"
                        >
                            {materialModes.map((mode, index) => (
                                <button
                                    key={mode.name}
                                    onClick={() => setMaterial(index)}
                                    aria-pressed={material === index}
                                    className={`cursor-pointer rounded-full border px-3 py-2 text-[11px] transition-colors ${material === index ? "border-[#2e8b7f] bg-[#2e8b7f] text-white" : "border-[#263c2920] hover:border-[#2e8b7f]"}`}
                                >
                                    {mode.name}
                                </button>
                            ))}
                        </div>
                        <p
                            aria-live="polite"
                            className={`${copy} min-h-[108px]`}
                        >
                            {selected.text}
                        </p>
                    </div>
                </div>
                <div className="my-9 grid grid-cols-3 gap-9 max-[760px]:grid-cols-1">
                    {(
                        [
                            [
                                Layers3,
                                "Depth, made physical.",
                                "Displacement and tessellation target real geometric detail, taking surfaces beyond a flat silhouette.",
                            ],
                            [
                                Waves,
                                "Reflections, refined.",
                                "The PBR roadmap pairs SSR and DDGI fixes with transmission, refraction and Fresnel.",
                            ],
                            [
                                Sparkles,
                                "A softer touch.",
                                "Photon’s planned iridescence and SSS expand the way light interacts with a material.",
                            ],
                        ] as const
                    ).map(([Icon, heading, text]) => (
                        <article
                            key={heading as string}
                            className="border-t border-[#24292320] pt-7"
                        >
                            <Icon size={23} className="mb-5 text-[#2e8b7f]" />
                            <h3 className="mb-3 text-xl font-medium tracking-tight">
                                {heading as string}
                            </h3>
                            <p className={copy}>{text as string}</p>
                        </article>
                    ))}
                </div>
                <figure className="rounded-2xl bg-[#e9ede6] p-5 pb-4">
                    <Image
                        src="/images/editorMaterials.png"
                        alt="The Atlas material workspace showing a glass material, scene hierarchy and inspector"
                        width={3726}
                        height={2136}
                        sizes="(max-width: 760px) 100vw, 1200px"
                        className="w-full"
                    />
                    <figcaption className="px-2 pt-4 text-[11px] text-[#72776f]">
                        A familiar place to shape your materials. Existing Atlas
                        editor shown.
                    </figcaption>
                </figure>
            </section>

            <section
                id="physics"
                className="bg-[#e9ede6] py-28 max-[760px]:py-20"
            >
                <div className={container}>
                    <div className={sectionHead}>
                        <div>
                            <span className={eyebrow}>03 / Bezel physics</span>
                            <h2 className={title}>
                                Let your world
                                <br />
                                <span className="text-[#2e8b7f]">
                                    loosen up.
                                </span>
                            </h2>
                        </div>
                        <p className={copy}>
                            Not everything is rigid. Beta 2’s Bezel Jolt roadmap
                            introduces soft bodies and cloth simulation, giving
                            movement a more flexible vocabulary.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-10 border-t border-[#24292320] pt-9 max-[760px]:grid-cols-1">
                        <article>
                            <span className={eyebrow}>Bezel Jolt · M10</span>
                            <h3 className="text-3xl tracking-tight">
                                Soft bodies.
                            </h3>
                            <p className={`${copy} mt-4 max-w-md`}>
                                Objects with room to bend, compress and respond.
                                Soft-body simulation adds deformation to Bezel
                                Jolt’s physics toolkit.
                            </p>
                        </article>
                        <article>
                            <span className={eyebrow}>Bezel Jolt · M10</span>
                            <h3 className="text-3xl tracking-tight">
                                Cloth simulation.
                            </h3>
                            <p className={`${copy} mt-4 max-w-md`}>
                                Draped fabric, hanging banners and flexible
                                surfaces. Cloth brings a new layer of movement
                                to the Beta 2 roadmap.
                            </p>
                        </article>
                    </div>
                    <p className="mt-6 text-xs text-[#72776f]">
                        Also under consideration: a Bezel Native revamp, listed
                        as optional in the roadmap.
                    </p>
                </div>
            </section>

            <section
                id="platforms"
                className={`${container} py-28 max-[760px]:py-20`}
            >
                <div className={sectionHead}>
                    <div>
                        <span className={eyebrow}>
                            04 / Foundations & platforms
                        </span>
                        <h2 className={title}>
                            A bigger world.
                            <br />
                            An open invitation.
                        </h2>
                    </div>
                    <p className={copy}>
                        The next chapter reaches beneath the surface, too. A
                        shared shader language, stronger Vulkan support and
                        Windows and Linux builds are part of the plan to bring
                        Atlas to more creators.
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-5 max-[760px]:grid-cols-1">
                    {(
                        [
                            [
                                Code2,
                                "Slang",
                                "A common language.",
                                "Engine and Photon shader migrations lay the groundwork for a more portable rendering stack.",
                                "M1 / M14",
                            ],
                            [
                                Cpu,
                                "Vulkan",
                                "A wider horizon.",
                                "Better Opal support and the Vulkan Ray Tracing API extend the roadmap beyond the existing Metal path.",
                                "M2 / M15",
                            ],
                            [
                                Monitor,
                                "Windows + Linux",
                                "More places to begin.",
                                "Dedicated platform builds are a Beta 2 target. Follow the available packages as development progresses.",
                                "M16",
                            ],
                        ] as const
                    ).map(([Icon, name, heading, text, ids]) => (
                        <article
                            key={name as string}
                            className="rounded-2xl border border-[#24292315] p-8 transition-colors hover:bg-[#e9ede6]"
                        >
                            <Icon size={28} className="mb-12 text-[#2e8b7f]" />
                            <span className={eyebrow}>{ids as string}</span>
                            <h3 className="text-2xl tracking-tight">
                                {name as string}
                            </h3>
                            <p className="mt-3 text-sm">{heading as string}</p>
                            <p className={`${copy} mt-3`}>{text as string}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section
                id="roadmap"
                className={`${container} border-t border-[#24292320] pb-24 pt-16`}
            >
                <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <span className={eyebrow}>The complete picture</span>
                        <h2 className="text-4xl font-medium tracking-[-.045em]">
                            Every step toward Lyra.
                        </h2>
                    </div>
                    <a
                        href={roadmap}
                        className="inline-flex items-center gap-2 text-sm text-[#26786e]"
                    >
                        View the source roadmap <ArrowUpRight size={16} />
                    </a>
                </div>
                <div className="grid grid-cols-2 gap-x-12 max-[760px]:grid-cols-1">
                    {milestones.map(([id, heading, text]) => (
                        <details
                            key={id}
                            className="group border-b border-[#24292315] py-5"
                        >
                            <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
                                <span className="w-8 shrink-0 font-mono text-[10px] text-[#728374]">
                                    {id}
                                </span>
                                <span className="flex-1 text-sm font-medium">
                                    {heading}
                                </span>
                                <MoveUpRight
                                    size={15}
                                    className="text-[#2e8b7f] transition-transform group-open:rotate-90"
                                />
                            </summary>
                            <p className="pb-1 pl-12 pt-4 text-sm leading-relaxed text-[#72776f]">
                                {text}
                            </p>
                        </details>
                    ))}
                </div>
                <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#e9ede6] p-5">
                    <Box size={18} className="shrink-0 text-[#2e8b7f]" />
                    <p className="text-xs leading-relaxed text-[#66715f]">
                        Bezel Native’s revamp is optional. Milestone numbering
                        follows the source roadmap. This preview uses existing
                        Atlas imagery and labeled concept illustrations; it does
                        not announce general availability or platform parity.
                    </p>
                </div>
            </section>

            <section className="relative overflow-hidden border-t border-[#24292310] bg-[#e9ede6] py-28 text-center max-[760px]:py-20">
                <div className={styles.endHalo} aria-hidden="true" />
                <div className={`${container} relative`}>
                    <span className={eyebrow}>Atlas Engine Beta 2 · Lyra</span>
                    <h2 className="text-[clamp(48px,7vw,90px)] font-medium leading-[1.04] tracking-[-.06em]">
                        Your next world.
                        <br />
                        <span className={styles.spectrumText}>
                            In a new light.
                        </span>
                    </h2>
                    <p className="mx-auto mb-8 mt-6 max-w-md text-sm leading-relaxed text-[#72776f]">
                        Open source. Built with curiosity. Follow Lyra’s
                        progress, explore available builds, and help shape what
                        comes next.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link
                            href="/download"
                            className={`${button} bg-[#2e8b7f] text-white hover:bg-[#26786e]`}
                        >
                            Explore downloads <ArrowRight size={16} />
                        </Link>
                        <a
                            href={roadmap}
                            className={`${button} border border-[#24292320] hover:bg-white/40`}
                        >
                            Follow the roadmap <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
