import React, { useState } from 'react';
// Inline Font Awesome Free solid icons (FaClipboard / FaCheck), CC BY 4.0 - replaces react-icons dependency.
const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 384 512" width="1em" height="1em" fill="currentColor" className={className} aria-hidden="true">
    <path d="M384 112v352c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V112c0-26.51 21.49-48-48-48h80c0-35.29 28.71-64 64-64s64 28.71 64 64h80c26.51 0 48 21.49 48 48zM192 40c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24m96 114v-20a6 6 0 0 0-6-6H102a6 6 0 0 0 6 6v20a6 6 0 0 0 6 6h180a6 6 0 0 0 6-6z" />
  </svg>
);
const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor" className={className} aria-hidden="true">
    <path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
  </svg>
);

export interface CodeViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  language?: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({
  code,
  language,
  className = '',
  style,
  ...props
}) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <div
      className={`relative rounded-xl bg-gray-900 text-gray-100 p-4 font-mono text-sm border border-gray-800 shadow-md ${className}`}
      style={style}
      {...props}
    >
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-800">
        <span className="text-xs text-gray-400 font-sans uppercase tracking-wider">
          {language || 'code'}
        </span>
        <button
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 px-2.5 py-1 rounded-md transition-colors"
        >
          {isCopied ? (
            <>
              <CheckIcon className="text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <ClipboardIcon />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto m-0 p-0 text-gray-200">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeViewer;
