import { PrismLight } from "react-syntax-highlighter";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

PrismLight.registerLanguage("tsx", tsx);

export default function SyntaxHighlighter({ code }: { code: string }) {
  return (
    <PrismLight
      language="tsx"
      style={vscDarkPlus}
      customStyle={{ margin: 0, padding: "2rem", background: "transparent", fontSize: "0.875rem", lineHeight: "1.6" }}
      codeTagProps={{ style: { fontFamily: "var(--font-mono)" } }}
    >
      {code}
    </PrismLight>
  );
}
