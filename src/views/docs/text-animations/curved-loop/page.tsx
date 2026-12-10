import CurvedLoopPageClient from "./client";

export default function CurvedLoopPage({ sourceCode }: { sourceCode: string }) {
    return <CurvedLoopPageClient sourceCode={sourceCode} />;
}
