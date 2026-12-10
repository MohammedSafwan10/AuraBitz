import { Hero01 } from "@/components/blocks/hero-01";
import { CodePreview } from "@/components/site/code-preview";


export default function Hero01Page({ sourceCode }: { sourceCode: string }) {
  return (
    <CodePreview code={sourceCode} immersive>
      <Hero01 />
    </CodePreview>
  );
}
