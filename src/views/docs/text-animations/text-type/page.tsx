import TextTypePageClient from "./client";

export default function TextTypePage({ sourceCode }: { sourceCode: string }) {
    return <TextTypePageClient sourceCode={sourceCode} />;
}
