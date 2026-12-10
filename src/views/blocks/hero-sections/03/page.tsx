import { Hero03 } from "@/components/blocks/hero-03";
import { CodePreview } from "@/components/site/code-preview";


export default function Hero03Page({ sourceCode }: { sourceCode: string }) {
  return (
    <CodePreview code={sourceCode} immersive>
      <Hero03 />
    </CodePreview>
  );
}
