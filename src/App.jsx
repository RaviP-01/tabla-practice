import "./App.css"
import { useState, useEffect } from "react";
import {playBol} from "./sound";

const BEATS = [
  "Dha", "Dhin", "Dhin", "Dha",
  "Dha", "Dhin", "Dhin", "Dha",
  "Dha", "Tin", "Tin", "Ta",
  "Ta", "Dhin", "Dhin", "Dha",
];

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
  return (
    <main className="app">
      <h1>Table Practice</h1>
      <p> Teentaal, 16 beats</p>
      <button onClick={() => setIsPlaying((p) => !p)}>
        {isPlaying ? "Stop" : "Start"}
      </button>
      <input type="range" min="40" max="500" value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}/>
      <span>{bpm} BPM</span>
      <div className="grid">
        {BEATS.map((bol, i) => (
          <div key={i} className={`beat ${i === current ? "active" : "beats"}`}>
            {bol}
          </div>
        ))}
      </div>
    </main>
  );
}