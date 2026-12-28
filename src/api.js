function getPlayerId() {
  let id = localStorage.getItem("playerId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("playerId", id);
  }
  return id;
}

export async function saveSession(bpm, seconds) {
  const res = await fetch("/api/sessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerId: getPlayerId(), bpm, seconds }),
  });
  if (!res.ok) throw new Error("Could not save session");
}

export async function loadSessions() {
  const res = await fetch(`/api/sessions?playerId=${getPlayerId()}`);
  if (!res.ok) throw new Error("Could not load sessions");
  return res.json();
}