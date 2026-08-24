"use client";

const linkStyle = { color: "#3b82f6" };

export default function ArasaacLink({ text }: { text: string }) {
  const parts = text.split(
    /(ARASAAC|\(X\)|https?:\/\/[a-z]+\.arasaac\.org(?:\/[^\s]*)?|https?:\/\/arasaac\.org(?:\/[^\s]*)?|[a-z]+\.arasaac\.org(?:\/[^\s]*)?|arasaac\.org(?:\/[^\s]*)?)/g,
  );
  return (
    <span style={{ whiteSpace: "pre-line" }}>
      {parts.map((part, i) => {
        if (!part) {
          return null;
        }
        if (part === "(X)") {
          return (
            <span key={i} style={{ color: "#dc2626", fontWeight: 700 }}>
              (X)
            </span>
          );
        }
        if (part === "ARASAAC") {
          return (
            <a
              key={i}
              href="https://arasaac.org"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
              className="underline font-semibold hover:opacity-80 transition-opacity"
            >
              ARASAAC
            </a>
          );
        }
        if (part.includes(".arasaac.org") || part.startsWith("arasaac.org")) {
          const href = part.startsWith("http") ? part : `https://${part}`;
          const etiqueta = part.replace(/^https?:\/\//, "");
          return (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2563eb", whiteSpace: "nowrap" }}
              className="underline font-bold hover:opacity-80 transition-opacity"
            >
              {etiqueta}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
