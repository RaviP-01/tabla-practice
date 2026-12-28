import "./App.css"
import { useState, useEffect } from "react";
const BEATS = [
  "Dha", "Dhin", "Dhin", "Dha",
  "Dha", "Dhin", "Dhin", "Dha",
  "Dha", "Tin", "Tin", "Ta",
  "Ta", "Dhin", "Dhin", "Dha",
];

export default function App() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % BEATS.length);
    }, 500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="grid">
      {BEATS.map((bol, i) => (
        <div key={i} className={`beat ${i === current ? "active" : "beats"}`}>
          {bol}
        </div>
      ))}
    </div>
  );
}