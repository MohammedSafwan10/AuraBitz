"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { LucideCheck, LucideCopy, TerminalSquare, Eye } from "lucide-react";
const SyntaxHighlighter = lazy(() => import("./syntax-highlighter"));

interface CodePreviewProps {
    children: React.ReactNode;
    code: string;
    immersive?: boolean;
}

export function CodePreview({ children, code, immersive = false }: CodePreviewProps) {
    const [ready, setReady] = useState(false);
    const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
    const [copied, setCopied] = useState(false);
    const resetCopyStateTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setReady(true);
        return () => {
            if (resetCopyStateTimeoutRef.current) {
                clearTimeout(resetCopyStateTimeoutRef.current);
            }
        };
    }, []);

    const handleCopy = async () => {
        if (!code) {
            return;
        }

        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
        } catch {
            // Clipboard API unavailable (e.g. HTTP context)
        }

        if (resetCopyStateTimeoutRef.current) {
            clearTimeout(resetCopyStateTimeoutRef.current);
        }

        resetCopyStateTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div
            className={cn(
                "w-full overflow-hidden border border-white/[0.06] bg-[#050505]",
                immersive
                    ? "mt-0 rounded-none border-x-0 border-b-0 shadow-none ring-0"
                    : "mt-10 rounded-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/5",
            )}
        >
            {/* Tabs & Toolbar */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-2 bg-[#0a0a0a]">
                <div className="flex gap-1 p-1">
                    <button
                        onClick={() => setActiveTab("preview")}
                        aria-pressed={activeTab === "preview"}
                        disabled={!ready}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 text-[13px] font-medium transition-all rounded-lg disabled:cursor-wait disabled:opacity-60",
                            activeTab === "preview"
                                ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                                : "text-white/40 hover:text-white/80 hover:bg-white/[0.03]"
                        )}
                    >
                        <Eye size={14} className={cn(activeTab === "preview" ? "opacity-100" : "opacity-50")} />
                        Preview
                    </button>
                    <button
                        onClick={() => setActiveTab("code")}
                        aria-pressed={activeTab === "code"}
                        disabled={!ready}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 text-[13px] font-medium transition-all rounded-lg disabled:cursor-wait disabled:opacity-60",
                            activeTab === "code"
                                ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                                : "text-white/40 hover:text-white/80 hover:bg-white/[0.03]"
                        )}
                    >
                        <TerminalSquare size={14} className={cn(activeTab === "code" ? "opacity-100" : "opacity-50")} />
                        Code
                    </button>
                </div>

                <div className="flex items-center gap-2 pr-2">
                    <button
                        onClick={handleCopy}
                        disabled={!ready || !code}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 text-[12px] font-medium transition-all rounded-md border disabled:cursor-not-allowed disabled:opacity-50",
                            copied
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                : "bg-[#0f0f0f] border-white/5 text-white/40 hover:text-white hover:bg-white/5 hover:border-white/10"
                        )}
                    >
                        {copied ? (
                            <>
                                <LucideCheck size={13} />
                                <span>Copied!</span>
                            </>
                        ) : (
                            <>
                                <LucideCopy size={13} />
                                <span>Copy Code</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="relative w-full">
                {activeTab === "preview" ? (
                    <div
                        onClickCapture={(event) => {
                            if (!immersive) return;

                            const target = event.target;
                            if (target instanceof Element && target.closest("a")) {
                                event.preventDefault();
                            }
                        }}
                        className={cn(
                            "relative flex items-center justify-center overflow-hidden bg-black",
                            immersive
                                ? "min-h-[calc(100vh-102px)] p-0"
                                : "min-h-[450px] p-4 md:p-8 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:20px_20px]",
                        )}
                    >
                        {/* Top edge subtle highlight */}
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent pointer-events-none" />

                        <div className="relative z-10 w-full flex items-center justify-center">
                            {children}
                        </div>
                    </div>
                ) : (
                    <div
                        className={cn(
                            "w-full overflow-auto bg-[#0a0a0a]",
                            immersive ? "h-[calc(100vh-102px)]" : "max-h-[600px]",
                        )}
                    >
                        {code ? (
                            <Suspense fallback={<pre className="p-8 text-sm">{code}</pre>}>
                                <SyntaxHighlighter code={code} />
                            </Suspense>
                        ) : (
                            <div className="flex min-h-[220px] items-center justify-center p-8 text-center">
                                <div>
                                    <p className="text-sm font-medium text-white/60">Source unavailable for this preview.</p>
                                    <p className="mt-2 text-xs text-white/30">Check the source registry mapping before copying.</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
