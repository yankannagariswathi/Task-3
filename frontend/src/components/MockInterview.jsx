import React, { useState, useRef, useEffect } from "react";

// Toast component
function Toasts({ messages, remove }) {
  return (
    <div className="fixed bottom-3 right-3 z-50 flex flex-col gap-2">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className="px-4 py-2 bg-black/80 text-white rounded-xl shadow-xl flex items-center gap-3 animate-fadein"
        >
          <span>{msg.text}</span>
          <button className="text-2xl leading-none" onClick={() => remove(msg.id)} aria-label="Dismiss">&times;</button>
        </div>
      ))}
    </div>
  );
}

// ProgressBar
function ProgressBar({ current, total }) {
  const pct = Math.max(5, Math.min(100, ((current + 1) / total) * 100));
  return (
    <div className="w-full h-4 bg-gray-200 rounded-full relative mb-7 shadow-inner">
      <div
        className="h-full rounded-full bg-gradient-to-r from-blue-400 to-green-400 transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

// Timer
function Timer({ seconds, onTimeout }) {
  const [t, setT] = useState(seconds);
  useEffect(() => { setT(seconds); }, [seconds]);
  useEffect(() => { if (t <= 0) { onTimeout && onTimeout(); return; }
    const id = setTimeout(() => setT(_ => _ - 1), 1000);
    return () => clearTimeout(id);
  }, [t, onTimeout]);
  return (
    <span className={`font-mono text-xl tracking-wider px-3 rounded-full bg-white/70 shadow ${t<=20?"text-red-600 animate-pulse":"text-blue-700"}`}>
      ⏱ {t}s
    </span>
  );
}

// Static Data
const COMPANIES = {
  product: { label: "Product-Based", icon: "🏢" },
  service: { label: "Service-Based", icon: "🤝" },
  startup: { label: "Startup", icon: "🚀" },
};
const AVATARS = {
  product: "https://avatars.githubusercontent.com/u/6128107?s=200",
  service: "https://avatars.githubusercontent.com/u/9919?s=200",
  startup: "https://avatars.githubusercontent.com/u/2?s=200",
};

const ROUNDS = [
  { type: "Online Coding Test",  icon:"💻",  tip: "Discuss plan, cover edge cases before code." },
  { type: "Technical Interviews",icon:"🧠",  tip: "Link concepts, explain trade-offs, be concise." },
  { type: "System Design Round", icon:"🗺️",  tip: "Think scale, discuss components, draw schema." },
  { type: "HR Round",            icon:"🤝",  tip: "STAR format, reflect honestly & briefly." },
];

// Main
export default function MockInterview({ initialCompanyType }) {
  // Theme (glassmorphism + dark mode ready if needed)
  const [step, setStep] = useState(0);
  const [company, setCompany] = useState(initialCompanyType || "");
  const [session, setSession] = useState("");
  const [idx, setIdx] = useState(0);
  const [q, setQ] = useState(null);
  const [a, setA] = useState("");
  const [history, setHistory] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [fin, setFin] = useState(false);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);
  const inputRef = useRef();
  const [timer, setTimer] = useState(120);

  // Toasts
  const addToast = (text, ms=3400) => {
    const id = ++toastId.current;
    setToasts(arr => [...arr, {id, text}]);
    setTimeout(()=>setToasts(arr=>arr.filter(t=>t.id!==id)), ms);
  };
  const removeToast = (id) => setToasts(arr=>arr.filter(t=>t.id!==id));

  // Timer effect
  useEffect(() => { setTimer(120); }, [q]);
  useEffect(() => {
    let id; if (timer > 0 && q) id = setTimeout(() => setTimer(t=>t-1), 1000);
    if (timer === 0 && q) handleAnswer(false, true);
    return ()=>clearTimeout(id);
  }, [timer, q]); // eslint-disable-line

  // Mock API
  const api = async (url, _, data) => {
    if (url.endsWith("start")) return { session_id: "sess-"+Math.random().toString(36).slice(2,8), question: { round:1, ...ROUNDS[0], question:"Reverse a linked list (O(n))."}, total_rounds:4, };
    if (url.endsWith("answer")) {
      const i = (data.round_number||1); if (i<ROUNDS.length)
        return { question: { round: i+1, ...ROUNDS[i], question: ["Explain prototypal inheritance.",
        "System design: image hosting scale plan.", "Describe a tough team challenge."][i-1] }};
      return {};
    }
    if (url.endsWith("feedback")) return {
        strengths: "Crisp code, logical explanations.",
        weaknesses: "Could show more diagrams/trade-offs.",
        score: "9/10", tips: "Practice whiteboarding, STAR.",
        resources: "Grokking, Neetcode, LeetCode top 100." };
    return {};
  };

  // Begin interview
  const startInterview = async (type) => {
    setStep(1); setCompany(type);
    const d = await api("/mock/start", "post", {company_type:type});
    setSession(d.session_id); setQ(d.question); setIdx(0); setA(""); setFeedback(null); setFin(false); setHistory([]);
    setTimeout(()=>inputRef.current?.focus(),150);
  };

  // On submit/flag/skip
  const handleAnswer = async(flag=false, skip=false) => {
    const val = flag ? "[FLAGGED]" : skip ? "[SKIPPED]" : a;
    if (!val.trim()) return addToast("Enter answer, skip or flag.");
    setHistory(h => [...h, {round: idx+1, ...q, answer: val}]);
    setA("");
    if (idx < ROUNDS.length-1) {
      const res = await api("/mock/answer", "post", { session_id:session, round_number:idx+1, answer: val });
      setIdx(idx+1); setQ(res.question); setTimer(120);
      setTimeout(()=>inputRef.current?.focus(),150);
    } else { setFin(true); setStep(2); fetchFeedback();}
  };

  // Mock feedback fetch
  const fetchFeedback = async () => setFeedback(await api("/mock/feedback","get",{session_id:session}));

  // Company Selection
  if (step === 0)
    return (
      <div className="max-w-4xl mx-auto p-12 rounded-3xl shadow-2xl bg-white text-center my-16">
        <h2 className="text-5xl font-black mb-10 tracking-tight text-blue-900/90">Start Mock Interview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {Object.entries(COMPANIES).map(([k, {label,icon}]) =>
            <button key={k} className="p-12 rounded-2xl text-3xl bg-gradient-to-br from-blue-50 via-white to-blue-100 shadow-lg hover:shadow-2xl transition font-bold flex flex-col items-center border-2 border-transparent hover:border-blue-600"
              onClick={()=>startInterview(k)}
            >
              {icon} <span className="mt-3.5 text-lg">{label}</span>
            </button>
          )}
        </div>
        <Toasts messages={toasts} remove={removeToast} />
      </div>
    );

  // Feedback
  if (step === 2)
    return (
      <div className="max-w-5xl mx-auto p-10 my-12 bg-gray-50/80 rounded-3xl shadow-2xl space-y-10">
        <header className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Interview Complete</h2>
          <span className="text-sm text-gray-400">Session: {session}</span>
        </header>
        <section className="flex flex-col md:flex-row gap-8">
          <div className="bg-green-50/80 rounded-2xl p-6 shadow border flex-1">
            <h3 className="mb-3 text-lg font-bold flex items-center gap-2 text-green-700"><span>💡</span> Feedback</h3>
            <ul className="text-base md:text-sm space-y-2">
              <li><strong>Strengths:</strong> {feedback?.strengths}</li>
              <li><strong>Weaknesses:</strong> {feedback?.weaknesses}</li>
              <li><strong>Score:</strong> {feedback?.score}</li>
              <li><strong>Tips:</strong> {feedback?.tips}</li>
              <li><strong>Resources:</strong> {feedback?.resources}</li>
            </ul>
          </div>
          <div className="bg-blue-50/60 rounded-2xl p-6 shadow border flex-1">
            <h3 className="mb-3 text-lg font-bold flex items-center gap-2 text-blue-700"><span>📝</span> Answer History</h3>
            <ul className="space-y-2 max-h-64 overflow-auto text-xs md:text-sm">
              {history.map((h,i)=>(
                <li key={i} className="bg-white p-2 rounded shadow border">
                  <b>{h.type}</b> <i>(Q{h.round})</i>
                  <div className="truncate">{h.question}</div>
                  <div className="text-blue-800">{h.answer}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <div className="text-center mt-7">
          <button className="px-8 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white text-lg font-bold shadow-2xl" onClick={()=>window.location.reload()}>RESTART</button>
        </div>
        <Toasts messages={toasts} remove={removeToast} />
      </div>
    );

  // Main round UX
  return (
    <div className="max-w-7xl mx-auto my-8 px-2 sm:px-7 py-8 rounded-3xl bg-white shadow-2xl flex flex-col gap-10">
      {/* Big header */}
      <div className="flex flex-col md:flex-row md:items-center gap-8 mb-1">
        <div className="flex gap-5 items-center">
          <img src={AVATARS[company]} className="w-24 h-24 rounded-full border-4 border-blue-200 shadow-lg" alt="avatar"/>
          <div>
            <h2 className="text-4xl font-black tracking-tight text-blue-900">{COMPANIES[company]?.label} Interview</h2>
            <div className="text-md text-gray-500 mt-1">{session}</div>
          </div>
        </div>
        <div className="flex-1 flex flex-col-reverse md:flex-col gap-1 md:items-end justify-end">
          <Timer seconds={timer} onTimeout={()=>handleAnswer(false,true)} />
          <ProgressBar current={idx} total={ROUNDS.length} />
        </div>
      </div>
      {/* Body grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 items-start">
        {/* Main card */}
        <div className="rounded-3xl shadow-xl bg-white border border-blue-100 p-10 flex flex-col gap-7 transition-all animate-fadein">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-4xl">{ROUNDS[idx].icon}</div>
            <h3 className="text-2xl font-bold">{q?.type}</h3>
            <span className="ml-auto text-gray-400 text-lg">{`Round ${idx+1}/${ROUNDS.length}`}</span>
          </div>
          <div className="text-2xl mb-2">{q?.question}</div>
          <div className="text-base text-blue-800 mb-3">{q?.instructions}</div>
          <textarea
            ref={inputRef}
            className="w-full mb-4 p-5 rounded-xl border shadow-inner border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400
              font-medium bg-gradient-to-br from-white to-blue-50 transition"
            rows={7}
            value={a}
            onChange={e=>setA(e.target.value)}
            placeholder="Type your answer here..."
            autoFocus
          />
          <div className="flex gap-4 mb-2 text-xs text-gray-500">
            <span>{a.trim().split(/\s+/).filter(Boolean).length} words</span>
            <span>{a.length} chars</span>
          </div>
          <div className="flex gap-5">
            <button className="flex-1 py-3 rounded-2xl bg-blue-700 text-white font-bold text-lg shadow transition hover:scale-105"
              onClick={()=>handleAnswer(false,false)}>Submit & Next</button>
            <button className="py-3 px-6 rounded-2xl bg-yellow-400 text-white font-bold text-lg shadow hover:bg-yellow-500"
              title="Flag this question" onClick={()=>handleAnswer(true,false)}>Flag</button>
            <button className="py-3 px-6 rounded-2xl bg-gray-200 text-gray-800 font-bold text-lg shadow hover:bg-gray-300"
              title="Skip this round" onClick={()=>handleAnswer(false,true)}>Skip</button>
          </div>
        </div>
        {/* Sidebar: glassmorphism + history */}
        <aside className="space-y-8 sticky top-10">
          <div className="rounded-2xl border shadow bg-white/70 backdrop-blur-xl p-7 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-blue-700 font-bold text-lg"><span>💡</span> Round Tip</div>
            <div className="mt-2 text-base">{ROUNDS[idx].tip}</div>
          </div>
          <div className="rounded-2xl border shadow bg-white/70 backdrop-blur-xl p-7">
            <div className="font-bold text-lg flex items-center gap-2"><span>📝</span> History</div>
            <ul className="mt-3 space-y-2 max-h-52 overflow-y-auto text-xs">
              {history.length===0 ? <li className="text-gray-400">Nothing yet.</li> :
                history.map((h,i)=>(
                  <li key={i} className="bg-white p-2 rounded shadow border"><b>{h.type}:</b> <span className="font-mono ml-1">{h.answer.slice(0,48)}{h.answer.length>48?'...':''}</span></li>
                ))
              }
            </ul>
          </div>
        </aside>
      </div>
      <Toasts messages={toasts} remove={removeToast} />
    </div>
  );
}
