import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

export function Message({ content }: { content: string }) {
  return (
    <ReactMarkdown
      components={{
        code({ node, inline, className, children, ...props }: any) {
          if (inline) return <code>{children}</code>;
          return (
            <div className="code-block">
              <button
                onClick={() => navigator.clipboard.writeText(String(children))}
              >
                Copy
              </button>
              <SyntaxHighlighter language="ts">{String(children)}</SyntaxHighlighter>
            </div>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
