// app/news/page.tsx
import React from "react";

export const revalidate = 60; // ISR: regenerate at most every 60 seconds

type Metrics = { timestamp: string; value: number } | { timestamp: string; value: string };

async function getMetrics(): Promise<Metrics> {
  try {
    const res = await fetch("http://localhost:3000/api/metrics");
    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
    const json = await res.json();
    return json as Metrics;
  } catch (err) {
    // return safe fallback so UI never sees "data is not defined"
    console.error("getMetrics error:", err);
    return { timestamp: "N/A", value: "N/A" };
  }
}

function formatLocal(timestamp: string) {
  try {
    const d = new Date(timestamp);
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return timestamp;
  }
}

export default async function NewsPage(): Promise<JSX.Element> {
  const metrics = await getMetrics();

  return (
    <main style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <h1>News (ISR)</h1>

      <p>
        <strong>Last fetched:</strong>{" "}
        {metrics.timestamp === "N/A" ? "N/A" : formatLocal(metrics.timestamp)}
      </p>

      <p>
        <strong>Value:</strong> {metrics.value}
      </p>

      <p style={{ color: "#666", marginTop: 12 }}>revalidate = 60</p>
    </main>
  );
}
