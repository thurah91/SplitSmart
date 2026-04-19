'use client'
import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

/* ── SVG Icons ─────────────────────────────────────────── */
const IconPlus = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)
const IconUsers = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)
const IconArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)
const IconReceipt = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2z"/><line x1="9" y1="9" x2="15" y2="9"/>
    <line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="12" y2="17"/>
  </svg>
)
const IconLogOut = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
)
const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)
const IconGroup = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

/* ── Shared background particles ───────────────────────── */
const PARTICLES = [
  {left:'5%',  size:2, dur:'14s', delay:'0s'  },
  {left:'14%', size:3, dur:'18s', delay:'3s'  },
  {left:'24%', size:2, dur:'11s', delay:'6s'  },
  {left:'35%', size:4, dur:'16s', delay:'1.5s'},
  {left:'46%', size:2, dur:'20s', delay:'4s'  },
  {left:'57%', size:3, dur:'13s', delay:'8s'  },
  {left:'68%', size:2, dur:'17s', delay:'2s'  },
  {left:'78%', size:4, dur:'15s', delay:'5s'  },
  {left:'88%', size:2, dur:'12s', delay:'9s'  },
  {left:'95%', size:3, dur:'22s', delay:'7s'  },
]

/* ── Styles ─────────────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');

  :root {
    --green-deep:   #0a1a0b;
    --green-dark:   #1a3a1c;
    --green-mid:    #2d5a30;
    --green-light:  #4a8c4e;
    --green-bright: #6abf6e;
    --green-glow:   #8fdb8f;
    --card-bg:      rgba(6,14,7,0.82);
    --card-border:  rgba(74,140,78,0.14);
    --input-bg:     rgba(45,90,48,0.22);
    --input-border: rgba(74,140,78,0.32);
    --input-focus:  rgba(106,191,110,0.55);
    --text-primary: #e8f5e8;
    --text-muted:   rgba(232,245,232,0.45);
    --text-dim:     rgba(232,245,232,0.28);
  }

  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

  body { background:var(--green-deep); }

  .dash-wrap {
    min-height:100vh;
    font-family:'DM Sans',sans-serif;
    background:var(--green-deep);
    display:flex; flex-direction:column;
    position:relative; overflow-x:hidden;
  }

  /* ── BG layers ── */
  .bg-grid {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:radial-gradient(circle,rgba(74,140,78,.15) 1px,transparent 1px);
    background-size:28px 28px;
    animation:gridPulse 9s ease-in-out infinite;
  }
  @keyframes gridPulse { 0%,100%{opacity:.45} 50%{opacity:.9} }

  .bg-aurora {
    position:fixed; inset:0; z-index:1; pointer-events:none;
    background:
      radial-gradient(ellipse 140% 70% at 5% 90%,  rgba(30,92,33,.32) 0%,transparent 60%),
      radial-gradient(ellipse 100% 50% at 95% 10%,  rgba(58,122,61,.25) 0%,transparent 60%),
      radial-gradient(ellipse 70%  40% at 55% 55%,  rgba(20,60,22,.18) 0%,transparent 65%);
    animation:auroraDrift 25s ease-in-out infinite alternate;
  }
  @keyframes auroraDrift {
    0%  {transform:translateX(0)     scale(1);    opacity:.65;}
    40% {transform:translateX(55px)  scale(1.05); opacity:1;  }
    70% {transform:translateX(-35px) scale(.97);  opacity:.8; }
    100%{transform:translateX(20px)  scale(1.03); opacity:.9; }
  }

  .bg-blob { position:fixed; border-radius:50%; filter:blur(90px); pointer-events:none; }
  .bb1 { z-index:2; width:650px;height:650px; background:radial-gradient(circle,rgba(58,122,61,.2),transparent 70%); top:-200px;right:-180px; animation:bb1 15s ease-in-out infinite; }
  .bb2 { z-index:2; width:520px;height:520px; background:radial-gradient(circle,rgba(30,92,33,.18),transparent 70%); bottom:-120px;left:-120px; animation:bb2 20s ease-in-out infinite; }
  .bb3 { z-index:2; width:380px;height:380px; background:radial-gradient(circle,rgba(74,140,78,.14),transparent 70%); top:35%;right:34%; animation:bb3 26s ease-in-out infinite; }
  .bb4 { z-index:2; width:280px;height:280px; background:radial-gradient(circle,rgba(106,191,110,.11),transparent 70%); top:6%;left:16%; animation:bb4 18s ease-in-out infinite; }
  @keyframes bb1 { 0%,100%{transform:translate(0,0) scale(1)} 30%{transform:translate(-50px,40px) scale(1.12)} 70%{transform:translate(30px,-30px) scale(.92)} }
  @keyframes bb2 { 0%,100%{transform:translate(0,0) scale(1)} 40%{transform:translate(60px,-40px) scale(1.10)} 75%{transform:translate(-40px,30px) scale(.91)} }
  @keyframes bb3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-70px,-50px)} }
  @keyframes bb4 { 0%,100%{transform:translate(0,0) scale(1)} 45%{transform:translate(50px,60px) scale(1.14)} 80%{transform:translate(-22px,-30px) scale(.88)} }

  .bg-streak {
    position:fixed; width:1.5px; height:55%; z-index:3; pointer-events:none;
    background:linear-gradient(to bottom,transparent,rgba(106,191,110,.08),transparent);
    top:20%; left:53%; transform:rotate(-18deg); filter:blur(1px);
    animation:streakPulse 12s ease-in-out infinite alternate;
  }
  .bs2{left:30%;height:38%;top:10%;opacity:.45;animation-duration:16s;animation-direction:alternate-reverse;}
  .bs3{left:77%;height:42%;top:28%;opacity:.3;animation-duration:10s;}
  @keyframes streakPulse {0%{opacity:.2;transform:rotate(-18deg) scaleY(.8)}100%{opacity:.8;transform:rotate(-18deg) scaleY(1.3)}}

  .particles { position:fixed;inset:0;pointer-events:none;z-index:3;overflow:hidden; }
  .particle {
    position:absolute; border-radius:50%; background:var(--green-bright); opacity:0;
    animation:pRise var(--dur,12s) var(--delay,0s) ease-in infinite;
  }
  @keyframes pRise {
    0%  {transform:translateY(110vh) scale(0);opacity:0;}
    10% {opacity:.5;}
    90% {opacity:.1;}
    100%{transform:translateY(-10vh) scale(1);opacity:0;}
  }

  /* ── Header ── */
  .dash-header {
    position:sticky; top:0; z-index:50;
    display:flex; align-items:center; justify-content:space-between;
    padding:1.1rem 2.5rem;
    background:rgba(6,14,7,0.75);
    backdrop-filter:blur(20px);
    border-bottom:1px solid rgba(74,140,78,.12);
    animation:slideDown .5s ease both;
  }
  @keyframes slideDown { from{opacity:0;transform:translateY(-16px)} to{opacity:1;transform:translateY(0)} }

  .header-logo {
    font-family:'Bebas Neue',sans-serif;
    font-size:1.4rem; letter-spacing:3px;
    color:var(--green-glow);
    text-shadow:0 0 20px rgba(143,219,143,.4);
  }
  .header-right { display:flex; align-items:center; gap:1.2rem; }
  .header-name { font-size:.8rem; color:var(--text-muted); letter-spacing:.3px; }
  .signout-btn {
    display:flex; align-items:center; gap:.4rem;
    background:none; border:1px solid rgba(74,140,78,.3); border-radius:8px;
    padding:.38rem .8rem; color:var(--text-muted); font-family:'DM Sans',sans-serif;
    font-size:.78rem; letter-spacing:.5px; cursor:pointer;
    transition:border-color .2s,color .2s,background .2s;
  }
  .signout-btn:hover { border-color:rgba(106,191,110,.5); color:var(--text-primary); background:rgba(74,140,78,.1); }

  /* ── Main ── */
  .dash-main {
    position:relative; z-index:10;
    max-width:680px; margin:0 auto;
    padding:2rem 1.5rem 6rem;
    width:100%;
  }

  .dash-top {
    display:flex; align-items:center; justify-content:space-between;
    margin-bottom:2rem;
    animation:fadeUp .6s .1s ease both;
  }
  .dash-title {
    font-family:'Bebas Neue',sans-serif;
    font-size:2rem; letter-spacing:3px;
    color:var(--text-primary);
    text-shadow:0 0 30px rgba(143,219,143,.12);
  }

  @keyframes fadeUp { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }

  /* ── New Group button ── */
  .btn-new-group {
    display:flex; align-items:center; gap:.5rem;
    background:rgba(106,191,110,.12); border:1px solid rgba(106,191,110,.35);
    border-radius:10px; padding:.55rem 1.1rem;
    color:var(--green-bright); font-family:'DM Sans',sans-serif;
    font-size:.82rem; font-weight:600; letter-spacing:.8px; cursor:pointer;
    transition:background .2s,box-shadow .2s,transform .15s;
  }
  .btn-new-group:hover {
    background:rgba(106,191,110,.2);
    box-shadow:0 0 18px rgba(106,191,110,.25);
    transform:translateY(-1px);
  }

  /* ── Empty state ── */
  .empty-state {
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    padding:5rem 2rem; text-align:center;
    color:var(--text-muted);
    animation:fadeUp .7s .2s ease both;
  }
  .empty-icon {
    width:64px; height:64px; border-radius:18px;
    background:rgba(45,90,48,.3); border:1px solid rgba(74,140,78,.2);
    display:flex; align-items:center; justify-content:center;
    color:rgba(106,191,110,.5); margin-bottom:1.2rem;
  }
  .empty-title { font-size:1rem; font-weight:500; color:rgba(232,245,232,.6); margin-bottom:.4rem; }
  .empty-sub { font-size:.82rem; }

  /* ── Group cards ── */
  .groups-list { display:flex; flex-direction:column; gap:.75rem; }
  .group-card {
    display:block; text-decoration:none;
    background:var(--card-bg); border:1px solid var(--card-border);
    border-radius:16px; padding:1.2rem 1.4rem;
    backdrop-filter:blur(16px);
    box-shadow:0 4px 24px rgba(0,0,0,.3),inset 0 1px 0 rgba(143,219,143,.05);
    transition:border-color .25s,box-shadow .25s,transform .2s;
    animation:cardIn .5s ease both;
  }
  .group-card:hover {
    border-color:rgba(106,191,110,.35);
    box-shadow:0 8px 40px rgba(0,0,0,.4),0 0 0 1px rgba(106,191,110,.12);
    transform:translateY(-2px);
  }
  @keyframes cardIn { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }

  .group-card-inner { display:flex; align-items:center; justify-content:space-between; }
  .group-card-left { display:flex; align-items:center; gap:1rem; }
  .group-avatar {
    width:40px; height:40px; border-radius:12px;
    background:linear-gradient(135deg,rgba(45,90,48,.6),rgba(74,140,78,.3));
    border:1px solid rgba(74,140,78,.25);
    display:flex; align-items:center; justify-content:center;
    color:var(--green-bright); flex-shrink:0;
  }
  .group-name { font-size:.95rem; font-weight:600; color:var(--text-primary); letter-spacing:.2px; }
  .group-meta { font-size:.75rem; color:var(--text-muted); margin-top:.2rem; }
  .group-arrow { color:rgba(106,191,110,.4); transition:transform .2s,color .2s; }
  .group-card:hover .group-arrow { color:var(--green-bright); transform:translateX(4px); }

  /* ── Modal ── */
  .modal-overlay {
    position:fixed; inset:0; background:rgba(0,0,0,.6);
    display:flex; align-items:center; justify-content:center;
    padding:1rem; z-index:100;
    backdrop-filter:blur(6px);
    animation:overlayIn .2s ease both;
  }
  @keyframes overlayIn { from{opacity:0} to{opacity:1} }

  .modal-box {
    width:100%; max-width:440px;
    background:rgba(8,18,9,.95); border:1px solid rgba(74,140,78,.2);
    border-radius:22px; padding:2.2rem;
    box-shadow:0 40px 100px rgba(0,0,0,.6),inset 0 1px 0 rgba(143,219,143,.07);
    animation:modalIn .3s ease both;
  }
  @keyframes modalIn { from{opacity:0;transform:translateY(30px) scale(.97)} to{opacity:1;transform:translateY(0) scale(1)} }

  .modal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.6rem; }
  .modal-title { font-family:'Bebas Neue',sans-serif; font-size:1.5rem; letter-spacing:2px; color:var(--text-primary); }
  .modal-close {
    background:none; border:1px solid rgba(74,140,78,.25); border-radius:8px;
    width:32px; height:32px; display:flex; align-items:center; justify-content:center;
    color:var(--text-muted); cursor:pointer; transition:border-color .2s,color .2s;
  }
  .modal-close:hover { border-color:rgba(106,191,110,.4); color:var(--text-primary); }

  /* ── Form fields ── */
  .field { margin-bottom:1rem; }
  .field-label { display:block; font-size:.75rem; font-weight:500; letter-spacing:1px; text-transform:uppercase; color:var(--text-muted); margin-bottom:.5rem; }
  .field-input, .field-textarea {
    width:100%; background:var(--input-bg); border:1px solid var(--input-border);
    border-radius:10px; padding:.78rem 1rem; color:var(--text-primary);
    font-family:'DM Sans',sans-serif; font-size:.85rem; outline:none;
    transition:border-color .2s,background .2s,box-shadow .2s;
    caret-color:var(--green-bright);
  }
  .field-input::placeholder, .field-textarea::placeholder { color:rgba(232,245,232,.25); }
  .field-input:focus, .field-textarea:focus {
    border-color:var(--input-focus); background:rgba(45,90,48,.32);
    box-shadow:0 0 0 3px rgba(106,191,110,.08);
  }
  .field-textarea { resize:none; }
  .field-hint { font-size:.72rem; color:var(--text-dim); margin-top:.4rem; }

  /* ── Modal buttons ── */
  .modal-actions { display:flex; gap:.75rem; margin-top:1.5rem; }
  .btn-cancel {
    flex:1; padding:.82rem; background:none;
    border:1px solid rgba(74,140,78,.25); border-radius:999px;
    color:var(--text-muted); font-family:'DM Sans',sans-serif;
    font-size:.82rem; letter-spacing:1px; cursor:pointer;
    transition:border-color .2s,color .2s;
  }
  .btn-cancel:hover { border-color:rgba(106,191,110,.4); color:var(--text-primary); }
  .btn-confirm {
    flex:1; padding:.82rem; background:#fff;
    border:none; border-radius:999px; color:#0a1a0b;
    font-family:'DM Sans',sans-serif; font-size:.82rem; font-weight:700;
    letter-spacing:1.5px; text-transform:uppercase; cursor:pointer;
    transition:background .2s,box-shadow .2s,transform .15s;
  }
  .btn-confirm:hover:not(:disabled) { background:var(--green-glow); box-shadow:0 0 24px rgba(143,219,143,.35); transform:translateY(-1px); }
  .btn-confirm:disabled { opacity:.45; cursor:not-allowed; }

  /* ── Loading ── */
  .loading-wrap {
    min-height:100vh; display:flex; align-items:center; justify-content:center;
    background:var(--green-deep);
  }
  .loading-dot {
    width:8px; height:8px; border-radius:50%; background:var(--green-bright);
    animation:dotPulse 1.4s ease-in-out infinite both;
    display:inline-block; margin:0 3px;
  }
  .loading-dot:nth-child(2){animation-delay:.16s}
  .loading-dot:nth-child(3){animation-delay:.32s}
  @keyframes dotPulse { 0%,80%,100%{transform:scale(0);opacity:0} 40%{transform:scale(1);opacity:1} }

  @media(max-width:640px){
    .dash-header{padding:1rem 1.2rem;}
    .dash-main{padding:1.5rem 1rem 6rem;}
    .dash-title{font-size:1.6rem;}
  }
