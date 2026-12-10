import CircularTextPageClient from "./client";

export default function CircularTextPage({ sourceCode }: { sourceCode: string }) {
    return <CircularTextPageClient sourceCode={sourceCode} />;
}
