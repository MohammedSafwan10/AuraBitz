import { ArrowRight } from "lucide-react";

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <div className="relative min-h-[80vh] flex items-center justify-center py-24 pb-32">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[600px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
                    <h1 className="grad-text text-5xl md:text-6xl font-extrabold tracking-tighter mb-6">
                        Free under the MIT license
                    </h1>
                    <p className="text-lg text-white/50 font-light leading-relaxed mb-4 max-w-lg mx-auto">
                        Use AuraBitz components in personal and commercial projects.
                    </p>
                    <p className="text-sm text-white/30 font-light leading-relaxed mb-10 max-w-md mx-auto">
                        Include the copyright and license notice when you distribute the software or a substantial portion of it.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="/docs"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-semibold hover:bg-neutral-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                        >
                            Explore components
                            <ArrowRight size={14} />
                        </a>
                        <a
                            href="https://github.com/MohammedSafwan10/AuraBitz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-white border border-white/10 rounded-full text-sm font-medium hover:bg-white/5 transition-colors"
                        >
                            View on GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
