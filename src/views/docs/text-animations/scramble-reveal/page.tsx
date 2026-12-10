import ScrambleRevealPageClient from "./client";

export default function ScrambleRevealPage({ sourceCode }: { sourceCode: string }) {
    return <ScrambleRevealPageClient sourceCode={sourceCode} />;
}
