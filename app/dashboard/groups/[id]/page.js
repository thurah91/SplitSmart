'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

/* ── Icons ──────────────────────────────────────────────── */
const IconArrowLeft = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
)
const IconPlus = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)
const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)
const IconCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const IconDollar = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
)
const IconReceipt = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2z"/><line x1="9" y1="9" x2="15" y2="9"/>
    <line x1="9" y1="13" x2="15" y2="13"/>
  </svg>
)
const IconBalance = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
)
const IconHistory = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="12 8 12 12 14 14"/>
    <path d="M3.05 11a9 9 0 1 0 .5-4.4"/><polyline points="3 3 3 7 7 7"/>
  </svg>
)
const IconCheckCircle = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
)
const IconClipboard = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
)

const PARTICLES = [
  {left:'5%',  size:2, dur:'14s', delay:'0s'  },
  {left:'15%', size:3, dur:'18s', delay:'3s'  },
  {left:'25%', size:2, dur:'11s', delay:'6s'  },
  {left:'36%', size:4, dur:'16s', delay:'1.5s'},
  {left:'47%', size:2, dur:'20s', delay:'4s'  },
  {left:'58%', size:3, dur:'13s', delay:'8s'  },
  {left:'69%', size:2, dur:'17s', delay:'2s'  },
  {left:'79%', size:4, dur:'15s', delay:'5s'  },
  {left:'89%', size:2, dur:'12s', delay:'9s'  },
  {left:'96%', size:3, dur:'22s', delay:'7s'  },
]

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');

  :root {
    --green-deep:   #0a1a0b;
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
    --red-soft:     rgba(224,82,82,0.15);
    --red-border:   rgba(200,60,60,0.28);
  }
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  body { background:var(--green-deep); }

  .grp-wrap {
    min-height:100vh; font-family:'DM Sans',sans-serif;
    background:var(--green-deep); display:flex; flex-direction:column;
    position:relative; overflow-x:hidden;
  }

  /* BG */
  .bg-grid { position:fixed;inset:0;z-index:0;pointer-events:none; background-image:radial-gradient(circle,rgba(74,140,78,.15) 1px,transparent 1px); background-size:28px 28px; animation:gridPulse 9s ease-in-out infinite; }
  @keyframes gridPulse{0%,100%{opacity:.4}50%{opacity:.85}}
  .bg-aurora { position:fixed;inset:0;z-index:1;pointer-events:none; background: radial-gradient(ellipse 140% 70% at 5% 90%,rgba(30,92,33,.3) 0%,transparent 60%), radial-gradient(ellipse 100% 50% at 95% 10%,rgba(58,122,61,.22) 0%,transparent 60%), radial-gradient(ellipse 70% 40% at 55% 55%,rgba(20,60,22,.16) 0%,transparent 65%); animation:auroraDrift 25s ease-in-out infinite alternate; }
  @keyframes auroraDrift{0%{transform:translateX(0) scale(1);opacity:.6}40%{transform:translateX(55px) scale(1.05);opacity:1}70%{transform:translateX(-35px) scale(.97);opacity:.78}100%{transform:translateX(20px) scale(1.03);opacity:.88}}
  .bg-blob{position:fixed;border-radius:50%;filter:blur(90px);pointer-events:none;}
  .bb1{z-index:2;width:650px;height:650px;background:radial-gradient(circle,rgba(58,122,61,.2),transparent 70%);top:-200px;right:-180px;animation:bb1 15s ease-in-out infinite;}
  .bb2{z-index:2;width:520px;height:520px;background:radial-gradient(circle,rgba(30,92,33,.18),transparent 70%);bottom:-120px;left:-120px;animation:bb2 20s ease-in-out infinite;}
  .bb3{z-index:2;width:380px;height:380px;background:radial-gradient(circle,rgba(74,140,78,.14),transparent 70%);top:35%;right:34%;animation:bb3 26s ease-in-out infinite;}
  .bb4{z-index:2;width:280px;height:280px;background:radial-gradient(circle,rgba(106,191,110,.11),transparent 70%);top:6%;left:16%;animation:bb4 18s ease-in-out infinite;}
  @keyframes bb1{0%,100%{transform:translate(0,0) scale(1)}30%{transform:translate(-50px,40px) scale(1.12)}70%{transform:translate(30px,-30px) scale(.92)}}
  @keyframes bb2{0%,100%{transform:translate(0,0) scale(1)}40%{transform:translate(60px,-40px) scale(1.10)}75%{transform:translate(-40px,30px) scale(.91)}}
  @keyframes bb3{0%,100%{transform:translate(0,0)}50%{transform:translate(-70px,-50px)}}
  @keyframes bb4{0%,100%{transform:translate(0,0) scale(1)}45%{transform:translate(50px,60px) scale(1.14)}80%{transform:translate(-22px,-30px) scale(.88)}}
  .bg-streak{position:fixed;width:1.5px;height:55%;z-index:3;pointer-events:none;background:linear-gradient(to bottom,transparent,rgba(106,191,110,.08),transparent);top:20%;left:53%;transform:rotate(-18deg);filter:blur(1px);animation:streakPulse 12s ease-in-out infinite alternate;}
  .bs2{left:30%;height:38%;top:10%;opacity:.4;animation-duration:16s;animation-direction:alternate-reverse;}
  .bs3{left:77%;height:42%;top:28%;opacity:.28;animation-duration:10s;}
  @keyframes streakPulse{0%{opacity:.2;transform:rotate(-18deg) scaleY(.8)}100%{opacity:.75;transform:rotate(-18deg) scaleY(1.3)}}
  .particles{position:fixed;inset:0;pointer-events:none;z-index:3;overflow:hidden;}
  .particle{position:absolute;border-radius:50%;background:var(--green-bright);opacity:0;animation:pRise var(--dur,12s) var(--delay,0s) ease-in infinite;}
  @keyframes pRise{0%{transform:translateY(110vh) scale(0);opacity:0}10%{opacity:.5}90%{opacity:.1}100%{transform:translateY(-10vh) scale(1);opacity:0}}

  /* Header */
  .grp-header {
    position:sticky;top:0;z-index:50;
    display:flex;align-items:center;gap:1rem;
    padding:1.1rem 2.5rem;
    background:rgba(6,14,7,0.75);backdrop-filter:blur(20px);
    border-bottom:1px solid rgba(74,140,78,.12);
    animation:slideDown .5s ease both;
  }
  @keyframes slideDown{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}
  .back-btn {
    display:flex;align-items:center;gap:.4rem;
    background:none;border:1px solid rgba(74,140,78,.25);border-radius:8px;
    padding:.35rem .75rem;color:var(--text-muted);font-family:'DM Sans',sans-serif;
    font-size:.78rem;letter-spacing:.3px;cursor:pointer;text-decoration:none;
    transition:border-color .2s,color .2s;
  }
  .back-btn:hover{border-color:rgba(106,191,110,.4);color:var(--text-primary);}
  .header-logo{font-family:'Bebas Neue',sans-serif;font-size:1.4rem;letter-spacing:3px;color:var(--green-glow);text-shadow:0 0 20px rgba(143,219,143,.4);}

  /* Main */
  .grp-main{position:relative;z-index:10;max-width:680px;margin:0 auto;padding:1.8rem 1.5rem 8rem;width:100%;}

  /* Members */
  .members-row{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.8rem;animation:fadeUp .5s .1s ease both;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  .member-chip{
    display:flex;align-items:center;gap:.4rem;
    padding:.32rem .85rem;border-radius:999px;font-size:.73rem;font-weight:500;letter-spacing:.3px;
    border:1px solid;transition:transform .15s;
  }
  .member-chip:hover{transform:translateY(-1px);}
  .chip-you{background:rgba(106,191,110,.15);border-color:rgba(106,191,110,.35);color:var(--green-glow);}
  .chip-other{background:rgba(45,90,48,.2);border-color:rgba(74,140,78,.22);color:var(--text-muted);}

  /* Tabs */
  .tabs{display:flex;gap:2px;background:rgba(6,14,7,.6);border:1px solid rgba(74,140,78,.14);border-radius:14px;padding:4px;margin-bottom:1.6rem;animation:fadeUp .5s .15s ease both;}
  .tab-btn{
    flex:1;display:flex;align-items:center;justify-content:center;gap:.4rem;
    padding:.6rem .5rem;border:none;border-radius:10px;background:none;
    color:var(--text-muted);font-family:'DM Sans',sans-serif;font-size:.78rem;font-weight:500;
    letter-spacing:.3px;cursor:pointer;transition:background .2s,color .2s,box-shadow .2s;
  }
  .tab-btn.active{background:rgba(45,90,48,.45);color:var(--green-glow);box-shadow:0 0 0 1px rgba(106,191,110,.2),0 2px 8px rgba(0,0,0,.3);}
  .tab-btn:not(.active):hover{color:var(--text-primary);background:rgba(45,90,48,.18);}
  .tab-icon{opacity:.7;}
  .tab-btn.active .tab-icon{opacity:1;}

  /* Cards */
  .card{
    background:var(--card-bg);border:1px solid var(--card-border);border-radius:16px;
    padding:1.2rem 1.4rem;backdrop-filter:blur(14px);
    box-shadow:0 4px 24px rgba(0,0,0,.3),inset 0 1px 0 rgba(143,219,143,.04);
    animation:cardIn .4s ease both;transition:border-color .2s;
  }
  @keyframes cardIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
  .cards-list{display:flex;flex-direction:column;gap:.7rem;}

  /* Balance card */
  .balance-card-inner{display:flex;align-items:center;justify-content:space-between;gap:1rem;}
  .balance-card.my-debt{border-color:rgba(224,82,82,.25);}
  .balance-from{font-size:.85rem;font-weight:500;color:var(--text-primary);}
  .debt-you{color:#f87171;font-weight:600;}
  .debt-other{color:rgba(248,113,113,.7);}
  .balance-to-name{color:var(--green-bright);}
  .balance-amount{font-family:'Bebas Neue',sans-serif;font-size:1.8rem;letter-spacing:2px;color:var(--text-primary);margin-top:.1rem;}
  .settle-btn{
    display:flex;align-items:center;gap:.4rem;
    background:rgba(106,191,110,.15);border:1px solid rgba(106,191,110,.35);
    border-radius:10px;padding:.55rem 1rem;color:var(--green-bright);
    font-family:'DM Sans',sans-serif;font-size:.78rem;font-weight:600;letter-spacing:.5px;
    cursor:pointer;transition:background .2s,box-shadow .2s,transform .15s;white-space:nowrap;
  }
  .settle-btn:hover:not(:disabled){background:rgba(106,191,110,.25);box-shadow:0 0 16px rgba(106,191,110,.2);transform:translateY(-1px);}
  .settle-btn:disabled{opacity:.45;cursor:not-allowed;}
  .awaiting-badge{font-size:.7rem;color:var(--text-dim);background:rgba(45,90,48,.2);border:1px solid rgba(74,140,78,.18);border-radius:999px;padding:.28rem .75rem;letter-spacing:.5px;}

  /* Expense card */
  .expense-inner{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;}
  .expense-desc{font-size:.9rem;font-weight:600;color:var(--text-primary);}
  .expense-meta{font-size:.75rem;color:var(--text-muted);margin-top:.25rem;}
  .expense-date{font-size:.68rem;color:var(--text-dim);margin-top:.18rem;}
  .expense-amount{font-family:'Bebas Neue',sans-serif;font-size:1.5rem;letter-spacing:1.5px;color:var(--text-primary);flex-shrink:0;}

  /* History card */
  .history-inner{display:flex;align-items:flex-start;gap:1rem;}
  .hist-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .hist-icon-settle{background:rgba(106,191,110,.12);border:1px solid rgba(106,191,110,.2);color:var(--green-bright);}
  .hist-icon-expense{background:rgba(45,90,48,.25);border:1px solid rgba(74,140,78,.2);color:rgba(143,219,143,.7);}
  .hist-body{flex:1;}
  .hist-title{font-size:.88rem;font-weight:600;color:var(--text-primary);}
  .hist-sub{font-size:.76rem;color:var(--text-muted);margin-top:.22rem;}
  .hist-date{font-size:.68rem;color:var(--text-dim);margin-top:.18rem;}
  .hist-right{text-align:right;flex-shrink:0;}
  .hist-amount{font-family:'Bebas Neue',sans-serif;font-size:1.4rem;letter-spacing:1.5px;}
  .hist-amount-settle{color:var(--green-bright);}
  .hist-amount-expense{color:var(--text-primary);}
  .hist-badge{display:inline-block;font-size:.65rem;letter-spacing:.5px;padding:.22rem .6rem;border-radius:999px;margin-top:.3rem;text-transform:uppercase;}
  .badge-settle{background:rgba(106,191,110,.1);color:var(--green-bright);border:1px solid rgba(106,191,110,.2);}
  .badge-expense{background:rgba(45,90,48,.2);color:rgba(143,219,143,.6);border:1px solid rgba(74,140,78,.18);}

  /* Empty */
  .empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4rem 2rem;text-align:center;}
  .empty-icon-wrap{width:56px;height:56px;border-radius:16px;background:rgba(45,90,48,.25);border:1px solid rgba(74,140,78,.18);display:flex;align-items:center;justify-content:center;color:rgba(106,191,110,.45);margin-bottom:1rem;}
  .empty-title{font-size:.92rem;font-weight:500;color:rgba(232,245,232,.55);margin-bottom:.35rem;}
  .empty-sub{font-size:.78rem;color:var(--text-dim);}

  /* Error */
  .error-bar{background:rgba(180,40,40,.12);border:1px solid rgba(200,60,60,.25);color:#f87171;border-radius:10px;padding:.65rem 1rem;font-size:.78rem;margin-bottom:1rem;}

  /* FAB */
  .fab{
    position:fixed;bottom:2rem;right:2rem;z-index:40;
    display:flex;align-items:center;gap:.5rem;
    background:#fff;color:#0a1a0b;border:none;border-radius:999px;
    padding:.85rem 1.5rem;font-family:'DM Sans',sans-serif;
    font-size:.82rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
    cursor:pointer;box-shadow:0 8px 32px rgba(0,0,0,.4);
    transition:background .2s,box-shadow .25s,transform .15s;
    animation:fabIn .5s .3s ease both;
  }
  .fab:hover{background:var(--green-glow);box-shadow:0 12px 40px rgba(143,219,143,.35);transform:translateY(-2px);}
  @keyframes fabIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}

  /* Modal */
  .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:flex-end;justify-content:center;padding:1rem;z-index:100;backdrop-filter:blur(6px);animation:overlayIn .2s ease both;}
  @media(min-width:640px){.modal-overlay{align-items:center;}}
  @keyframes overlayIn{from{opacity:0}to{opacity:1}}
  .modal-box{width:100%;max-width:460px;max-height:92vh;overflow-y:auto;background:rgba(8,18,9,.96);border:1px solid rgba(74,140,78,.2);border-radius:22px;padding:2rem;box-shadow:0 40px 100px rgba(0,0,0,.6),inset 0 1px 0 rgba(143,219,143,.07);animation:modalIn .3s ease both;}
  @keyframes modalIn{from{opacity:0;transform:translateY(32px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
  .modal-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem;}
  .modal-title{font-family:'Bebas Neue',sans-serif;font-size:1.45rem;letter-spacing:2px;color:var(--text-primary);}
  .modal-close{background:none;border:1px solid rgba(74,140,78,.25);border-radius:8px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;color:var(--text-muted);cursor:pointer;transition:border-color .2s,color .2s;}
  .modal-close:hover{border-color:rgba(106,191,110,.4);color:var(--text-primary);}

  /* Form */
  .field{margin-bottom:.95rem;}
  .field-label{display:block;font-size:.72rem;font-weight:500;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:.45rem;}
  .field-input,.field-select{width:100%;background:var(--input-bg);border:1px solid var(--input-border);border-radius:10px;padding:.75rem 1rem;color:var(--text-primary);font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;transition:border-color .2s,background .2s,box-shadow .2s;caret-color:var(--green-bright);}
  .field-input::placeholder{color:rgba(232,245,232,.22);}
  .field-input:focus,.field-select:focus{border-color:var(--input-focus);background:rgba(45,90,48,.32);box-shadow:0 0 0 3px rgba(106,191,110,.08);}
  .field-select option{background:#0a1a0b;color:var(--text-primary);}
  .split-toggle{display:flex;gap:.5rem;}
  .split-btn{flex:1;padding:.65rem;background:none;border:1px solid rgba(74,140,78,.25);border-radius:10px;color:var(--text-muted);font-family:'DM Sans',sans-serif;font-size:.8rem;cursor:pointer;transition:all .2s;text-transform:capitalize;}
  .split-btn.active{border-color:rgba(106,191,110,.4);background:rgba(45,90,48,.3);color:var(--green-bright);}
  .custom-member-row{display:flex;align-items:center;gap:.75rem;margin-bottom:.5rem;}
  .custom-member-name{font-size:.8rem;color:var(--text-muted);width:90px;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .modal-actions{display:flex;gap:.75rem;margin-top:1.4rem;}
  .btn-cancel{flex:1;padding:.8rem;background:none;border:1px solid rgba(74,140,78,.25);border-radius:999px;color:var(--text-muted);font-family:'DM Sans',sans-serif;font-size:.82rem;letter-spacing:.8px;cursor:pointer;transition:border-color .2s,color .2s;}
  .btn-cancel:hover{border-color:rgba(106,191,110,.4);color:var(--text-primary);}
  .btn-confirm{flex:1;padding:.8rem;background:#fff;border:none;border-radius:999px;color:#0a1a0b;font-family:'DM Sans',sans-serif;font-size:.82rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;transition:background .2s,box-shadow .2s,transform .15s;}
  .btn-confirm:hover:not(:disabled){background:var(--green-glow);box-shadow:0 0 24px rgba(143,219,143,.35);transform:translateY(-1px);}
  .btn-confirm:disabled{opacity:.45;cursor:not-allowed;}

  /* Loading */
  .loading-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--green-deep);}
  .loading-dot{width:8px;height:8px;border-radius:50%;background:var(--green-bright);animation:dotPulse 1.4s ease-in-out infinite both;display:inline-block;margin:0 3px;}
  .loading-dot:nth-child(2){animation-delay:.16s}.loading-dot:nth-child(3){animation-delay:.32s}
  @keyframes dotPulse{0%,80%,100%{transform:scale(0);opacity:0}40%{transform:scale(1);opacity:1}}

  @media(max-width:640px){
    .grp-header{padding:1rem 1.2rem;}
    .grp-main{padding:1.5rem 1rem 8rem;}
    .balance-amount{font-size:1.5rem;}
    .fab{bottom:1.5rem;right:1.5rem;padding:.75rem 1.2rem;}
  }
`

export default function GroupPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { id } = useParams()

  const [tab, setTab] = useState('balances')
  const [members, setMembers] = useState([])
  const [balances, setBalances] = useState([])
  const [expenses, setExpenses] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [showExpenseModal, setShowExpenseModal] = useState(false)
  const [expForm, setExpForm] = useState({ description:'', amount:'', paidById:'', splitType:'equal', customSplits:{} })
  const [saving, setSaving] = useState(false)
  const [settling, setSettling] = useState(null)
  const [settleError, setSettleError] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
    if (status === 'authenticated') fetchAll()
  }, [status])

  async function fetchAll() {
    setLoading(true)
    const [balRes, expRes, histRes] = await Promise.all([
      fetch(`/api/balances/${id}`),
      fetch(`/api/expenses?groupId=${id}`),
      fetch(`/api/history/${id}`),
    ])
    const balData = await balRes.json()
    const expData = await expRes.json()
    const histData = await histRes.json()
    setMembers(balData.members || [])
    setBalances(balData.balances || [])
    setExpenses(Array.isArray(expData) ? expData : [])
    setHistory(Array.isArray(histData) ? histData : [])
    setLoading(false)
  }

  const getMemberName = uid => members.find(m => m.user_id === uid)?.name || 'Unknown'
  const getCurrentUserId = () => members.find(m => m.email === session?.user?.email)?.user_id
  const formatDateTime = s => new Date(s).toLocaleString('en-US', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })

  async function addExpense(e) {
    e.preventDefault(); setSaving(true)
    const amount = parseFloat(expForm.amount)
    let splits
    if (expForm.splitType === 'equal') {
      const share = parseFloat((amount / members.length).toFixed(2))
      splits = members.map(m => ({ userId: m.user_id, amount: share }))
    } else {
      splits = members.map(m => ({ userId: m.user_id, amount: parseFloat(expForm.customSplits[m.user_id] || 0) }))
    }
    await fetch('/api/expenses', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: expForm.description, amount, groupId: id, paidById: expForm.paidById || getCurrentUserId(), splits }),
    })
    setSaving(false); setShowExpenseModal(false)
    setExpForm({ description:'', amount:'', paidById:'', splitType:'equal', customSplits:{} })
    fetchAll()
  }

  async function settleUp(balance) {
    setSettleError('')
    const currentUserId = getCurrentUserId()
    if (balance.from !== currentUserId) { setSettleError('You can only settle your own debts.'); return }
    setSettling(balance.from)
    const res = await fetch('/api/settle', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ groupId: id, payerId: balance.from, receiverId: balance.to, amount: balance.amount }),
    })
    if (!res.ok) { const d = await res.json(); setSettleError(d.error || 'Failed to settle') }
    setSettling(null); fetchAll()
  }

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="loading-wrap">
          <span className="loading-dot"/><span className="loading-dot"/><span className="loading-dot"/>
        </div>
      </>
    )
  }

  const currentUserId = getCurrentUserId()
  const TABS = [
    { key:'balances', label:'Balances', icon:<IconBalance /> },
    { key:'expenses', label:'Expenses', icon:<IconReceipt /> },
    { key:'history',  label:'History',  icon:<IconHistory />  },
  ]

  return (
    <>
      <style>{styles}</style>
      <div className="grp-wrap">
        {/* BG */}
        <div className="bg-grid"/>
        <div className="bg-aurora"/>
        <div className="bg-blob bb1"/><div className="bg-blob bb2"/>
        <div className="bg-blob bb3"/><div className="bg-blob bb4"/>
        <div className="bg-streak"/><div className="bg-streak bs2"/><div className="bg-streak bs3"/>
        <div className="particles">
          {PARTICLES.map((p,i) => (
            <div key={i} className="particle"
              style={{left:p.left,width:p.size,height:p.size,'--dur':p.dur,'--delay':p.delay}}/>
          ))}
        </div>

        {/* Header */}
        <header className="grp-header">
          <Link href="/dashboard" className="back-btn"><IconArrowLeft /> Back</Link>
          <span className="header-logo">SPLITSMART</span>
        </header>

        <main className="grp-main">
          {/* Members */}
          <div className="members-row">
            {members.map(m => (
              <span key={m.user_id} className={`member-chip ${m.user_id === currentUserId ? 'chip-you' : 'chip-other'}`}>
                {m.name}{m.user_id === currentUserId ? ' (you)' : ''}
              </span>
            ))}
          </div>

          {/* Tabs */}
          <div className="tabs">
            {TABS.map(t => (
              <button key={t.key} className={`tab-btn${tab===t.key?' active':''}`} onClick={()=>setTab(t.key)}>
                <span className="tab-icon">{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          {/* ── Balances ── */}
          {tab === 'balances' && (
            <div>
              {settleError && <div className="error-bar">{settleError}</div>}
              {balances.length === 0 ? (
                <div className="empty">
                  <div className="empty-icon-wrap"><IconCheckCircle /></div>
                  <p className="empty-title">All settled up!</p>
                  <p className="empty-sub">No outstanding balances</p>
                </div>
              ) : (
                <div className="cards-list">
                  {balances.map((b,i) => {
                    const isMyDebt = b.from === currentUserId
                    return (
                      <div key={i} className={`card balance-card${isMyDebt?' my-debt':''}`} style={{animationDelay:`${i*.06}s`}}>
                        <div className="balance-card-inner">
                          <div>
                            <p className="balance-from">
                              <span className={isMyDebt?'debt-you':'debt-other'}>{isMyDebt?'You':getMemberName(b.from)}</span>
                              {' owe'}{isMyDebt?'':'s'}{' '}
                              <span className="balance-to-name">{b.to===currentUserId?'you':getMemberName(b.to)}</span>
                            </p>
                            <p className="balance-amount">${parseFloat(b.amount).toFixed(2)}</p>
                          </div>
                          {isMyDebt ? (
                            <button className="settle-btn" onClick={()=>settleUp(b)} disabled={settling===b.from}>
                              <IconCheck/>{settling===b.from?'Settling…':'Settle Up'}
                            </button>
                          ) : (
                            <span className="awaiting-badge">Awaiting them</span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* ── Expenses ── */}
          {tab === 'expenses' && (
            <div>
              {expenses.length === 0 ? (
                <div className="empty">
                  <div className="empty-icon-wrap"><IconReceipt /></div>
                  <p className="empty-title">No expenses yet</p>
                  <p className="empty-sub">Add the first expense below</p>
                </div>
              ) : (
                <div className="cards-list">
                  {expenses.map((exp,i) => (
                    <div key={exp.id} className="card" style={{animationDelay:`${i*.06}s`}}>
                      <div className="expense-inner">
                        <div>
                          <p className="expense-desc">{exp.description}</p>
                          <p className="expense-meta">Paid by {exp.paid_by_id===currentUserId?'you':exp.paid_by_name}</p>
                          <p className="expense-date">{formatDateTime(exp.created_at)}</p>
                        </div>
                        <p className="expense-amount">${parseFloat(exp.amount).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── History ── */}
          {tab === 'history' && (
            <div>
              {history.length === 0 ? (
                <div className="empty">
                  <div className="empty-icon-wrap"><IconClipboard /></div>
                  <p className="empty-title">No activity yet</p>
                  <p className="empty-sub">Expenses and settlements will appear here</p>
                </div>
              ) : (
                <div className="cards-list">
                  {history.map((item,i) => {
                    const isSettle = item.type==='settlement'
                    return (
                      <div key={item.id} className="card" style={{animationDelay:`${i*.06}s`}}>
                        <div className="history-inner">
                          <div className={`hist-icon ${isSettle?'hist-icon-settle':'hist-icon-expense'}`}>
                            {isSettle?<IconCheck/>:<IconDollar/>}
                          </div>
                          <div className="hist-body">
                            {isSettle ? (
                              <>
                                <p className="hist-title">Settlement</p>
                                <p className="hist-sub">
                                  <span style={{color:'#f87171',fontWeight:600}}>{item.payer_id===currentUserId?'You':item.payer_name}</span>
                                  {' paid '}
                                  <span style={{color:'var(--green-bright)',fontWeight:600}}>{item.receiver_id===currentUserId?'you':item.receiver_name}</span>
                                </p>
                              </>
                            ) : (
                              <>
                                <p className="hist-title">{item.description}</p>
                                <p className="hist-sub">Paid by <strong>{item.paid_by_id===currentUserId?'you':item.paid_by_name}</strong></p>
                              </>
                            )}
                            <p className="hist-date">{formatDateTime(item.date)}</p>
                          </div>
                          <div className="hist-right">
                            <p className={`hist-amount ${isSettle?'hist-amount-settle':'hist-amount-expense'}`}>
                              {isSettle?'+':''}${parseFloat(item.amount).toFixed(2)}
                            </p>
                            <span className={`hist-badge ${isSettle?'badge-settle':'badge-expense'}`}>
                              {isSettle?'settled':'expense'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </main>

        {/* FAB */}
        <button className="fab" onClick={()=>setShowExpenseModal(true)}>
          <IconPlus/> Add Expense
        </button>

        {/* Add Expense Modal */}
        {showExpenseModal && (
          <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setShowExpenseModal(false)}>
            <div className="modal-box">
              <div className="modal-header">
                <h3 className="modal-title">Add Expense</h3>
                <button className="modal-close" onClick={()=>setShowExpenseModal(false)}><IconX/></button>
              </div>
              <form onSubmit={addExpense}>
                <div className="field">
                  <label className="field-label">Description</label>
                  <input className="field-input" type="text" required placeholder="e.g. Dinner at restaurant"
                    value={expForm.description} onChange={e=>setExpForm({...expForm,description:e.target.value})}/>
                </div>
                <div className="field">
                  <label className="field-label">Amount (฿)</label>
                  <input className="field-input" type="number" required min="0.01" step="0.01" placeholder="0.00"
                    value={expForm.amount} onChange={e=>setExpForm({...expForm,amount:e.target.value})}/>
                </div>
                <div className="field">
                  <label className="field-label">Paid by</label>
                  <select className="field-select" required value={expForm.paidById} onChange={e=>setExpForm({...expForm,paidById:e.target.value})}>
                    <option value="">Select member</option>
                    {members.map(m=>(
                      <option key={m.user_id} value={m.user_id}>{m.name}{m.user_id===currentUserId?' (you)':''}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label className="field-label">Split</label>
                  <div className="split-toggle">
                    {['equal','custom'].map(t=>(
                      <button key={t} type="button" className={`split-btn${expForm.splitType===t?' active':''}`}
                        onClick={()=>setExpForm({...expForm,splitType:t})}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                {expForm.splitType==='custom' && (
                  <div className="field">
                    <label className="field-label">Custom amounts</label>
                    {members.map(m=>(
                      <div key={m.user_id} className="custom-member-row">
                        <span className="custom-member-name">{m.user_id===currentUserId?'You':m.name}</span>
                        <input className="field-input" type="number" min="0" step="0.01" placeholder="0.00"
                          value={expForm.customSplits[m.user_id]||''}
                          onChange={e=>setExpForm({...expForm,customSplits:{...expForm.customSplits,[m.user_id]:e.target.value}})}/>
                      </div>
                    ))}
                  </div>
                )}
                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={()=>setShowExpenseModal(false)}>Cancel</button>
                  <button type="submit" className="btn-confirm" disabled={saving}>{saving?'Saving…':'Add Expense'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  )
}