`

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [newGroup, setNewGroup] = useState({ name: '', emails: '' })
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    if (status === 'authenticated') fetchGroups()
  }, [status])

  async function fetchGroups() {
    const res = await fetch('/api/groups')
    const data = await res.json()
    setGroups(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  async function createGroup(e) {
    e.preventDefault()
    setCreating(true)
    const memberEmails = newGroup.emails.split(',').map(e => e.trim()).filter(Boolean)
    if (!memberEmails.includes(session.user.email)) memberEmails.push(session.user.email)
    await fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newGroup.name, memberEmails }),
    })
    setCreating(false)
    setShowModal(false)
    setNewGroup({ name: '', emails: '' })
    fetchGroups()
  }

  if (status === 'loading' || loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="loading-wrap">
          <span className="loading-dot" /><span className="loading-dot" /><span className="loading-dot" />
        </div>
      </>
    )
  }

  return (
    <>
      <style>{styles}</style>
      <div className="dash-wrap">
        {/* Background */}
        <div className="bg-grid" />
        <div className="bg-aurora" />
        <div className="bg-blob bb1" /><div className="bg-blob bb2" />
        <div className="bg-blob bb3" /><div className="bg-blob bb4" />
        <div className="bg-streak" />
        <div className="bg-streak bs2" /><div className="bg-streak bs3" />
        <div className="particles">
          {PARTICLES.map((p, i) => (
            <div key={i} className="particle"
              style={{ left: p.left, width: p.size, height: p.size, '--dur': p.dur, '--delay': p.delay }} />
          ))}
        </div>

        {/* Header */}
        <header className="dash-header">
          <span className="header-logo">SPLITSMART</span>
          <div className="header-right">
            <span className="header-name">{session?.user?.name}</span>
            <button className="signout-btn" onClick={() => signOut({ callbackUrl: '/login' })}>
              <IconLogOut /> Sign out
            </button>
          </div>
        </header>

        {/* Main */}
        <main className="dash-main">
          <div className="dash-top">
            <h2 className="dash-title">Your Groups</h2>
            <button className="btn-new-group" onClick={() => setShowModal(true)}>
              <IconPlus /> New Group
            </button>
          </div>

          {groups.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><IconReceipt /></div>
              <p className="empty-title">No groups yet</p>
              <p className="empty-sub">Create a group to start splitting expenses</p>
            </div>
          ) : (
            <div className="groups-list">
              {groups.map((group, idx) => (
                <Link
                  key={group.id}
                  href={`/dashboard/groups/${group.id}`}
                  className="group-card"
                  style={{ animationDelay: `${idx * 0.07}s` }}
                >
                  <div className="group-card-inner">
                    <div className="group-card-left">
                      <div className="group-avatar"><IconGroup /></div>
                      <div>
                        <p className="group-name">{group.name}</p>
                        <p className="group-meta">
                          {group.expense_count} expense{group.expense_count !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <span className="group-arrow"><IconArrowRight /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
            <div className="modal-box">
              <div className="modal-header">
                <h3 className="modal-title">New Group</h3>
                <button className="modal-close" onClick={() => setShowModal(false)}><IconX /></button>
              </div>
              <form onSubmit={createGroup}>
                <div className="field">
                  <label className="field-label">Group Name</label>
                  <input
                    className="field-input" type="text" required
                    placeholder="e.g. Trip to Phuket"
                    value={newGroup.name}
                    onChange={e => setNewGroup({ ...newGroup, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label">Member Emails</label>
                  <textarea
                    className="field-textarea" rows={3}
                    placeholder="friend1@email.com, friend2@email.com"
                    value={newGroup.emails}
                    onChange={e => setNewGroup({ ...newGroup, emails: e.target.value })}
                  />
                  <p className="field-hint">Separate with commas. You are added automatically.</p>
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn-confirm" disabled={creating}>
                    {creating ? 'Creating…' : 'Create Group'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  )
}