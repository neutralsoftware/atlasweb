"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download } from "lucide-react";

type Platform = "macos" | "windows" | "linux";
type Channel = "release" | "prerelease";

type GithubAsset = {
    name: string;
    size: number;
    browser_download_url: string;
};

type GithubRelease = {
    prerelease: boolean;
    draft: boolean;
    tag_name: string;
    name: string;
    published_at?: string;
    html_url: string;
    assets: GithubAsset[];
};

const API_URL = "https://api.github.com/repos/neutralsoftware/atlas/releases";

const platforms: Platform[] = ["macos", "windows", "linux"];

function detectPlatform(): Platform {
    const platform = navigator.platform.toLowerCase();
    const userAgent = navigator.userAgent.toLowerCase();

    if (platform.includes("mac") || userAgent.includes("mac")) {
        return "macos";
    }

    if (platform.includes("win") || userAgent.includes("windows")) {
        return "windows";
    }

    return "linux";
}

function platformName(platform: Platform) {
    switch (platform) {
        case "macos":
            return "macOS";

        case "windows":
            return "Windows";

        case "linux":
            return "Linux";
    }
}

function findPlatformAssets(assets: GithubAsset[], platform: Platform) {
    return assets.filter((asset) => {
        const name = asset.name.toLowerCase();

        if (!/\.(dmg|pkg|exe|msi|msix|appimage|deb|rpm|zip|tar\.(gz|xz|bz2)|tgz)$/.test(name)) {
            return false;
        }

        switch (platform) {
            case "macos":
                return /macos|darwin|osx|\.(dmg|pkg)$/.test(name);
            case "windows":
                return /windows|win32|win64|\.(exe|msi|msix)$/.test(name);
            case "linux":
                return /linux|\.(appimage|deb|rpm)$/.test(name);
        }
    });
}

async function fetchReleaseData(url: string, signal: AbortSignal) {
    const response = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        signal,
    });

    if (!response.ok) {
        throw new Error(`GitHub returned ${response.status}`);
    }

    return response;
}

async function fetchPrerelease(signal: AbortSignal): Promise<GithubRelease | null> {
    let url: string | undefined = `${API_URL}?per_page=100`;

    while (url) {
        const response = await fetchReleaseData(url, signal);
        const releases = (await response.json()) as GithubRelease[];
        const prerelease = releases.find((release) => release.prerelease && !release.draft);

        if (prerelease) return prerelease;

        url = response.headers.get("Link")?.match(/<([^>]+)>; rel="next"/)?.[1];
    }

    return null;
}

