"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark, ExternalLink, Heart, LoaderCircle, RefreshCw, Sparkles, ThumbsDown } from "lucide-react";

type Mood = { name: string; hint: string; color: string };
type Pick = { title: string; type: string; description: string; tag: string; mood: string[]; wants: string[]; categories: string[]; url?: string; image?: string; source?: string };

const moods: Mood[] = [
  { name: "Curious", hint: "open to something new", color: "mint" },
  { name: "Happy", hint: "a little extra sunshine", color: "peach" },
  { name: "Calm", hint: "quiet and unhurried", color: "blue" },
  { name: "Inspired", hint: "ideas are arriving", color: "lilac" },
  { name: "Excited", hint: "full of energy", color: "pink" },
  { name: "Nostalgic", hint: "somewhere in the past", color: "gold" },
  { name: "Sad", hint: "a softer kind of day", color: "blue" },
  { name: "Anxious", hint: "a lot on your mind", color: "lilac" },
  { name: "Frustrated", hint: "things feel stuck", color: "peach" },
  { name: "Motivated", hint: "ready to move", color: "mint" },
  { name: "Lonely", hint: "wanting a little connection", color: "pink" },
  { name: "Anything", hint: "let the moment surprise me", color: "gold" }
];

const paths: Record<string, string[]> = {
  Happy: ["Keep the good energy going", "Celebrate or share it", "Find something playful", "Explore something delightful"],
  Excited: ["Channel the energy", "Find an adventure", "Discover something thrilling", "Share the excitement"],
  Calm: ["Stay in this peaceful moment", "Explore something beautiful", "Slow down even more", "Find a quiet discovery"],
  Inspired: ["Turn the spark into something", "Explore creative ideas", "Find inspiration elsewhere", "Make something just for fun"],
  Curious: ["Follow a question", "Discover something unexpected", "Learn something fascinating", "Go down a rabbit hole"],
  Nostalgic: ["Revisit a memory", "Explore another era", "Find something familiar", "Share a memory"],
  Sad: ["Find comfort", "Feel understood", "Take a gentle distraction", "Reconnect at your own pace"],
  Anxious: ["Find a little grounding", "Choose something low-stimulation", "Focus on one small thing", "Find reassurance"],
  Frustrated: ["Release some energy", "Get a little space", "Channel it into something", "Reset without pressure"],
  Motivated: ["Build momentum", "Learn a new skill", "Take on a small challenge", "Find your next idea"],
  Lonely: ["Feel a little connection", "Find something comforting", "Share an interest", "Explore a human story"],
  Anything: ["Surprise me", "Explore something new", "Find something beautiful", "Follow a curiosity"]
};
const wantDescriptions: Record<string, string> = {
  "Keep the good energy going": "More of what is already feeling good",
  "Celebrate or share it": "Turn the moment into something memorable",
  "Find something playful": "A little fun, lightness or spontaneity",
  "Explore something delightful": "Follow the things that make you smile",
  "Channel the energy": "Give that excitement somewhere to go",
  "Find an adventure": "Something active, new or unexpected",
  "Discover something thrilling": "A fresh spark for your curiosity",
  "Share the excitement": "Something fun to enjoy with someone",
  "Stay in this peaceful moment": "Keep things gentle and unhurried",
  "Explore something beautiful": "Art, nature and quiet visual details",
  "Slow down even more": "A softer pace and a little breathing room",
  "Find a quiet discovery": "Something subtle and interesting",
  "Turn the spark into something": "Make, write, build or experiment",
  "Explore creative ideas": "See what other people are imagining",
  "Find inspiration elsewhere": "A new perspective or creative spark",
  "Make something just for fun": "Create without needing an outcome",
  "Follow a question": "Let curiosity choose the direction",
  "Discover something unexpected": "A surprising fact, place or story",
  "Learn something fascinating": "A small dose of new knowledge",
  "Go down a rabbit hole": "Follow one interesting thing to another",
  "Revisit a memory": "A familiar sound, image or story",
  "Explore another era": "A little journey into the past",
  "Find something familiar": "Comfort in things you already love",
  "Share a memory": "Bring a meaningful moment back to life",
  "Find comfort": "Something warm, gentle and reassuring",
  "Feel understood": "Stories or sounds that meet you where you are",
  "Take a gentle distraction": "Give your attention somewhere else to rest",
  "Reconnect at your own pace": "A small, low-pressure point of connection",
  "Find a little grounding": "Simple, steady and calming",
  "Choose something low-stimulation": "Less noise, fewer demands",
  "Focus on one small thing": "A manageable next step",
  "Find reassurance": "A kind reminder or supportive perspective",
  "Release some energy": "Move, make noise or change the scene",
  "Get a little space": "Step away and reset on your terms",
  "Channel it into something": "Put the feeling toward a useful outlet",
  "Reset without pressure": "A pause without a productivity goal",
  "Build momentum": "A small win to get moving",
  "Learn a new skill": "Put your energy into something rewarding",
  "Take on a small challenge": "Something with a clear finish line",
  "Find your next idea": "A direction to explore",
  "Feel a little connection": "A shared story or interest",
  "Find something comforting": "A familiar, welcoming experience",
  "Share an interest": "Something you could enjoy with another person",
  "Explore a human story": "A reminder of other people's experiences",
  "Surprise me": "Let Moodly choose a direction",
  "Explore something new": "A fresh idea, place or perspective",
  "Find something beautiful": "A small moment of visual wonder",
  "Follow a curiosity": "See where an interesting thought leads"
};
const categories = [
  ["A little visual wonder", "Art, photography and beautiful things"],
  ["Watch something", "Short films, clips and stories"],
  ["Do something", "Small activities and experiences"],
  ["Listen", "Music, sound and words"],
  ["Explore the world", "Places, ideas and discoveries"],
  ["Surprise me", "No category. Just follow the thread."]
];

