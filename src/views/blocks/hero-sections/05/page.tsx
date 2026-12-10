import { Hero05 } from "@/components/blocks/hero-05";
import { CodePreview } from "@/components/site/code-preview";


export default function Hero05Page({ sourceCode }: { sourceCode: string }) {
  return (
    <CodePreview code={sourceCode} immersive>
      <Hero05 />
    </CodePreview>
  );
}
