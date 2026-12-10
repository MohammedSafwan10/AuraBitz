import { Hero04 } from "@/components/blocks/hero-04";
import { CodePreview } from "@/components/site/code-preview";


export default function Hero04Page({ sourceCode }: { sourceCode: string }) {
  return (
    <CodePreview code={sourceCode} immersive>
      <Hero04 />
    </CodePreview>
  );
}
