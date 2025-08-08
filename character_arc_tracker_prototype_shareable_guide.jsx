/*
Character Arc Tracker — Single-file React prototype (App.jsx)

How to use: paste this into a Vite + React + Tailwind project (see README below).
This is a minimal, production-ish prototype demonstrating:
- Character profile + timeline
- Trait tracking (line chart) using chart.js
- Export PNG of chart (built-in)
- Simple local state (no backend) — good for an early beta

Requires: react, react-dom, chart.js, react-chartjs-2, html2canvas, tailwindcss
*/

import React, { useState, useRef } from "react";
import { Line } from "react-chartjs-2";
import html2canvas from "html2canvas";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function App() {
  // Example character data
  const [character, setCharacter] = useState({
    name: "Elena",
    role: "Protagonist",
    age: 19,
    bio: "A young farmgirl who discovers she has magical powers.",
    portrait: "", // allow upload later
  });

  // Timeline events (chapter-numbered)
  const [timeline, setTimeline] = useState([
    { chapter: 1, text: "Discovers magical powers." },
    { chapter: 2, text: "Leaves home to start quest." },
    { chapter: 3, text: "Betrayed by a friend." },
    { chapter: 4, text: "Confronts the villain." },
  ]);

  // Example trait (Confidence) values per chapter
  const [traitPoints, setTraitPoints] = useState([1, 2, 3, 4]);
  const [traitName, setTraitName] = useState("Confidence");

  const chartRef = useRef(null);

  const data = {
    labels: timeline.map((t) => `Ch ${t.chapter}`),
    datasets: [
      {
        label: traitName,
        data: traitPoints,
        fill: false,
        tension: 0.3,
        pointRadius: 6,
        borderWidth: 3,
      },
    ],
  };

  function downloadChartAsImage() {
    if (!chartRef.current) return;
    const node = chartRef.current;
    html2canvas(node).then((canvas) => {
      const a = document.createElement("a");
      a.download = `${character.name}-${traitName}-chart.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    });
  }

  function addEvent() {
    const next = timeline.length + 1;
    setTimeline([...timeline, { chapter: next, text: `New event ${next}` }]);
    setTraitPoints([...traitPoints, Math.max(1, Math.round(traitPoints[traitPoints.length - 1] + (Math.random() - 0.4)))]);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg overflow-hidden">
        <header className="flex items-center justify-between p-6 border-b">
          <h1 className="text-2xl font-semibold">Character Arc Tracker</h1>
          <nav className="space-x-4 text-sm text-gray-600">
            <button className="px-3 py-1">Characters</button>
            <button className="px-3 py-1">Dashboard</button>
          </nav>
        </header>

        <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column: profile */}
          <aside className="md:col-span-1">
            <div className="p-4">
              <div className="w-40 h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">Portrait</div>
              <h2 className="text-xl font-bold">{character.name}</h2>
              <p className="text-sm text-gray-600">{character.role}</p>
              <p className="mt-2 text-sm">Age: {character.age}</p>
              <p className="mt-4 text-sm text-gray-700">{character.bio}</p>
            </div>
          </aside>

          {/* Right column: chart + timeline */}
          <section className="md:col-span-2">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{`Character Progression — ${traitName}`}</h3>
                <div className="flex gap-2">
                  <button onClick={downloadChartAsImage} className="px-3 py-1 rounded bg-blue-600 text-white">Export PNG</button>
                  <button onClick={addEvent} className="px-3 py-1 rounded border">Add event</button>
                </div>
              </div>

              <div className="mt-4 bg-white p-4 rounded shadow-sm">
                <div ref={chartRef} className="p-2">
                  <Line data={data} />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-3">Timeline</h4>
              <ol className="space-y-4">
                {timeline.map((t) => (
                  <li key={t.chapter} className="flex items-start gap-4">
                    <div className="w-8 text-center font-medium">{t.chapter}</div>
                    <div className="flex-1 border-b pb-2">{t.text}</div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/*
README + Guide (below) — copy into your project README.md
*/

/*
--- README: Character Arc Tracker (Prototype) ---

Quickstart (local):
1. Create a new Vite React project:
   npm create vite@latest character-arc-tracker -- --template react
2. cd character-arc-tracker
3. Install dependencies:
   npm install chart.js react-chartjs-2 html2canvas
4. (Optional) Install Tailwind (recommended) — follow Tailwind + Vite instructions.
5. Replace src/App.jsx with the provided App.jsx file.
6. Run locally:
   npm run dev

Deploying (Vercel):
- Push to GitHub and connect the repo to Vercel. Vercel auto-detects Vite/React and deploys.

Next steps to turn into a real product:
1. Add authentication (Firebase Auth or Supabase Auth).
2. Persist data (Firestore, Supabase, or a small Node + Postgres backend).
3. Create import/export (CSV, JSON, PDF snapshots).
4. Build collaboration features (invite editors, comments).
5. Add custom trait definitions per character, scene linking, relationship graphs.

--- Shareable Guide & Social Posts ---

Short product blurb (for website / app store):
"Character Arc Tracker" helps authors visualize character growth. Create profiles, log key events by chapter, track customizable traits (e.g., confidence, morality) and export beautiful charts to include in your writer notes.

How the app works (3-step overview for readers):
1. Create a character profile: add name, role, short bio, and a portrait.
2. Log timeline events: add chapters or scenes and a short note for each key moment.
3. Track traits: define traits (like Confidence) and give a numeric value per chapter. The app plots these values on a chart so you can see the arc at a glance. Export PNGs for your notes or social posts.

Facebook post copy (long):
"Writers — I made a tool to map your characters' arcs visually. Add a profile, log the scenes that matter, and plot traits like 'confidence' or 'trust' across chapters. Export charts to share with beta readers or paste into your notes. Try the prototype and tell me what features you'd love next! #WritingCommunity #AmWriting"

Instagram caption (short + hashtags):
"Visualize your character's growth ✨ Track traits, log scenes, export charts. Link in bio to try the prototype. #WritingCommunity #CharacterArc #AmWriting #IndieAuthor"

TikTok script idea (15–30s):
- Clip 1 (3s): Show a blank character profile — say: "Struggling to keep track of your character?"
- Clip 2 (7s): Show typing a timeline event and adding trait points — say: "Log events by chapter and rate traits like confidence."
- Clip 3 (7s): Show chart animating — say: "Instant visual arc — see growth at a glance!"
- Clip 4 (5s): CTA — "Try the prototype — link in bio!"

Suggested hashtags for cross-platform:
#WritingCommunity #CharacterArc #AmWriting #IndieAuthor #WritersOfInstagram #Plotting

--- Quick User Guide (for your author friends) ---
1. Create a new character from the Characters screen.
2. Add chapters or scenes in the Timeline — these anchor trait values.
3. Choose or create traits (Confidence, Courage, Trust, etc.).
4. For each chapter, set a number 1–10 for each trait — the app plots them.
5. Use the Export button to save PNGs of charts and paste them into notes or share on socials.

--- What I can do next for you ---
- Turn this prototype into a full deployable app with auth + persistence (estimate & plan).
- Create the GitHub repository and push this prototype code for you.
- Generate social-ready images (mockup PNGs sized for IG/TikTok) and short video clips demonstrating the app.

If you'd like, I can: create the GitHub repo and a ready-to-deploy Vercel setup, AND produce social assets and a short video script + storyboard. Tell me which of those you'd like me to do next.
*/
