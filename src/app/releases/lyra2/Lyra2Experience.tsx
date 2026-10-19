"use client";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Logo from "@/components/ui/Logo";
import { createProgram, createShader } from "@/components/webgl";
import { useEffect, useRef, useState } from "react";
import Lyra2Contents from "./Lyra2Contents";

const vertexSource = `#version 300 es

in vec2 position;

void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentSource = `#version 300 es

precision highp float;

uniform float uTime;
uniform vec2 uResolution;

out vec4 fragColor;

float saturate(float x) {
    return clamp(x, 0.0, 1.0);
}

float ease(float x) {
    x = saturate(x);
    return x * x * (3.0 - 2.0 * x);
}

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

vec3 spectrum(float x) {
    x = saturate(x);

    vec3 c =
        0.55 +
        0.45 * cos(
            6.2831853 *
            (x + vec3(0.00, 0.67, 0.33))
        );

    c = pow(
        max(c, 0.0),
        vec3(1.25)
    );

    float edge =
        smoothstep(0.0, 0.12, x) *
        (1.0 - smoothstep(0.88, 1.0, x));

    return c * mix(
        0.55,
        1.0,
        edge
    );
}

void main() {
    vec2 uv =
        gl_FragCoord.xy /
        uResolution.xy;

    vec2 p =
        uv * 2.0 - 1.0;

    p.x *=
        uResolution.x /
        uResolution.y;

    float t = uTime;

    float appear =
        ease(
            (t - 0.25) /
            0.55
        );

    float travel =
        ease(
            (t - 0.55) /
            3.60
        );

    vec3 color =
        vec3(0.0);

    float head =
        mix(
            -1.75,
            1.85,
            travel
        );

    float behind =
        1.0 -
        smoothstep(
            head - 0.04,
            head + 0.16,
            p.x
        );

    float distanceTravelled =
        saturate(
            (p.x + 1.6) /
            3.2
        );

    float spread =
        mix(
            0.018,
            0.56,
            pow(
                distanceTravelled,
                0.78
            )
        );

    float curve =
        0.08 *
        sin(
            p.x * 2.2 -
            0.4
        ) +
        0.025 *
        sin(
            p.x * 5.1 +
            1.1
        );

    float localY =
        p.y - curve;

    float spectralCoord =
        0.5 +
        localY /
        max(
            spread,
            0.001
        );

    float fan =
        smoothstep(
            -0.02,
            0.04,
            spectralCoord
        ) *
        (
            1.0 -
            smoothstep(
                0.96,
                1.02,
                spectralCoord
            )
        );

    vec3 spectral =
        spectrum(
            spectralCoord
        );

    float envelope =
        appear *
        behind;

    color +=
        spectral *
        fan *
        envelope *
        1.18;

    float centerWidth =
        mix(
            0.006,
            0.035,
            distanceTravelled
        );

    float whiteCore =
        exp(
            -abs(localY) /
            max(
                centerWidth,
                0.001
            )
        );

    whiteCore *=
        exp(
            -max(
                p.x - head,
                0.0
            ) *
            18.0
        );

    color +=
        vec3(1.0) *
        whiteCore *
        appear *
        0.48;

    float front =
        exp(
            -abs(
                p.x - head
            ) *
            24.0
        );

    float frontShape =
        exp(
            -abs(localY) /
            max(
                spread * 1.35,
                0.08
            )
        );

    vec3 frontColor =
        mix(
            vec3(1.0),
            spectrum(
                saturate(
                    0.5 +
                    localY /
                    max(
                        spread,
                        0.001
                    )
                )
            ),
            0.58
        );

    color +=
        frontColor *
        front *
        frontShape *
        appear *
        1.25;

    for (int i = 0; i < 5; ++i) {
        float fi =
            float(i);

        float lineY =
            curve +
            sin(
                p.x *
                (
                    3.0 +
                    fi * 0.47
                ) +
                fi * 1.71
            ) *
            spread *
            (
                0.12 +
                fi * 0.025
            );

        float line =
            exp(
                -abs(
                    p.y - lineY
                ) *
                (
                    70.0 +
                    fi * 12.0
                )
            );

        vec3 filamentColor =
            spectrum(
                fract(
                    fi * 0.183 +
                    distanceTravelled *
                    0.2
                )
            );

        color +=
            filamentColor *
            line *
            behind *
            appear *
            0.10;
    }

    float n =
        hash21(
            floor(
                gl_FragCoord.xy *
                0.5
            )
        );

    float grain =
        step(
            0.996,
            n
        ) *
        envelope *
        fan;

    color +=
        vec3(1.0) *
        grain *
        0.18;

    color =
        1.0 -
        exp(
            -color *
            1.35
        );

    float alpha =
        max(
            color.r,
            max(
                color.g,
                color.b
            )
        );

    alpha =
        saturate(
            alpha *
            1.25
        );

    fragColor =
        vec4(
            color,
            alpha
        );
}
`;

export default function Lyra2Experience() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const [backgroundRevealed, setBackgroundRevealed] = useState(false);

    const [ambientRevealed, setAmbientRevealed] = useState(false);

    useEffect(() => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const backgroundTimeout = window.setTimeout(() => {
            setBackgroundRevealed(true);
        }, reducedMotion ? 0 : 1450);

        const ambientTimeout = window.setTimeout(() => {
            setAmbientRevealed(true);
        }, reducedMotion ? 0 : 4150);

        return () => {
            window.clearTimeout(backgroundTimeout);

            window.clearTimeout(ambientTimeout);
        };
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) {
            return;
        }

        const gl = canvas!.getContext("webgl2", {
            alpha: true,
            antialias: false,
            powerPreference: "high-performance",
            premultipliedAlpha: false,
        });

        if (!gl) {
            return;
        }

        gl.clearColor(0, 0, 0, 0);

        gl.enable(gl.BLEND);

        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

        const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);

        const fragmentShader = createShader(
            gl,
            gl.FRAGMENT_SHADER,
            fragmentSource,
        );

        const program = createProgram(gl, vertexShader, fragmentShader);

        const vertices = new Float32Array([
            -1, -1, 1, -1, -1, 1,

            -1, 1, 1, -1, 1, 1,
        ]);

        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        const positionLocation = gl.getAttribLocation(program, "position");

        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

        const uTime = gl.getUniformLocation(program, "uTime");

        const uResolution = gl.getUniformLocation(program, "uResolution");

        const startTime = performance.now();
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let frame = 0;

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            const width = Math.floor(canvas!.clientWidth * dpr);

            const height = Math.floor(canvas!.clientHeight * dpr);

            if (canvas!.width !== width || canvas!.height !== height) {
                canvas!.width = width;

                canvas!.height = height;
            }

            gl!.viewport(0, 0, canvas!.width, canvas!.height);
        }

        function render(now: number) {
            resize();

            const time = reducedMotion ? 5 : (now - startTime) / 1000;

            gl!.clear(gl!.COLOR_BUFFER_BIT);
            gl!.useProgram(program);
            gl!.uniform1f(uTime, time);
            gl!.uniform2f(uResolution, canvas!.width, canvas!.height);
            gl!.drawArrays(gl!.TRIANGLES, 0, 6);

            if (time < 5) frame = requestAnimationFrame(render);
        }

        frame = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(frame);

            if (buffer) {
                gl.deleteBuffer(buffer);
            }

            gl.deleteProgram(program);
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
        };
    }, []);

    return (
        <div
            className={`
                relative
                min-h-svh
                bg-[#faf8f5]
            `}
        >
            <section
                className={`
                    relative
                    h-svh
                    w-full
                    overflow-hidden
                    bg-[#faf8f5]
                `}
            >
                <div
                    className={`
                        absolute
                        inset-0
                        bg-[#faf8f5]
                    `}
                />

                <div
                    className={`
                        pointer-events-none
                        absolute
                        inset-0
                        z-[1]

                        transition-opacity
                        duration-[1800ms]
                        ease-out

                        ${ambientRevealed ? "opacity-100" : "opacity-0"}
                    `}
                >
                    <div
                        className={`
                            absolute
                            -left-[14vw]
                            top-[8vh]

                            h-[48vw]
                            w-[48vw]

                            rounded-full

                            bg-violet-500/10

                            blur-[150px]
                        `}
                    />

                    <div
                        className={`
                            absolute
                            -right-[12vw]
                            top-[18vh]

                            h-[44vw]
                            w-[44vw]

                            rounded-full

                            bg-sky-400/10

                            blur-[150px]
                        `}
                    />

                    <div
                        className={`
                            absolute
                            bottom-[-24vh]
                            left-1/2

                            h-[55vw]
                            w-[65vw]

                            -translate-x-1/2

                            rounded-full

                            bg-fuchsia-400/8

                            blur-[180px]
                        `}
                    />

                    <div
                        className={`
                            absolute
                            left-[16%]
                            top-[58%]

                            h-[28vw]
                            w-[28vw]

                            rounded-full

                            bg-emerald-400/8

                            blur-[130px]
                        `}
                    />

                    <div
                        className={`
                            absolute
                            inset-x-0
                            bottom-0

                            h-[45%]

                            bg-gradient-to-t
                            from-sky-400/[0.035]
                            via-violet-400/[0.018]
                            to-transparent
                        `}
                    />
                </div>

                <div
                    className={`
                        pointer-events-none
                        absolute
                        inset-0
                        z-[2]

                        bg-black

                        transition-opacity
                        duration-[1350ms]
                        ease-[cubic-bezier(0.65,0,0.35,1)]

                        ${backgroundRevealed ? "opacity-0" : "opacity-100"}
                    `}
                />

                <canvas
                    ref={canvasRef}
                    className={`
                        pointer-events-none
                        absolute
                        inset-0
                        z-10

                        h-full
                        w-full
                    `}
                />

                <div
                    className={`
                        pointer-events-none
                        absolute
                        inset-0
                        z-20

                        flex
                        items-center
                        justify-center

                        px-6
                    `}
                >
                    <h1
                        aria-label="A World of Color"
                        className={`
                            text-center
                            font-sans

                            text-[clamp(3.7rem,10vw,10rem)]
                            font-semibold

                            leading-[0.88]
                            tracking-[-0.07em]

                            transition-colors
                            duration-[1100ms]
                            ease-out

                            ${backgroundRevealed ? "text-[#242923]" : "text-white"}

                            opacity-0
                            [filter:blur(22px)]
                            translate-y-6
                            scale-[0.975]
                            [clip-path:inset(0_50%_0_50%)]

                            animate-[lyra-title-reveal_1.65s_cubic-bezier(0.16,1,0.3,1)_1.45s_forwards]
                        `}
                    >
                        <div className="mb-7 flex justify-center">
                            <Logo className="h-16 w-16" />
                        </div>

                        <span className="mb-4 block text-sm font-bold tracking-[0.1em] leading-none sm:text-2xl">
                            Atlas Engine Beta 2 Lyra
                        </span>

                        <span className="block">A World</span>

                        <span
                            className={`
                               inline-block

                               bg-[linear-gradient(96deg,#9b6cff_0%,#527dff_18%,#2fd4ff_35%,#56f4b0_49%,#f5dd57_64%,#ff8b55_80%,#ff5aa8_100%)]

                               bg-[length:180%_100%]

                               bg-clip-text
                               text-transparent

                               animate-[lyra-spectrum_7s_ease-in-out_infinite_alternate]
                            `}
                        >
                            of Color
                        </span>
                    </h1>
                </div>
            </section>

            <div
                inert={!ambientRevealed}
                className={`
                   transition-all
                   duration-[1000ms]
                   ease-out

                   ${ambientRevealed ? "opacity-100" : "opacity-0"}
                `}
            >
                <Navbar />
                <Lyra2Contents />
                <Footer />
            </div>

            <style jsx global>{`
                @keyframes lyra-title-reveal {
                    0% {
                        opacity: 0;

                        filter: blur(22px);

                        transform: translateY(24px) scale(0.975);

                        clip-path: inset(0 50% 0 50%);
                    }

                    35% {
                        opacity: 1;
                    }

                    100% {
                        opacity: 1;

                        filter: blur(0);

                        transform: translateY(0) scale(1);

                        clip-path: inset(0 0 0 0);
                    }
                }

                @keyframes lyra-spectrum {
                    from {
                        background-position: 0% 50%;
                    }

                    to {
                        background-position: 100% 50%;
                    }
                }
            `}</style>
        </div>
    );
}
