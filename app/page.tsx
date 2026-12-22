"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark, Heart, RefreshCw, Sparkles, ThumbsDown } from "lucide-react";

type Mood = { name: string; hint: string; color: string; x: string; y: string };
type Pick = { title: string; type: string; description: string; tag: string; mood: string[]; wants: string[]; categories: string[] };

const moods: Mood[] = [
  { name: "Curious", hint: "open to something new", color: "mint", x: "8%", y: "18%" },
  { name: "Happy", hint: "a little extra sunshine", color: "peach", x: "28%", y: "5%" },
  { name: "Calm", hint: "quiet and unhurried", color: "blue", x: "70%", y: "9%" },
  { name: "Inspired", hint: "ideas are arriving", color: "lilac", x: "87%", y: "28%" },
  { name: "Excited", hint: "full of energy", color: "pink", x: "83%", y: "67%" },
  { name: "Nostalgic", hint: "somewhere in the past", color: "gold", x: "66%", y: "83%" },
  { name: "Sad", hint: "a softer kind of day", color: "blue", x: "28%", y: "82%" },
  { name: "Anxious", hint: "a lot on your mind", color: "lilac", x: "5%", y: "62%" },
  { name: "Frustrated", hint: "things feel stuck", color: "peach", x: "47%", y: "92%" },
  { name: "Motivated", hint: "ready to move", color: "mint", x: "47%", y: "1%" },
  { name: "Lonely", hint: "wanting a little connection", color: "pink", x: "2%", y: "39%" },
  { name: "Anything", hint: "let the moment surprise me", color: "gold", x: "96%", y: "48%" }
];

const wants = [
  ["Lift the mood", "A gentle nudge toward brighter"],
  ["Stay right here", "More of what this feeling holds"],
  ["Find a distraction", "Give my mind somewhere else to go"],
  ["Feel understood", "Something that meets me where I am"],
  ["Surprise me", "Take me somewhere unexpected"]
];
const categories = [
  ["A little visual wonder", "Art, photography and beautiful things"],
  ["Watch something", "Short films, clips and stories"],
  ["Do something", "Small activities and experiences"],
  ["Listen", "Music, sound and words"],
  ["Explore the world", "Places, ideas and discoveries"],
  ["Surprise me", "No category. Just follow the thread."]
];

const picks: Pick[] = [
  { title: "A window into another world", type: "Visual discovery", description: "A small collection of atmospheric places, unusual architecture and quiet corners of the world.", tag: "Wander a little", mood: ["Curious", "Calm", "Nostalgic", "Anything"], wants: ["Stay right here", "Surprise me", "Feel understood"], categories: ["A little visual wonder", "Explore the world", "Surprise me"] },
  { title: "Three minutes to reset", type: "Tiny activity", description: "Step away from the screen, stretch your shoulders and notice five things around you. No pressure to do it perfectly.", tag: "A gentle pause", mood: ["Anxious", "Frustrated", "Sad"], wants: ["Lift the mood", "Find a distraction", "Feel understood"], categories: ["Do something", "Surprise me"] },
  { title: "A soundtrack for right now", type: "Listen", description: "Try a mellow instrumental mix: warm textures, unhurried rhythms and enough space to let your thoughts wander.", tag: "Press play", mood: ["Calm", "Sad", "Nostalgic", "Lonely"], wants: ["Stay right here", "Feel understood", "Lift the mood"], categories: ["Listen", "Surprise me"] },
  { title: "Make a tiny moodboard", type: "Creative prompt", description: "Choose three colors, one texture and a place that match this moment. There is no wrong answer.", tag: "Make something", mood: ["Inspired", "Curious", "Motivated"], wants: ["Stay right here", "Surprise me", "Lift the mood"], categories: ["Do something", "A little visual wonder"] },
  { title: "A curious five-minute watch", type: "Watch", description: "Find a short documentary or visual essay about an unexpected subject. Follow the question that catches your attention.", tag: "Follow curiosity", mood: ["Curious", "Excited", "Anything"], wants: ["Find a distraction", "Surprise me", "Lift the mood"], categories: ["Watch something", "Explore the world"] },
  { title: "A small win, chosen by you", type: "Tiny activity", description: "Pick one task that takes less than five minutes. Finish it, then decide whether you want another or a break.", tag: "Build momentum", mood: ["Motivated", "Frustrated", "Anxious"], wants: ["Lift the mood", "Find a distraction"], categories: ["Do something"] },
  { title: "A little pocket of joy", type: "Visual discovery", description: "Look for something delightfully ordinary: a colorful storefront, a funny animal, a beautiful cup or an unexpected cloud.", tag: "Notice the good", mood: ["Happy", "Excited", "Inspired"], wants: ["Stay right here", "Lift the mood"], categories: ["A little visual wonder", "Explore the world", "Surprise me"] },
  { title: "A story from another time", type: "Watch / Listen", description: "Explore a personal story, an old photograph archive or a song that brings a different era close.", tag: "Take a trip back", mood: ["Nostalgic", "Lonely", "Sad"], wants: ["Stay right here", "Feel understood"], categories: ["Watch something", "Listen", "Explore the world"] }
];

