import BlurTextPageClient from "./client";

export default function BlurTextPage({ sourceCode }: { sourceCode: string }) {
    return <BlurTextPageClient sourceCode={sourceCode} />;
}
