// app/about/page.tsx
import React from "react";

export const revalidate = false; // build-time static

export default function AboutPage(): JSX.Element {
  // This log will appear in the server build logs (not the browser console)
  console.log("About (SSG) — built at:", new Date().toISOString());

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>About (Static — SSG)</h1>
      <p>
        This page is statically generated at build time. It uses{" "}
        <code>export const revalidate = false</code>.
      </p>
      <p style={{ marginTop: 12, color: "#555" }}>
        Good for marketing pages and content that changes rarely.
      </p>
    </main>
  );
}
