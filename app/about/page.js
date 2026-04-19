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
    --text-primary: #e8f5e8;
    --text-muted:   rgba(232,245,232,0.45);
    --text-sub:     rgba(232,245,232,0.65);
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .page-wrap {
    min-height: 100vh;
    font-family: 'DM Sans', sans-serif;
    background: var(--green-deep);
    display: flex; flex-direction: column;
    position: relative; overflow-x: hidden;
  }

  .bg-grid {
    position: fixed; inset: 0; z-index: 0;
    background-image: radial-gradient(circle, rgba(74,140,78,0.18) 1px, transparent 1px);
    background-size: 28px 28px;
    animation: gridPulse 8s ease-in-out infinite;
    pointer-events: none;
  }
  @keyframes gridPulse { 0%,100%{opacity:.55} 50%{opacity:1} }

  .bg-aurora {
    position: fixed; inset: 0; z-index: 1; pointer-events: none;
    background:
      radial-gradient(ellipse 130% 65% at 10% 85%, rgba(30,92,33,0.38) 0%, transparent 65%),
      radial-gradient(ellipse 110% 55% at 90% 15%, rgba(58,122,61,0.30) 0%, transparent 60%),
      radial-gradient(ellipse 80%  40% at 55% 50%, rgba(20,60,22,0.22) 0%, transparent 70%);
    animation: auroraDrift 22s ease-in-out infinite alternate;
  }
  @keyframes auroraDrift {
    0%   { transform: translateX(0) scale(1); opacity:.7; }
    33%  { transform: translateX(50px) scale(1.05); opacity:1; }
    66%  { transform: translateX(-35px) scale(0.97); opacity:.8; }
    100% { transform: translateX(25px) scale(1.03); opacity:.9; }
  }

  .bg-blob { position:fixed; border-radius:50%; filter:blur(90px); pointer-events:none; z-index:2; }
  .bg-blob-1 { width:720px; height:720px; background:radial-gradient(circle,rgba(58,122,61,.22),transparent 70%); top:-220px; right:-180px; animation:blob1 14s ease-in-out infinite; }
  .bg-blob-2 { width:560px; height:560px; background:radial-gradient(circle,rgba(30,92,33,.20),transparent 70%); bottom:-130px; left:-130px; animation:blob2 19s ease-in-out infinite; }
  .bg-blob-3 { width:420px; height:420px; background:radial-gradient(circle,rgba(74,140,78,.16),transparent 70%); top:38%; right:36%; animation:blob3 24s ease-in-out infinite; }
  .bg-blob-4 { width:310px; height:310px; background:radial-gradient(circle,rgba(106,191,110,.13),transparent 70%); top:8%; left:18%; animation:blob4 16s ease-in-out infinite; }
  @keyframes blob1 { 0%,100%{transform:translate(0,0) scale(1)} 30%{transform:translate(-55px,45px) scale(1.13)} 70%{transform:translate(35px,-35px) scale(0.92)} }
  @keyframes blob2 { 0%,100%{transform:translate(0,0) scale(1)} 40%{transform:translate(65px,-45px) scale(1.11)} 75%{transform:translate(-45px,35px) scale(0.90)} }
  @keyframes blob3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-75px,-55px)} }
  @keyframes blob4 { 0%,100%{transform:translate(0,0) scale(1)} 45%{transform:translate(55px,65px) scale(1.16)} 80%{transform:translate(-25px,-35px) scale(0.87)} }

  .bg-streak { position:fixed; width:1.5px; height:55%; z-index:3; pointer-events:none; background:linear-gradient(to bottom, transparent, rgba(106,191,110,.10), transparent); top:20%; left:54%; transform:rotate(-18deg); filter:blur(1px); animation:streakPulse 11s ease-in-out infinite alternate; }
  .bg-streak-2 { left:31%; height:38%; top:12%; opacity:.5; animation-duration:15s; animation-direction:alternate-reverse; }
  .bg-streak-3 { left:78%; height:45%; top:30%; opacity:.35; animation-duration:9s; }
  @keyframes streakPulse { 0%{opacity:.25;transform:rotate(-18deg) scaleY(.8)} 100%{opacity:.85;transform:rotate(-18deg) scaleY(1.25)} }

  .particles { position:fixed; inset:0; pointer-events:none; z-index:3; overflow:hidden; }
  .particle { position:absolute; border-radius:50%; background:var(--green-bright); opacity:0; animation: particleRise var(--dur,12s) var(--delay,0s) ease-in infinite; }
  @keyframes particleRise { 0%{transform:translateY(110vh) scale(0);opacity:0} 10%{opacity:.55} 90%{opacity:.12} 100%{transform:translateY(-10vh) scale(1);opacity:0} }

  .nav { position:relative; z-index:20; display:flex; align-items:center; padding:1.4rem 2.5rem; gap:2rem; }
  .nav-logo { font-family:'Bebas Neue',sans-serif; font-size:1.5rem; letter-spacing:3px; color:var(--green-glow); text-shadow:0 0 24px rgba(143,219,143,.45); margin-right:auto; text-decoration:none; }
  .nav-link { color:var(--text-muted); text-decoration:none; font-size:.85rem; letter-spacing:.5px; transition:color .2s; }
  .nav-link:hover { color:var(--text-primary); }
  .nav-pill { padding:.38rem 1.1rem; border:1px solid rgba(74,140,78,.55); border-radius:999px; color:var(--text-primary); font-size:.85rem; transition:background .2s,box-shadow .2s; }
  .nav-pill:hover { background:rgba(74,140,78,.18); box-shadow:0 0 14px rgba(106,191,110,.28); }

  .content { position:relative; z-index:10; flex:1; }

  /* ── Hero ── */
  .hero { padding: 5rem 2.5rem 4rem; text-align:center; animation: fadeUp .7s ease both; }
  .hero-badge { display:inline-flex; align-items:center; gap:6px; padding:.35rem 1rem; border:1px solid rgba(106,191,110,.28); border-radius:999px; color:var(--green-bright); font-size:.75rem; letter-spacing:2px; text-transform:uppercase; margin-bottom:1.6rem; }
  .hero-badge svg { width:12px; height:12px; flex-shrink:0; }
  .hero-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(3rem,8vw,6rem); line-height:.9; letter-spacing:3px; color:var(--text-primary); text-shadow:0 2px 40px rgba(143,219,143,.12); }
  .hero-title span { color:var(--green-bright); }
  .hero-sub { margin-top:1.4rem; color:var(--text-sub); font-size:1rem; font-weight:300; font-style:italic; max-width:520px; margin-inline:auto; line-height:1.7; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }

  /* ── Divider ── */
  .divider { width:60px; height:1px; background:linear-gradient(to right, transparent, var(--green-light), transparent); margin:0 auto 4rem; opacity:.5; }

  /* ── Section ── */
  .section { padding:0 2.5rem 5rem; max-width:1100px; margin:0 auto; width:100%; }
  .section-label { font-size:.72rem; letter-spacing:3px; text-transform:uppercase; color:var(--green-bright); margin-bottom:.8rem; }
  .section-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(2rem,5vw,3.2rem); letter-spacing:2px; color:var(--text-primary); line-height:1; margin-bottom:1.2rem; }
  .section-body { color:var(--text-sub); font-size:.92rem; font-weight:300; line-height:1.8; max-width:480px; }

  /* ── Two-col ── */
  .two-col { display:grid; grid-template-columns:1fr 1fr; gap:3rem; align-items:center; }
  .two-col.reverse .col-text { order:2; }
  .two-col.reverse .col-visual { order:1; }

  /* ── Feature cards ── */
  .feat-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
  .feat-card {
    background:var(--card-bg);
    border:1px solid rgba(74,140,78,.14);
    border-radius:16px; padding:1.1rem 1.2rem;
    backdrop-filter:blur(24px);
    box-shadow:inset 0 1px 0 rgba(143,219,143,.06);
    display:flex; gap:12px; align-items:flex-start;
    animation:cardIn .65s ease both;
  }
  @keyframes cardIn { from{opacity:0;transform:translateY(20px) scale(.98)} to{opacity:1;transform:translateY(0) scale(1)} }
  .feat-icon { width:36px; height:36px; border-radius:10px; background:rgba(106,191,110,.1); border:1px solid rgba(106,191,110,.18); display:flex; align-items:center; justify-content:center; flex-shrink:0; color:var(--green-bright); }
  .feat-icon svg { width:16px; height:16px; }
  .feat-title { font-size:.82rem; font-weight:500; color:var(--text-primary); margin-bottom:3px; }
  .feat-desc { font-size:.75rem; color:var(--text-muted); font-weight:300; line-height:1.6; }

  /* ── Highlight card ── */
  .highlight-card {
    background:var(--card-bg);
    border:1px solid rgba(106,191,110,.18);
    border-radius:22px; padding:2.5rem 2rem;
    backdrop-filter:blur(24px);
    box-shadow:0 0 0 1px rgba(143,219,143,.04), 0 40px 100px rgba(0,0,0,.55), inset 0 1px 0 rgba(143,219,143,.07);
    text-align:center;
  }
  .hl-big { font-family:'Bebas Neue',sans-serif; font-size:clamp(1.8rem,4vw,2.8rem); letter-spacing:2px; color:var(--text-primary); line-height:1.1; margin-bottom:.9rem; }
  .hl-big span { color:var(--green-bright); }
  .hl-sub { color:var(--text-muted); font-size:.82rem; font-weight:300; font-style:italic; line-height:1.7; }

  /* ── Story card ── */
  .story-card {
    background:var(--card-bg);
    border:1px solid rgba(74,140,78,.14);
    border-radius:22px; padding:2.2rem 2rem;
    backdrop-filter:blur(24px);
    box-shadow:inset 0 1px 0 rgba(143,219,143,.06);
  }
  .story-quote { font-family:'DM Sans',sans-serif; font-size:.95rem; font-style:italic; font-weight:300; color:var(--text-sub); line-height:1.85; border-left:2px solid var(--green-light); padding-left:1.2rem; margin-bottom:1.2rem; border-radius:0; }
  .story-author { display:flex; align-items:center; gap:10px; }
  .story-dot { width:8px; height:8px; border-radius:50%; background:var(--green-bright); box-shadow:0 0 10px rgba(106,191,110,.5); }
  .story-name { font-size:.75rem; letter-spacing:2px; text-transform:uppercase; color:var(--green-light); }

  /* ── Roadmap pills ── */
  .pill-grid { display:flex; flex-wrap:wrap; gap:10px; margin-top:1.8rem; }
  .roadmap-pill { display:flex; align-items:center; gap:7px; padding:.42rem 1rem; border:1px solid rgba(74,140,78,.32); border-radius:999px; color:var(--text-sub); font-size:.75rem; letter-spacing:.5px; background:rgba(45,90,48,.12); }
  .roadmap-pill svg { width:13px; height:13px; color:var(--green-bright); flex-shrink:0; }

  /* ── CTA ── */
  .cta-section { padding:4rem 2.5rem 5rem; text-align:center; position:relative; z-index:10; }
  .cta-inner { max-width:600px; margin:0 auto; }
  .cta-title { font-family:'Bebas Neue',sans-serif; font-size:clamp(2.5rem,6vw,4rem); letter-spacing:3px; color:var(--text-primary); margin-bottom:.8rem; }
  .cta-sub { color:var(--text-muted); font-size:.88rem; font-weight:300; font-style:italic; margin-bottom:2rem; }
  .cta-btns { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
  .btn-primary { padding:.78rem 2.2rem; background:#fff; color:#0a1a0b; border:none; border-radius:999px; font-family:'DM Sans',sans-serif; font-size:.78rem; font-weight:700; letter-spacing:2px; text-transform:uppercase; cursor:pointer; text-decoration:none; transition:background .2s,box-shadow .2s,transform .15s; display:inline-block; }
  .btn-primary:hover { background:var(--green-glow); box-shadow:0 0 28px rgba(143,219,143,.4); transform:translateY(-1px); }
  .btn-ghost { padding:.78rem 2.2rem; background:transparent; border:1px solid rgba(74,140,78,.45); border-radius:999px; font-family:'DM Sans',sans-serif; font-size:.78rem; font-weight:500; letter-spacing:2px; text-transform:uppercase; cursor:pointer; color:var(--text-sub); text-decoration:none; transition:border-color .2s,color .2s,box-shadow .2s; display:inline-block; }
  .btn-ghost:hover { border-color:rgba(106,191,110,.65); color:var(--text-primary); box-shadow:0 0 14px rgba(106,191,110,.15); }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .nav { padding:1.2rem 1.25rem; }
    .hero { padding:3.5rem 1.25rem 3rem; }
    .section { padding:0 1.25rem 3.5rem; }
    .two-col { grid-template-columns:1fr; gap:2rem; }
    .two-col.reverse .col-text { order:1; }
    .two-col.reverse .col-visual { order:2; }
    .feat-grid { grid-template-columns:1fr; }
    .cta-section { padding:3rem 1.25rem 4rem; }
    .cta-btns { flex-direction:column; align-items:center; }
  }
`

const IconSplit = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3h5v5M8 3H3v5M3 16v5h5M21 16v5h-5M12 12h.01M3 12h4M17 12h4M12 3v4M12 17v4"/>
  </svg>
)
const IconBalance = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18M3 9l4-4 4 4M3 15l4 4 4-4M17 9l4-4-4-4M17 15l4 4-4 4"/>
  </svg>
)
const IconEye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
  </svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5"/>
  </svg>
)
const IconStar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)
const IconTrend = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
  </svg>
)
const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
)
const IconUsers = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)
const IconZap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)
const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:12,height:12}}>
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)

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
  {left:'33%', size:3, dur:'18s', delay:'8s'  },
]

export default function AboutPage() {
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
              style={{ left: p.left, width: p.size, height: p.size, '--dur': p.dur, '--delay': p.delay }} />
          ))}
        </div>

        <nav className="nav">
          <a href="/" className="nav-logo">SPLITSMART</a>
          <a href="/about" className="nav-link">About</a>
          <a href="/contact" className="nav-link nav-pill">Contact</a>
        </nav>

        <div className="content">

          {/* Hero */}
          <section className="hero">
            <div className="hero-badge">
              <IconShield />
              About SplitSmart
            </div>
            <h1 className="hero-title">
              SIMPLE.<br />FAIR.<br /><span>STRESS-FREE.</span>
            </h1>
            <p className="hero-sub">
              Managing shared expenses shouldn't be stressful or awkward. We built SplitSmart to make splitting costs simple, transparent, and fair—for every group, every situation.
            </p>
          </section>

          <div className="divider" />

          {/* What We Do */}
          <div className="section">
            <div className="two-col">
              <div className="col-text">
                <p className="section-label">What we do</p>
                <h2 className="section-title">EVERYTHING YOUR GROUP NEEDS</h2>
                <p className="section-body">
                  With just a few clicks, track expenses, split bills accurately, and see who owes what in real time—no spreadsheets or mental math required.
                </p>
              </div>
              <div className="col-visual">
                <div className="feat-grid">
                  {[
                    { Icon: IconSplit,   title: 'Record effortlessly',   desc: 'Add shared costs in seconds, no friction.' },
                    { Icon: IconBalance, title: 'Equal or custom splits', desc: 'Decide exactly who pays what.' },
                    { Icon: IconEye,     title: 'Clear overview',         desc: 'Every balance at a glance, always live.' },
                    { Icon: IconCheck,   title: 'Settle up quickly',      desc: 'Resolve debts without confusion.' },
                  ].map(({ Icon, title, desc }) => (
                    <div key={title} className="feat-card">
                      <div className="feat-icon"><Icon /></div>
                      <div>
                        <p className="feat-title">{title}</p>
                        <p className="feat-desc">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Why We Built This */}
          <div className="section">
            <div className="two-col reverse">
              <div className="col-text">
                <p className="section-label">Our story</p>
                <h2 className="section-title">WHY WE BUILT THIS</h2>
                <p className="section-body">
                  We created SplitSmart after experiencing firsthand how messy group expenses can get. From trips to daily shared costs, there had to be a better way than keeping notes or relying on memory.
                </p>
              </div>
              <div className="col-visual">
                <div className="story-card">
                  <p className="story-quote">
                    "From trips to daily shared costs, there had to be a better way than keeping notes or relying on memory. So we built a solution that's simple, reliable, and actually enjoyable to use."
                  </p>
                  <div className="story-author">
                    <div className="story-dot" />
                    <span className="story-name">The SplitSmart Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Our Goal */}
          <div className="section">
            <div className="two-col">
              <div className="col-text">
                <p className="section-label">Our goal</p>
                <h2 className="section-title">REMOVE THE FRICTION</h2>
                <p className="section-body">
                  We want to make managing money in groups feel natural. When balances are clear and settling up is effortless, there's no room for misunderstandings—just peace of mind.
                </p>
              </div>
              <div className="col-visual">
                <div className="highlight-card">
                  <p className="hl-big">FOCUS ON<br /><span>WHAT MATTERS.</span></p>
                  <p className="hl-sub">Spend time with people, not worrying about expenses.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Looking Ahead */}
          <div className="section">
            <div style={{textAlign:'center', marginBottom:'2.5rem'}}>
              <p className="section-label" style={{textAlign:'center'}}>Looking ahead</p>
              <h2 className="section-title" style={{textAlign:'center'}}>ALWAYS IMPROVING</h2>
              <p className="section-body" style={{maxWidth:'580px', margin:'0 auto', textAlign:'center'}}>
                We're continuously improving the platform by adding features based on real user needs—smarter splitting options, better insights, or seamless payments.
              </p>
              <div className="pill-grid" style={{justifyContent:'center'}}>
                {[
                  { label: 'Smarter splits',    Icon: IconSplit  },
                  { label: 'Better insights',   Icon: IconTrend  },
                  { label: 'Seamless payments', Icon: IconZap    },
                  { label: 'Group analytics',   Icon: IconUsers  },
                  { label: 'Premium features',  Icon: IconStar   },
                ].map(({ label, Icon }) => (
                  <div key={label} className="roadmap-pill">
                    <Icon />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="cta-section">
          <div className="cta-inner">
            <h2 className="cta-title">READY TO SPLIT SMARTER?</h2>
            <p className="cta-sub">Join thousands of groups who've made shared expenses stress-free.</p>
            <div className="cta-btns">
              <a href="/register" className="btn-primary">Get started free</a>
              <a href="/login" className="btn-ghost">Sign in</a>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