const curated: Pick[] = [
  { title: "A little pocket of joy", type: "Visual discovery", description: "Look for something delightfully ordinary: a colorful storefront, a funny animal, a beautiful cup or an unexpected cloud.", tag: "Notice the good", mood: ["Happy", "Excited"], wants: ["Keep the good energy going", "Explore something delightful", "Find something playful"], categories: ["A little visual wonder", "Explore the world", "Surprise me"] },
  { title: "A tiny celebration", type: "Small experience", description: "Choose one song, snack, view or person that makes this moment feel worth celebrating. Make a small ritual out of it.", tag: "Make it a moment", mood: ["Happy", "Excited"], wants: ["Celebrate or share it", "Share the excitement"], categories: ["Do something", "Listen", "Surprise me"] },
  { title: "A playful five-minute challenge", type: "Tiny activity", description: "Try a quick creative or movement challenge. Keep it light: the point is the play, not the result.", tag: "Play a little", mood: ["Happy", "Excited", "Motivated"], wants: ["Find something playful", "Channel the energy", "Take on a small challenge"], categories: ["Do something", "Surprise me"] },
  { title: "A window into another world", type: "Visual discovery", description: "Explore atmospheric places, unusual architecture and quiet corners of the world.", tag: "Wander a little", mood: ["Curious", "Calm", "Nostalgic"], wants: ["Explore something beautiful", "Follow a question", "Explore another era"], categories: ["A little visual wonder", "Explore the world", "Surprise me"] },
  { title: "A gentle pause", type: "Tiny activity", description: "Step away from the screen, stretch your shoulders and notice five things around you. No pressure to do it perfectly.", tag: "A softer moment", mood: ["Anxious", "Frustrated", "Sad"], wants: ["Find a little grounding", "Choose something low-stimulation", "Get a little space"], categories: ["Do something", "Surprise me"] },
  { title: "A soundtrack for right now", type: "Listen", description: "Explore a mellow instrumental sound: warm textures, unhurried rhythms and enough space to let your thoughts wander.", tag: "Press play", mood: ["Calm", "Sad", "Nostalgic", "Lonely"], wants: ["Stay in this peaceful moment", "Find comfort", "Feel understood"], categories: ["Listen", "Surprise me"] },
  { title: "Make a tiny moodboard", type: "Creative prompt", description: "Choose three colors, one texture and a place that match this moment. There is no wrong answer.", tag: "Make something", mood: ["Inspired", "Curious", "Motivated"], wants: ["Turn the spark into something", "Explore creative ideas", "Make something just for fun"], categories: ["Do something", "A little visual wonder"] },
  { title: "A curious five-minute watch", type: "Watch", description: "Find a short documentary or visual essay about an unexpected subject. Follow the question that catches your attention.", tag: "Follow curiosity", mood: ["Curious", "Excited"], wants: ["Discover something unexpected", "Learn something fascinating"], categories: ["Watch something", "Explore the world"] },
  { title: "A small win, chosen by you", type: "Tiny activity", description: "Pick one task that takes less than five minutes. Finish it, then decide whether you want another or a break.", tag: "Build momentum", mood: ["Motivated", "Frustrated"], wants: ["Build momentum", "Focus on one small thing"], categories: ["Do something"] },
  { title: "A story from another time", type: "Watch / Listen", description: "Explore a personal story, an old photograph archive or a song that brings a different era close.", tag: "Take a trip back", mood: ["Nostalgic", "Lonely", "Sad"], wants: ["Revisit a memory", "Explore another era", "Explore a human story"], categories: ["Watch something", "Listen", "Explore the world"] },
  { title: "A small point of connection", type: "Human story", description: "Find an interview, personal essay or community story around an interest you share. Connection can begin with a subject.", tag: "Find a thread", mood: ["Lonely", "Sad"], wants: ["Feel a little connection", "Share an interest", "Feel understood"], categories: ["Watch something", "Explore the world", "Surprise me"] },
  { title: "A creative spark", type: "Creative discovery", description: "Browse a collection of unusual ideas, handmade objects or experimental art and notice what catches your attention.", tag: "Open a door", mood: ["Inspired", "Curious"], wants: ["Find inspiration elsewhere", "Follow a question"], categories: ["A little visual wonder", "Explore the world"] },
  { title: "A little movement break", type: "Tiny activity", description: "Try a short walk, a stretch or a few minutes of movement that feels comfortable for you. Stop whenever you want.", tag: "Change the scene", mood: ["Frustrated", "Anxious", "Excited"], wants: ["Release some energy", "Get a little space", "Channel the energy"], categories: ["Do something"] }
];

