// app/dashboard/page.tsx
import React from "react";


export const dynamic = "force-dynamic"; // SSR: fresh on every request

type Metrics = { timestamp: string; value: number } | { timestamp: string; value: string };

async function getMetrics(): Promise<Metrics> {
  try {
    const res = await fetch("http://localhost:3000/api/metrics", { cache: "no-store" });
    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
    return (await res.json()) as Metrics;
  } catch (err) {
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



export default async function DashboardPage(): Promise<JSX.Element> {
  const metrics = await getMetrics();

  return (
    <main style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <h1>Dashboard (SSR)</h1>

      <p>
        <strong>Fetched at:</strong>{" "}
        {metrics.timestamp === "N/A" ? "N/A" : formatLocal(metrics.timestamp)}
      </p>

      <p>
        <strong>Value:</strong> {metrics.value}
      </p>

      <p style={{ color: "#666", marginTop: 12 }}>
        (Server-side rendered on every request)
      </p>
    </main>
  );
}