export default function Home() {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState("");
  const [want, setWant] = useState("");
  const [category, setCategory] = useState("");
  const [feedback, setFeedback] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<string[]>([]);
  const [learn, setLearn] = useState(true);

  const recommendations = useMemo(() => {
    const ranked = picks.map((p, i) => {
      let score = (p.mood.includes(mood) ? 3 : 0) + (p.wants.includes(want) ? 2 : 0) + (p.categories.includes(category) ? 2 : 0);
      score += feedback[p.title] ?? 0;
      return { ...p, score, i };
    }).sort((a, b) => b.score - a.score || a.i - b.i);
    return ranked.slice(0, 4);
  }, [mood, want, category, feedback]);

  function reset() { setStep(0); setMood(""); setWant(""); setCategory(""); }
  function react(title: string, value: number) {
    if (learn) setFeedback(old => ({ ...old, [title]: (old[title] ?? 0) + value }));
  }
  function toggleSave(title: string) { setSaved(old => old.includes(title) ? old.filter(x => x !== title) : [...old, title]); }

  return (
    <main className="shell">
      <nav className="nav">
        <button className="brand" onClick={reset} aria-label="Moodly home">moodly<span>.</span></button>
        <div className="nav-right"><span className="tiny-note">A little space for right now</span><button className="text-button" onClick={reset}>Start over</button></div>
      </nav>

      {step === 0 && <section className="hero screen-in">
        <div className="orb-field" aria-hidden="true">{moods.map((m, i) => <span key={m.name} className={`orb orb-${m.color} orb-${i}`} style={{ left: m.x, top: m.y, animationDelay: `${i * -0.7}s` }} />)}</div>
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={14}/> A moment, just for you</div>
          <h1>How are you<br/><em>feeling?</em></h1>
          <p className="subhead">No right answer. Just start wherever you are.</p>
          <div className="mood-cloud">
            {moods.map((m, i) => <button key={m.name} className={`mood-pill ${m.color} pill-${i}`} onClick={() => { setMood(m.name); setStep(1); }}>
              <span className="pill-dot"/>{m.name}
            </button>)}
          </div>
          <button className="skip-link" onClick={() => { setMood("Anything"); setStep(1); }}>I’m not sure — surprise me <ArrowRight size={15}/></button>
        </div>
        <div className="hero-foot"><span>TAKE A BREATH</span><span>THERE’S NO WRONG WAY IN</span></div>
      </section>}

      {step === 1 && <section className="flow screen-in">
        <div className="progress"><span className="active"/><span/><span/></div>
        <div className="eyebrow">RIGHT NOW, YOU FEEL <b>{mood.toUpperCase()}</b></div>
        <h2>What would you like<br/><em>from this moment?</em></h2>
        <p className="subhead">You don't have to change how you feel. What sounds good?</p>
        <div className="choice-grid">{wants.map(([name, desc], i) => <button className="choice-card" key={name} onClick={() => { setWant(name); setStep(2); }}><span className="choice-num">0{i + 1}</span><strong>{name}</strong><small>{desc}</small><ArrowRight className="choice-arrow" size={18}/></button>)}</div>
        <button className="back-link" onClick={() => setStep(0)}><ArrowLeft size={15}/> Change feeling</button>
      </section>}

      {step === 2 && <section className="flow screen-in">
        <div className="progress"><span className="active"/><span className="active"/><span/></div>
        <div className="eyebrow">A LITTLE DIRECTION</div>
        <h2>What are you in<br/><em>the mood for?</em></h2>
        <p className="subhead">Choose a path, or leave the choice to us.</p>
        <div className="category-grid">{categories.map(([name, desc], i) => <button className="category-card" key={name} onClick={() => { setCategory(name); setStep(3); }}><span className="category-index">0{i + 1}</span><div><strong>{name}</strong><small>{desc}</small></div><ArrowRight size={17}/></button>)}</div>
        <button className="back-link" onClick={() => setStep(1)}><ArrowLeft size={15}/> Back</button>
      </section>}

      {step === 3 && <section className="results screen-in">
        <div className="progress"><span className="active"/><span className="active"/><span className="active"/></div>
        <div className="result-heading"><div><div className="eyebrow">A FEW THINGS FOR YOUR MOMENT</div><h2>Follow what<br/><em>feels right.</em></h2><p className="subhead">A starting point, not a prescription. Keep what you like and skip the rest.</p></div><button className="restart-round" onClick={reset}><RefreshCw size={17}/><span>New moment</span></button></div>
        <div className="rec-grid">{recommendations.map((p, i) => <article className="rec-card" key={p.title}>
          <div className={`rec-art art-${i}`}><span className="art-orbit orbit-a"/><span className="art-orbit orbit-b"/><span className="art-label">{p.type}</span><span className="art-number">0{i + 1}</span><div className="art-sun"/></div>
          <div className="rec-body"><div className="rec-tag">{p.tag}</div><h3>{p.title}</h3><p>{p.description}</p>
            <div className="rec-actions"><button onClick={() => react(p.title, 2)}><Heart size={15}/> Like</button><button onClick={() => react(p.title, -2)}><ThumbsDown size={15}/> Not for me</button><button className={saved.includes(p.title) ? "is-saved" : ""} onClick={() => toggleSave(p.title)}><Bookmark size={15}/> {saved.includes(p.title) ? "Saved" : "Save"}</button></div>
          </div>
        </article>)}</div>
        <div className="privacy-row"><label><input type="checkbox" checked={learn} onChange={e => setLearn(e.target.checked)}/> Let Moodly learn from my feedback on this device</label><span>{saved.length} saved</span></div>
        <button className="back-link" onClick={() => setStep(2)}><ArrowLeft size={15}/> Change category</button>
      </section>}

      <footer className="footer"><span>moodly<span className="footer-dot">.</span></span><span>Made for the feeling you're in.</span><span className="footer-disclaimer">Not therapy. Not a test. Just discovery.</span></footer>
    </main>
  );
}
