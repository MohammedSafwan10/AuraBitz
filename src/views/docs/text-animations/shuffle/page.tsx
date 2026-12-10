import ShufflePageClient from "./client";

export default function ShuffleTextPage({ sourceCode }: { sourceCode: string }) {
    return <ShufflePageClient sourceCode={sourceCode} />;
}