function formatBytes(bytes: number) {
    if (bytes === 0) return "0 B";

    const units = ["B", "KB", "MB", "GB"];
    const index = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / 1024 ** index).toFixed(1)} ${units[index]}`;
}

function formatDate(value?: string) {
    if (!value) return "Release date unavailable";

    return new Intl.DateTimeFormat("en", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(new Date(value));
}

export default function DownloadPanel() {
    const [selected, setSelected] = useState<Platform>("macos");
    const [channel, setChannel] = useState<Channel>("release");
    const [selectedAssetUrl, setSelectedAssetUrl] = useState("");
    const [releases, setReleases] = useState<Record<Channel, GithubRelease | null>>({
        release: null,
        prerelease: null,
    });
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState<Partial<Record<Channel, string>>>({});

    useEffect(() => {
        const controller = new AbortController();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelected(detectPlatform());

        async function loadReleases() {
            const [stable, prerelease] = await Promise.allSettled([
                fetchReleaseData(`${API_URL}/latest`, controller.signal)
                    .then((response) => response.json() as Promise<GithubRelease>),
                fetchPrerelease(controller.signal),
            ]);

            if (controller.signal.aborted) return;

            setReleases({
                release: stable.status === "fulfilled" ? stable.value : null,
                prerelease: prerelease.status === "fulfilled" ? prerelease.value : null,
            });
            setErrors({
                ...(stable.status === "rejected" && {
                    release: "Release details are temporarily unavailable.",
                }),
                ...(prerelease.status === "rejected" && {
                    prerelease: "Prerelease details are temporarily unavailable.",
                }),
            });
            setLoading(false);
        }

        loadReleases();
        return () => controller.abort();
    }, []);

    const release = releases[channel];
    const assets = findPlatformAssets(release?.assets ?? [], selected);
    const asset = assets.find((asset) => asset.browser_download_url === selectedAssetUrl) ?? assets[0];

    return (
        <div className="mt-10">
            <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Release channel">
                {(["release", "prerelease"] as const).map((value) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={channel === value}
                        onClick={() => setChannel(value)}
                        className={`rounded-full px-4 py-2 text-sm transition ${
                            channel === value
                                ? "bg-[#2e8b7f] text-white"
                                : "bg-[#eef0eb] text-[#626860] hover:bg-[#e4e7e1]"
                        }`}
                    >
                        {value === "release" ? "Latest release" : "Latest prerelease"}
                    </button>
                ))}
            </div>

            {channel === "prerelease" && (
                <p className="mb-4 text-sm text-[#72776f]">
                    Preview upcoming features. Prereleases may contain bugs and unfinished features.
                </p>
            )}

            <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Operating system">
                {platforms.map((platform) => (
                    <button
                        key={platform}
                        type="button"
                        aria-pressed={selected === platform}
                        onClick={() => setSelected(platform)}
                        className={`rounded-full px-4 py-2 text-sm transition ${
                            selected === platform
                                ? "bg-[#2e8b7f] text-white"
                                : "bg-[#eef0eb] text-[#626860] hover:bg-[#e4e7e1]"
                        }`}
                    >
                        {platformName(platform)}
                    </button>
                ))}
            </div>

            <div aria-live="polite">
                {loading ? (
                    <p className="text-sm text-[#72776f]">Finding the latest releases…</p>
                ) : !release || errors[channel] ? (
                    <p className="text-sm text-[#72776f]">
                        {errors[channel] ?? `No ${channel} is available.`}{" "}
                        <a className="underline underline-offset-4" href="https://github.com/neutralsoftware/atlas/releases">
                            View GitHub releases
                        </a>
                    </p>
                ) : (
                    <div className="rounded-2xl border border-black/10 bg-[#f6f7f3] p-6">
                        <p className="mb-2 text-xs uppercase tracking-wider text-[#72776f]">
                            {asset ? "Direct download" : "GitHub release"}
                        </p>

                        <h2 className="break-words text-xl font-semibold">
                            {asset?.name ??
                                `${release.name} for ${platformName(selected)}`}
                        </h2>

                        <p className="mt-2 text-sm text-[#72776f]">
                            {asset ? (
                                <>
                                    {`${platformName(selected)} package`}
                                    {" · "}
                                    {formatBytes(asset.size)}
                                </>
                            ) : (
                                <>
                                    A dedicated {platformName(selected)} package is not
                                    attached to this release yet.
                                </>
                            )}
                        </p>

                        {assets.length > 1 && (
                            <label className="mt-5 block text-sm text-[#626860]">
                                Package / architecture
                                <select
                                    value={asset?.browser_download_url ?? ""}
                                    onChange={(event) => setSelectedAssetUrl(event.target.value)}
                                    className="mt-2 block w-full min-w-0 rounded-lg border border-black/10 bg-white p-3 text-sm"
                                >
                                    {assets.map((asset) => (
                                        <option key={asset.browser_download_url} value={asset.browser_download_url}>
                                            {asset.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        )}

                        <a
                            href={asset?.browser_download_url ?? release.html_url}
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2e8b7f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#26786e]"
                        >
                            {asset ? (
                                <>
                                    <Download size={16} />
                                    Download for {platformName(selected)}
                                </>
                            ) : (
                                <>
                                    View release
                                    <ArrowRight size={16} />
                                </>
                            )}
                        </a>

                        <p className="mt-5 text-xs text-[#858a83]">
                            {release.tag_name} · {formatDate(release.published_at)}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
