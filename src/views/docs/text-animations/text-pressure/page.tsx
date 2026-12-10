import TextPressurePageClient from "./client";

export default function TextPressurePage({ sourceCode }: { sourceCode: string }) {
    return <TextPressurePageClient sourceCode={sourceCode} />;
}