type LiveItem = { title: string; description: string; url: string; image?: string; source: string; type: string };

export default function Home() {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState("");
  const [want, setWant] = useState("");
  const [category, setCategory] = useState("");
  const [feedback, setFeedback] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState<string[]>([]);
  const [learn, setLearn] = useState(true);
  const [liveItems, setLiveItems] = useState<LiveItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [liveError, setLiveError] = useState("");

  const recommendations = useMemo(() => {
    const ranked = curated.map((p, i) => {
      const score = (p.mood.includes(mood) ? 5 : 0) + (p.wants.includes(want) ? 4 : 0) + (p.categories.includes(category) ? 3 : 0) + (feedback[p.title] ?? 0);
      return { ...p, score, i };
    }).filter(p => p.score >= 4).sort((a, b) => b.score - a.score || a.i - b.i);
    return ranked.slice(0, 4);
  }, [mood, want, category, feedback]);

  useEffect(() => {
    if (step !== 3) return;
    let active = true;
    setLoading(true); setLiveError(""); setLiveItems([]);
    fetch(`/api/recommendations?mood=${encodeURIComponent(mood)}&want=${encodeURIComponent(want)}&category=${encodeURIComponent(category)}`)
      .then(async r => { if (!r.ok) throw new Error("Live search is temporarily unavailable."); return r.json(); })
      .then(data => { if (active) setLiveItems(data.items ?? []); })
      .catch(() => { if (active) setLiveError("Live sources are temporarily unavailable. Your mood-matched suggestions are still here."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [step, mood, want, category]);

  function reset() { setStep(0); setMood(""); setWant(""); setCategory(""); setLiveItems([]); }
  function react(title: string, value: number) { if (learn) setFeedback(old => ({ ...old, [title]: (old[title] ?? 0) + value })); }
  function toggleSave(title: string) { setSaved(old => old.includes(title) ? old.filter(x => x !== title) : [...old, title]); }

  const tailoredWants = paths[mood] ?? paths.Anything;
  return (
    <main className="shell">
      <nav className="nav">
        <button className="brand" onClick={reset} aria-label="Moodly home">moodly<span>.</span></button>
        <div className="nav-right"><span className="tiny-note">A little space for right now</span><button className="text-button" onClick={reset}>Start over</button></div>
      </nav>

      {step === 0 && <section className="hero screen-in">
        <div className="orb-field" aria-hidden="true">{moods.map((m, i) => <span key={m.name} className={`orb orb-${m.color} orb-${i}`} style={{ left: `${8 + (i * 29) % 84}%`, top: `${12 + (i * 37) % 75}%`, animationDelay: `${i * -0.7}s` }} />)}</div>
        <div className="hero-content">
          <div className="hero-center">
            <div className="eyebrow"><Sparkles size={14}/> A moment, just for you</div>
            <h1>How are you<br/><em>feeling?</em></h1>
            <p className="subhead">No right answer. Just start wherever you are.</p>
          </div>
          <div className="mood-cloud">
            {moods.map((m, i) => <button key={m.name} className={`mood-pill ${m.color} pill-${i}`} title={m.hint} onClick={() => { setMood(m.name); setStep(1); }}>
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
        <div className="choice-grid">{tailoredWants.map((name, i) => <button className="choice-card" key={name} onClick={() => { setWant(name); setStep(2); }}><span className="choice-num">0{i + 1}</span><strong>{name}</strong><small>{wantDescriptions[name] ?? "Choose what feels right in this moment"}</small><ArrowRight className="choice-arrow" size={18}/></button>)}</div>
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
        <div className="result-heading"><div><div className="eyebrow">A FEW THINGS FOR YOUR MOMENT</div><h2>For feeling <em>{mood.toLowerCase()}.</em></h2><p className="subhead">You chose: {want}. Here are some starting points, not prescriptions.</p></div><button className="restart-round" onClick={reset}><RefreshCw size={17}/><span>New moment</span></button></div>
        {loading && <div className="live-status"><LoaderCircle size={16} className="spin"/> Looking for live discoveries from online sources…</div>}
        {liveError && <p className="live-note">{liveError}</p>}
        <div className="rec-grid">
          {recommendations.map((p, i) => <article className="rec-card" key={p.title}>
            <div className={`rec-art art-${i}`}><span className="art-orbit orbit-a"/><span className="art-orbit orbit-b"/><span className="art-label">{p.type}</span><span className="art-number">0{i + 1}</span><div className="art-sun"/></div>
            <div className="rec-body"><div className="rec-tag">{p.tag}</div><h3>{p.title}</h3><p>{p.description}</p>
              <div className="rec-actions"><button onClick={() => react(p.title, 2)}><Heart size={15}/> Like</button><button onClick={() => react(p.title, -2)}><ThumbsDown size={15}/> Not for me</button><button className={saved.includes(p.title) ? "is-saved" : ""} onClick={() => toggleSave(p.title)}><Bookmark size={15}/> {saved.includes(p.title) ? "Saved" : "Save"}</button></div>
            </div>
          </article>)}
          {liveItems.map((item, i) => <article className="rec-card live-card" key={item.url}>
            {item.image ? <div className="live-image" style={{ backgroundImage: `url("${item.image}")` }}><span className="art-label">{item.type}</span></div> : <div className={`rec-art art-${i % 4}`}><span className="art-label">{item.type}</span><div className="art-sun"/></div>}
            <div className="rec-body"><div className="rec-tag">LIVE DISCOVERY · {item.source}</div><h3>{item.title}</h3><p>{item.description}</p>
              <div className="rec-actions"><a href={item.url} target="_blank" rel="noreferrer">Open discovery <ExternalLink size={14}/></a><button onClick={() => toggleSave(item.title)} className={saved.includes(item.title) ? "is-saved" : ""}><Bookmark size={15}/> {saved.includes(item.title) ? "Saved" : "Save"}</button></div>
            </div>
          </article>)}
        </div>
        {!loading && recommendations.length === 0 && liveItems.length === 0 && <p className="live-note">No matches came back for this combination. Try another category or intention.</p>}
        <div className="privacy-row"><label><input type="checkbox" checked={learn} onChange={e => setLearn(e.target.checked)}/> Let Moodly learn from my feedback on this device</label><span>{saved.length} saved</span></div>
        <button className="back-link" onClick={() => setStep(2)}><ArrowLeft size={15}/> Change category</button>
      </section>}

      <footer className="footer"><span>moodly<span className="footer-dot">.</span></span><span>Made for the feeling you're in.</span><span className="footer-disclaimer">Not therapy. Not a test. Just discovery.</span></footer>
    </main>
  );
}
