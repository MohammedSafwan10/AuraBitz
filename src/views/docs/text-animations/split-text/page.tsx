import SplitTextPageClient from "./client";

export default function SplitTextPage({ sourceCode }: { sourceCode: string }) {
    return <SplitTextPageClient sourceCode={sourceCode} />;
}
