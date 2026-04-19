'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const IconUser = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
)
const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)
const IconLock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  :root {
    --green-deep:   #0a1a0b;
    --green-light:  #4a8c4e;
    --green-bright: #6abf6e;
    --green-glow:   #8fdb8f;
    --card-bg:      rgba(6,14,7,0.88);
    --input-bg:     rgba(45,90,48,0.22);
    --input-border: rgba(74,140,78,0.32);
    --input-focus:  rgba(106,191,110,0.55);
    --text-primary: #e8f5e8;
    --text-muted:   rgba(232,245,232,0.45);
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .page-wrap {
    min-height: 100vh;
    font-family: 'DM Sans', sans-serif;
    background: var(--green-deep);
    display: flex; flex-direction: column;
    position: relative; overflow: hidden;
  }

  /* ── Grid ── */
  .bg-grid {
    position: absolute; inset: 0; z-index: 0;
    background-image: radial-gradient(circle, rgba(74,140,78,0.18) 1px, transparent 1px);
    background-size: 28px 28px;
    animation: gridPulse 8s ease-in-out infinite;
    pointer-events: none;
  }
  @keyframes gridPulse { 0%,100%{opacity:.55} 50%{opacity:1} }

  /* ── Aurora ── */
  .bg-aurora {
    position: absolute; inset: 0; z-index: 1; pointer-events: none;
    background:
      radial-gradient(ellipse 130% 65% at 10% 85%, rgba(30,92,33,0.38) 0%, transparent 65%),
      radial-gradient(ellipse 110% 55% at 90% 15%, rgba(58,122,61,0.30) 0%, transparent 60%),
      radial-gradient(ellipse 80%  40% at 55% 50%, rgba(20,60,22,0.22) 0%, transparent 70%);
    animation: auroraDrift 22s ease-in-out infinite alternate;
  }
  @keyframes auroraDrift {
    0%   { transform: translateX(0)     scale(1);    opacity:.7; }
    33%  { transform: translateX(50px)  scale(1.05); opacity:1;  }
    66%  { transform: translateX(-35px) scale(0.97); opacity:.8; }
    100% { transform: translateX(25px)  scale(1.03); opacity:.9; }
  }

  /* ── Blobs ── */
  .bg-blob { position:absolute; border-radius:50%; filter:blur(90px); pointer-events:none; z-index:2; }
  .bg-blob-1 { width:720px; height:720px; background:radial-gradient(circle,rgba(58,122,61,.22),transparent 70%); top:-220px; right:-180px; animation:blob1 14s ease-in-out infinite; }
  .bg-blob-2 { width:560px; height:560px; background:radial-gradient(circle,rgba(30,92,33,.20),transparent 70%); bottom:-130px; left:-130px; animation:blob2 19s ease-in-out infinite; }
  .bg-blob-3 { width:420px; height:420px; background:radial-gradient(circle,rgba(74,140,78,.16),transparent 70%); top:38%; right:36%; animation:blob3 24s ease-in-out infinite; }
  .bg-blob-4 { width:310px; height:310px; background:radial-gradient(circle,rgba(106,191,110,.13),transparent 70%); top:8%; left:18%; animation:blob4 16s ease-in-out infinite; }
  @keyframes blob1 { 0%,100%{transform:translate(0,0) scale(1)} 30%{transform:translate(-55px,45px) scale(1.13)} 70%{transform:translate(35px,-35px) scale(0.92)} }
  @keyframes blob2 { 0%,100%{transform:translate(0,0) scale(1)} 40%{transform:translate(65px,-45px) scale(1.11)} 75%{transform:translate(-45px,35px) scale(0.90)} }
  @keyframes blob3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-75px,-55px)} }
  @keyframes blob4 { 0%,100%{transform:translate(0,0) scale(1)} 45%{transform:translate(55px,65px) scale(1.16)} 80%{transform:translate(-25px,-35px) scale(0.87)} }

  /* ── Particles ── */
  .particles { position:absolute; inset:0; pointer-events:none; z-index:3; overflow:hidden; }
  .particle {
    position:absolute; border-radius:50%; background:var(--green-bright); opacity:0;
    animation: particleRise var(--dur,12s) var(--delay,0s) ease-in infinite;
  }
  @keyframes particleRise {
    0%  { transform:translateY(110vh) scale(0); opacity:0; }
    10% { opacity:.55; }
    90% { opacity:.12; }
    100%{ transform:translateY(-10vh) scale(1); opacity:0; }
  }

  /* ── Streaks ── */
  .bg-streak {
    position:absolute; width:1.5px; height:55%; z-index:3; pointer-events:none;
    background:linear-gradient(to bottom, transparent, rgba(106,191,110,.10), transparent);
    top:20%; left:54%; transform:rotate(-18deg);
    filter:blur(1px);
    animation:streakPulse 11s ease-in-out infinite alternate;
  }
  .bg-streak-2 { left:31%; height:38%; top:12%; opacity:.5; animation-duration:15s; animation-direction:alternate-reverse; }
  .bg-streak-3 { left:78%; height:45%; top:30%; opacity:.35; animation-duration:9s; }
  @keyframes streakPulse { 0%{opacity:.25;transform:rotate(-18deg) scaleY(.8)} 100%{opacity:.85;transform:rotate(-18deg) scaleY(1.25)} }

  /* ── Nav ── */
  .nav { position:relative; z-index:20; display:flex; align-items:center; padding:1.4rem 2.5rem; gap:2rem; }
  .nav-logo { font-family:'Bebas Neue',sans-serif; font-size:1.5rem; letter-spacing:3px; color:var(--green-glow); text-shadow:0 0 24px rgba(143,219,143,.45); margin-right:auto; }
  .nav-link { color:var(--text-muted); text-decoration:none; font-size:.85rem; letter-spacing:.5px; transition:color .2s; }
  .nav-link:hover { color:var(--text-primary); }
  .nav-pill { padding:.38rem 1.1rem; border:1px solid rgba(74,140,78,.55); border-radius:999px; color:var(--text-primary); font-size:.85rem; transition:background .2s,box-shadow .2s; }
  .nav-pill:hover { background:rgba(74,140,78,.18); box-shadow:0 0 14px rgba(106,191,110,.28); }

  /* ── Layout ── */
  .main-layout { flex:1; display:flex; align-items:center; position:relative; z-index:10; padding:1rem 3rem 4rem; gap:2rem; }
  .left-section { flex:1; display:flex; flex-direction:column; justify-content:flex-end; padding-bottom:2rem; animation:fadeUp .7s ease both; }
  .hero-text { font-family:'Bebas Neue',sans-serif; font-size:clamp(2.8rem,6.5vw,5.5rem); line-height:.93; letter-spacing:3px; color:var(--text-primary); text-shadow:0 2px 40px rgba(143,219,143,.12); }
  .hero-sub { margin-top:1.1rem; color:var(--text-muted); font-size:.9rem; font-weight:300; font-style:italic; max-width:260px; line-height:1.65; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }

  /* ── Card ── */
  .auth-card {
    width:100%; max-width:400px;
    background:var(--card-bg);
    border:1px solid rgba(74,140,78,.14);
    border-radius:22px; padding:2.4rem 2.2rem;
    backdrop-filter:blur(24px);
    box-shadow: 0 0 0 1px rgba(143,219,143,.04), 0 40px 100px rgba(0,0,0,.55), inset 0 1px 0 rgba(143,219,143,.07);
    animation:cardIn .65s .1s ease both;
  }
  @keyframes cardIn { from{opacity:0;transform:translateY(28px) scale(.98)} to{opacity:1;transform:translateY(0) scale(1)} }
  .card-title { font-size:1.55rem; font-weight:300; color:var(--text-primary); letter-spacing:.3px; margin-bottom:1.8rem; }

  /* ── Inputs ── */
  .input-group { position:relative; margin-bottom:.9rem; }
  .input-icon { position:absolute; left:13px; top:50%; transform:translateY(-50%); color:var(--green-light); display:flex; align-items:center; pointer-events:none; transition:color .2s; }
  .input-group:focus-within .input-icon { color:var(--green-bright); }
  .input-field {
    width:100%; background:var(--input-bg); border:1px solid var(--input-border); border-radius:10px;
    padding:.78rem 1rem .78rem 2.5rem; color:var(--text-primary);
    font-family:'DM Sans',sans-serif; font-size:.78rem; font-weight:500; letter-spacing:1.2px;
    text-transform:uppercase; outline:none;
    transition:border-color .2s,background .2s,box-shadow .2s; caret-color:var(--green-bright);
  }
  .input-field::placeholder { color:rgba(232,245,232,.3); letter-spacing:1.5px; }
  .input-field:focus { border-color:var(--input-focus); background:rgba(45,90,48,.32); box-shadow:0 0 0 3px rgba(106,191,110,.09); }

  /* ── Strength ── */
  .strength-bar { display:flex; gap:4px; margin-top:5px; padding:0 2px; }
  .strength-seg { flex:1; height:3px; border-radius:2px; background:rgba(74,140,78,.12); transition:background .35s; }
  .strength-seg.weak   { background:#e05252; }
  .strength-seg.ok     { background:#e0b452; }
  .strength-seg.strong { background:var(--green-bright); }

  /* ── Button ── */
  .btn-submit {
    width:100%; padding:.88rem; background:#fff; color:#0a1a0b; border:none; border-radius:999px;
    font-family:'DM Sans',sans-serif; font-size:.82rem; font-weight:700; letter-spacing:2px;
    text-transform:uppercase; cursor:pointer;
    transition:background .2s,transform .15s,box-shadow .25s; margin-top:1rem;
  }
  .btn-submit:hover:not(:disabled) { background:var(--green-glow); box-shadow:0 0 28px rgba(143,219,143,.4); transform:translateY(-1px); }
  .btn-submit:active:not(:disabled) { transform:translateY(0); }
  .btn-submit:disabled { opacity:.45; cursor:not-allowed; }

  .card-footer { text-align:center; margin-top:1.4rem; font-size:.78rem; color:var(--text-muted); }
  .card-footer a { color:var(--green-bright); text-decoration:none; font-weight:500; transition:color .2s; }
  .card-footer a:hover { color:var(--green-glow); }

  .error-msg { background:rgba(180,40,40,.14); border:1px solid rgba(200,60,60,.28); color:#ff8a8a; border-radius:8px; padding:.65rem .9rem; font-size:.78rem; margin-bottom:1rem; }

  @media (max-width:768px) {
    .nav { padding:1.2rem 1.4rem; }
    .main-layout { flex-direction:column; padding:1rem 1.25rem 3rem; }
    .left-section { order:2; align-items:center; text-align:center; padding-bottom:0; }
    .hero-sub { text-align:center; }
    .auth-card { order:1; max-width:100%; padding:2rem 1.4rem; }
  }
`

const PARTICLES = [
  {left:'7%',  size:3, dur:'13s', delay:'0s'  },
  {left:'17%', size:2, dur:'17s', delay:'2.5s'},
  {left:'26%', size:4, dur:'11s', delay:'5s'  },
  {left:'37%', size:2, dur:'15s', delay:'1s'  },
  {left:'49%', size:3, dur:'19s', delay:'3.5s'},
  {left:'60%', size:2, dur:'12s', delay:'7s'  },
  {left:'71%', size:4, dur:'16s', delay:'0.5s'},
  {left:'82%', size:2, dur:'14s', delay:'4s'  },
  {left:'90%', size:3, dur:'10s', delay:'6s'  },
  {left:'44%', size:2, dur:'20s', delay:'9s'  },
  {left:'55%', size:2, dur:'23s', delay:'11s' },
  {left:'33%', size:3, dur:'18s', delay:'8s'  },
]

function getStrength(pw) {
  if (!pw) return 0
  let s = 0
  if (pw.length >= 6) s++
  if (pw.length >= 10) s++
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++
  return Math.min(s, 3)
}

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const strength = getStrength(form.password)

  function segCls(i) {
    if (i >= strength) return 'strength-seg'
    if (strength === 1) return 'strength-seg weak'
    if (strength === 2) return 'strength-seg ok'
    return 'strength-seg strong'
  }

  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true); setError('')
    const res = await fetch('/api/auth/register', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form),
    })
    const data = await res.json()
    setLoading(false)
    if (res.ok) router.push('/login')
    else setError(data.error || 'Registration failed')
  }

  return (
    <>
      <style>{styles}</style>
      <div className="page-wrap">
        <div className="bg-grid" />
        <div className="bg-aurora" />
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
        <div className="bg-blob bg-blob-4" />
        <div className="bg-streak" />
        <div className="bg-streak bg-streak-2" />
        <div className="bg-streak bg-streak-3" />
        <div className="particles">
          {PARTICLES.map((p, i) => (
            <div key={i} className="particle"
              style={{ left:p.left, width:p.size, height:p.size, '--dur':p.dur, '--delay':p.delay }} />
          ))}
        </div>

        <nav className="nav">
          <span className="nav-logo">SPLITSMART</span>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link nav-pill">Contact</a>
        </nav>

        <div className="main-layout">
          <div className="left-section">
            <p className="hero-text">JOIN THE<br />SMART WAY.</p>
            <p className="hero-sub">Split bills, track expenses, settle up — all in one place.</p>
          </div>

          <div className="auth-card">
            <h1 className="card-title">Create account</h1>
            {error && <div className="error-msg">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <span className="input-icon"><IconUser /></span>
                <input className="input-field" type="text" placeholder="Full Name"
                  required value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
              </div>
              <div className="input-group">
                <span className="input-icon"><IconMail /></span>
                <input className="input-field" type="email" placeholder="Email Address"
                  required value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
              </div>
              <div className="input-group">
                <span className="input-icon"><IconLock /></span>
                <input className="input-field" type="password" placeholder="Password (min 6 chars)"
                  required minLength={6} value={form.password}
                  onChange={e => setForm({...form, password:e.target.value})} />
                {form.password && (
                  <div className="strength-bar">
                    <div className={segCls(0)} /><div className={segCls(1)} /><div className={segCls(2)} />
                  </div>
                )}
              </div>
              <button className="btn-submit" type="submit" disabled={loading}>
                {loading ? 'Creating account…' : 'Create Account'}
              </button>
            </form>
            <p className="card-footer">
              Already have an account? <Link href="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}