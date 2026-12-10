
import { getStore } from "@netlify/blobs";

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

export default async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  try {
    const store = getStore("christmas-campaign-championship");

    if (request.method === "GET") {
      const state = await store.get("tournament-state", { type: "json" });
      return json(state ?? null);
    }

    if (request.method !== "POST") {
      return json({ error: "Method not allowed." }, 405);
    }

    const expectedPin = process.env.ADMIN_PIN || "2026";
    const suppliedPin = request.headers.get("x-admin-pin") || "";

    if (suppliedPin !== expectedPin) {
      return json({ error: "Incorrect organiser PIN." }, 401);
    }

    const state = await request.json();

    if (!state || !Array.isArray(state.groups) ||
        !Array.isArray(state.matches) ||
        !Array.isArray(state.news) ||
        !Array.isArray(state.playerStats) ||
        !state.knockoutScores ||
        typeof state.knockoutScores !== "object") {
      return json({ error: "Invalid tournament data." }, 400);
    }

    await store.setJSON("tournament-state", state);
    return json({ ok: true, savedAt: new Date().toISOString() });

  } catch (error) {
    console.error("Tournament data function error:", error);
    return json({ error: "Shared database unavailable." }, 500);
  }
};
