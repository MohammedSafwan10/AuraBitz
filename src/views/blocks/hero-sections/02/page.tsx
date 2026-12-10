import { Hero02 } from "@/components/blocks/hero-02";
import { CodePreview } from "@/components/site/code-preview";


export default function Hero02Page({ sourceCode }: { sourceCode: string }) {
  return (
    <CodePreview code={sourceCode} immersive>
      <Hero02 />
    </CodePreview>
  );
}
