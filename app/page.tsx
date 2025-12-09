// app/page.tsx
import React from "react";

export default function HomePage(): JSX.Element {
  return (
    <main style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 28, marginBottom: 14 }}>Next.js Rendering Modes Demo</h1>

      <p style={{ fontSize: 16, marginBottom: 20 }}>
        This project demonstrates three rendering strategies in the Next.js App Router:
      </p>

      <ul style={{ fontSize: 16, lineHeight: "1.8" }}>
        <li>
          <a href="/about" style={{ color: "#0366d6", textDecoration: "none" }}>
            Static Rendering (SSG) — /about
          </a>
        </li>
        <li>
          <a href="/dashboard" style={{ color: "#0366d6", textDecoration: "none" }}>
            Dynamic Rendering (SSR) — /dashboard
          </a>
        </li>
        <li>
          <a href="/news" style={{ color: "#0366d6", textDecoration: "none" }}>
            Hybrid Rendering (ISR) — /news
          </a>
        </li>
      </ul>

      <p style={{ marginTop: 28, color: "#666" }}>
        Tip: run <code>npm run build</code> and <code>npm start</code> to observe SSG/ISR behaviour locally.
      </p>
    </main>
  );
}
