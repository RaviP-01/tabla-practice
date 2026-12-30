import "./App.css"
import { useState, useEffect, useRef } from "react";
import {playBol} from "./sound";
import { saveSession, loadSessions } from "./api";

//Teentaal
const BEATS = [
  "Dha", "Dhin", "Dhin", "Dha",
  "Dha", "Dhin", "Dhin", "Dha",
  "Dha", "Tin", "Tin", "Ta",
  "Ta", "Dhin", "Dhin", "Dha",
];

// Kherwa taal
// const BEATS = [
//   "Ghe", "Ti", "Na", "Na",
//   "Pause", "Ti", "Dha", "Na",
// ];


export default function App() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % BEATS.length);
    }, 60000 / bpm);
    return () => clearInterval(id);
  }, [isPlaying, bpm]);
  useEffect(() => {
    if (!isPlaying) return;
    playBol(BEATS[current]);
  }, [current, isPlaying]);
  const [sessions, setSessions] = useState([]);
  const startedAt = useRef(null);

  useEffect(() => {
    loadSessions().then(setSessions).catch(console.error);
  }, []);

  async function handleToggle() {
    if (!isPlaying) {
      startedAt.current = Date.now();
      setIsPlaying(true);
      return;
    }
    setIsPlaying(false);
    const seconds = Math.round((Date.now() - startedAt.current) / 1000);
    if (seconds < 1) return;
    try {
      await saveSession(bpm, seconds);
      setSessions(await loadSessions());
    } catch (err) {
      console.error(err);
    }
  }
  return (
    <main className="app">
      <h1>Tabla Practice</h1>
      <p> Teentaal, 16 beats</p>
      <button onClick={handleToggle}>
        {isPlaying ? "Stop" : "Start"}
      </button>
      <input type="range" min="40" max="240" value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}/>
      <span>{bpm} BPM</span>
      <div className="grid">
        {BEATS.map((bol, i) => (
          <div key={i} className={`beat ${i === current ? "active" : "beats"}`}>
            {bol}
          </div>
        ))}
      </div>
      {sessions.length > 0 && (
        <section>
          <h2>Recent practice</h2>
          {sessions.map((s) => (
            <div key={s.id}>{s.seconds} seconds at {s.bpm} BPM</div>
          ))}
        </section>
      )}
    </main>
  );
}