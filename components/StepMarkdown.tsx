"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function StepMarkdown({ source }: { source: string }) {
  return (
    <div className="step-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
