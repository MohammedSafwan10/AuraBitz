import KineticTextPageClient from "./client";

export default function KineticTextPage({ sourceCode }: { sourceCode: string }) {
    return <KineticTextPageClient sourceCode={sourceCode} />;
}
