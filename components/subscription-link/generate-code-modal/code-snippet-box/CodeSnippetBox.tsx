'use client';

import React from 'react';
import './CodeSnippetBox.scss';
import { FiCopy } from 'react-icons/fi'; // React icon for copy

interface CodeSnippetBoxProps {
  code: string;
}

export default function CodeSnippetBox({ code }: CodeSnippetBoxProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
  };

  // Split code into lines for line-numbering
  const codeLines = code.split('\n');

  return (
    <div className="code-snippet-section">
      <div className="code-header">
        <span className="code-title">Copy code to your site</span>
        <button className="copy-btn" onClick={copyToClipboard} aria-label="Copy code">
          <FiCopy />
        </button>
      </div>

      <pre className="code-body">
        <code>
          {codeLines.map((line, index) => (
            <div key={index} className="code-line">
              <span className="line-number">{index + 1}</span>
              <span className="line-content">{line}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
