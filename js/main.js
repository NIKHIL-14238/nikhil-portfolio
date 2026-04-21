/* ============================================================
   OPERATION: NIKHIL — MAIN SCENE ENGINE
   Full CoD MW2-Style Cinematic Story Mode
   ============================================================ */

'use strict';

// ─── STATE ───
let currentScene = 0;
let sceneActive = false;
let rotorLoop = null;

// ─── HELPERS ───
const sleep = ms => new Promise(r => setTimeout(r, ms));
const $ = id => document.getElementById(id);

function showEl(id){ const e = $(id); if(e) e.style.display = ''; }
function hideEl(id){ const e = $(id); if(e) e.style.display = 'none'; }

// Typewriter with MW2 subtitle style
function typewriter(el, text, speed = 30) {
  return new Promise(resolve => {
    el.textContent = '';
    let i = 0;
    const tick = () => {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(tick, speed + (Math.random() * 10));
      } else resolve();
    };
    tick();
  });
}

// Show dialog box MW2 style
async function showDialog(containerEl, speakerEl, lineEl, speaker, text, audioSpeaker) {
  if (!containerEl) return;
  containerEl.style.display = '';
  containerEl.style.animation = 'none';
  speakerEl.textContent = speaker.toUpperCase();

  // Speak (non-blocking) + typewrite simultaneously
  AudioEngine.speakLine(text, audioSpeaker || speaker, null);
  await typewriter(lineEl, text, 28);

  // Hold for reading
  const wordCount = text.split(' ').length;
  await sleep(Math.max(1500, wordCount * 120));
}

// Flash transition between scenes
async function flashTransition(color = '#000', duration = 400) {
  const flash = $('scene-flash');
  flash.style.background = color;
  flash.style.display = '';
  flash.style.opacity = '0';
  flash.style.transition = `opacity ${duration/2}ms`;
  await sleep(30);
  flash.style.opacity = '1';
  await sleep(duration/2);
  flash.style.opacity = '0';
  await sleep(duration/2);
  flash.style.display = 'none';
}

// Show a scene
function showScene(id) {
  document.querySelectorAll('.scene').forEach(s => s.style.display = 'none');
  const s = $(id);
  if (s) s.style.display = '';
}

// Particle canvas
function initParticles() {
  const canvas = $('particle-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

  const pts = [];
  document.addEventListener('mousemove', e => {
    for (let i = 0; i < 3; i++) {
      pts.push({ x: e.clientX, y: e.clientY,
        vx: (Math.random()-0.5)*2, vy: (Math.random()-0.5)*2,
        life: 1, decay: 0.03 + Math.random()*0.03, r: Math.random()*2+1 });
    }
  });

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = pts.length-1; i >= 0; i--) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy; p.life -= p.decay;
      if (p.life <= 0) { pts.splice(i,1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life * 0.5;
      ctx.fillStyle = '#f4831f';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(loop);
  })();
}

// Clock
function startClock() {
  const el = $('hud-clock');
  if (!el) return;
  const tick = () => { el.textContent = new Date().toTimeString().slice(0,8); };
  tick();
  setInterval(tick, 1000);
}

// Code rain effect
function startCodeRain(elId) {
  const el = $(elId);
  if (!el) return;
  const chars = '01アイウエオカキクケコサシスセソABCDEF0123456789<>/{}[]()';
  let content = '';
  setInterval(() => {
    if (el.children.length > 200) return;
    const line = Array.from({length: Math.floor(Math.random()*8+4)}, () => chars[Math.floor(Math.random()*chars.length)]).join('');
    el.textContent += line + '\n';
    el.scrollTop = el.scrollHeight;
  }, 80);
}

function startTerminal() {
  const el = $('terminal-out');
  if (!el) return;
  const lines = [
    '> CONNECTING TO MAINFRAME...',
    '> AUTH: ████████ GRANTED',
    '> LOADING EXPLOIT_v4.7.js',
    '> TARGET: GOVT_SCHEME_DB',
    '> VECTORS INDEXED: 100+',
    '> FAISS CLUSTER READY',
    '> RAG PIPELINE: ACTIVE',
    '> RESPONSE TIME: 1.8s',
    '> STATUS: OPERATIONAL',
    '> SAARTHI_AI v2.1 RUNNING...',
    '> API: COGNIFYZ_PROD ONLINE',
    '> UPTIME: 99.9%',
    '> USERS: 1,247 ACTIVE',
  ];
  let i = 0;
  const addLine = () => {
    if (i < lines.length) {
      el.textContent += lines[i++] + '\n';
      el.scrollTop = el.scrollHeight;
      setTimeout(addLine, 400 + Math.random()*300);
    } else {
      setTimeout(() => { el.textContent = ''; i = 0; addLine(); }, 2000);
    }
  };
  addLine();
}

// ─── GAME START ───
window.startGame = function() {
  AudioEngine.initAudio();
  initParticles();
  $('start-screen').style.transition = 'opacity 0.8s';
  $('start-screen').style.opacity = '0';
  setTimeout(() => {
    hideEl('start-screen');
    runScene1Briefing();
  }, 800);
};

// ══════════════════════════════════════════════
// SCENE 1: BRIEFING ROOM
// ══════════════════════════════════════════════
async function runScene1Briefing() {
  showScene('scene-briefing');
  startClock();
  AudioEngine.playBeep(440, 0.15, 0.2);
  await sleep(500);

  // Screen flickers on
  const screenStatic = $('screen-static');
  screenStatic.style.opacity = '0.4';
  await sleep(600);
  screenStatic.style.opacity = '0.05';

  // Ghost closeup appears
  const gc = $('ghost-closeup');
  gc.style.opacity = '0';
  gc.style.transform = 'translateX(60px)';
  gc.style.transition = 'all 1.2s ease-out';
  await sleep(200);
  gc.style.opacity = '1';
  gc.style.transform = 'translateX(0)';
  await sleep(1200);

  const dc = $('dialog-container');
  const ds = $('dialog-speaker');
  const dl = $('dialog-line');

  // PRICE speaks
  await showDialog(dc, ds, dl, 'PRICE', "Ghost. We've got a situation. Intelligence has flagged a target in Ghaziabad. Goes by Manisi Nikhil. Computer Science operative at SRM. And before you say anything — this one's different.", 'PRICE');
  await sleep(300);

  // Ghost responds
  await showDialog(dc, ds, dl, 'GHOST', "Different how, sir?", 'GHOST');
  await sleep(300);

  // Price explains
  await showDialog(dc, ds, dl, 'PRICE', "Nine-point-seven-seven CGPA. NDA-qualified — twice. Built an AI platform that indexes over a hundred government welfare schemes. Kid's running a full stack in production serving over a thousand users. Latency under two seconds.", 'PRICE');
  await sleep(300);

  await showDialog(dc, ds, dl, 'GHOST', "And the threat?", 'GHOST');
  await sleep(300);

  await showDialog(dc, ds, dl, 'PRICE', "He placed top ten in Supernova Hackathon. Four thousand six hundred registrations. One hundred teams. He beat almost all of them. That kind of mind — we need it before someone else recruits him. Get him before dawn.", 'PRICE');
  await sleep(300);

  await showDialog(dc, ds, dl, 'GHOST', "Target location?", 'GHOST');
  await sleep(300);

  await showDialog(dc, ds, dl, 'PRICE', "SRM IST Delhi NCR — Ghaziabad campus. Football ground. Third floor, hostel. Room three-oh-one. Move now, Ghost. He's building something big. Don't let it fall into the wrong hands.", 'PRICE');
  await sleep(500);

  dc.style.display = 'none';

  // Transition
  AudioEngine.playSceneTransition();
  await flashTransition('#000', 600);
  await runScene2Helicopter();
}

// ══════════════════════════════════════════════
// SCENE 2: HELICOPTER
// ══════════════════════════════════════════════
async function runScene2Helicopter() {
  showScene('scene-heli');
  AudioEngine.playBeep(440, 0.1, 0.15);

  // Start rotor sound
  rotorLoop = AudioEngine.playRotorLoop();

  // Altitude countdown
  let alt = 3200;
  const altEl = $('heli-alt');
  const altTimer = setInterval(() => {
    alt = Math.max(0, alt - Math.floor(Math.random()*20+8));
    if (altEl) altEl.textContent = alt;
  }, 400);

  // ETA countdown
  let etaSecs = 252;
  const etaEl = $('heli-eta');
  const etaTimer = setInterval(() => {
    if (etaSecs > 0) etaSecs--;
    const m = String(Math.floor(etaSecs/60)).padStart(2,'0');
    const s = String(etaSecs%60).padStart(2,'0');
    if (etaEl) etaEl.textContent = `${m}:${s}`;
  }, 1000);

  // NV goggles kick on
  await sleep(1500);
  showEl('nv-overlay');

  const hd = $('dialog-heli');
  const hs = $('heli-speaker');
  const hl = $('heli-line');

  await showDialog(hd, hs, hl, 'GHOST', "Three minutes out. Everyone check your kit.", 'GHOST');
  await showDialog(hd, hs, hl, 'LASWELL', "Ghost, additional intel on the target. He completed the one-hundred-X-Devs full stack bootcamp. Runs Node, React, FastAPI, MongoDB — all of it. Don't underestimate him.", 'LASWELL');
  await showDialog(hd, hs, hl, 'GHOST', "Understood. What's our approach?", 'GHOST');
  await showDialog(hd, hs, hl, 'PRICE', "Fast rope onto the football ground. Move through the campus, enter the hostel. Third floor. Room three-oh-one. Non-lethal extraction. He's an asset, not a target.", 'PRICE');
  await showDialog(hd, hs, hl, 'GHOST', "Copy that. One minute.", 'GHOST');

  await sleep(500);
  hd.style.display = 'none';

  clearInterval(altTimer);
  clearInterval(etaTimer);
  if (rotorLoop) rotorLoop.stop();

  AudioEngine.playSceneTransition();
  await flashTransition('#fff', 400);
  await runScene3LandingZone();
}

// ══════════════════════════════════════════════
// SCENE 3: LANDING ZONE
// ══════════════════════════════════════════════
async function runScene3LandingZone() {
  showScene('scene-lz');
  AudioEngine.playBeep(300, 0.3, 0.4);
  rotorLoop = AudioEngine.playRotorLoop();

  // Helicopter descends
  await sleep(2000);

  // Fast rope appears
  showEl('fast-rope');
  await sleep(2500);

  showEl('lz-dust');

  const ld = $('dialog-lz');
  const ls = $('lz-speaker');
  const ll = $('lz-line');

  await showDialog(ld, ls, ll, 'GHOST', "Boots on the ground. LZ secure. Alpha element, move to the hostel entrance. Quiet.", 'GHOST');
  await showDialog(ld, ls, ll, 'OPERATOR', "Copy, Ghost. Hostel north entrance — fifty meters.", 'OPERATOR');
  await showDialog(ld, ls, ll, 'GHOST', "Stay low. Night vision on. No one in or out.", 'GHOST');

  ld.style.display = 'none';
  if (rotorLoop) rotorLoop.stop();
  AudioEngine.playSceneTransition();
  await flashTransition('#000', 500);
  await runScene4Hostel();
}

// ══════════════════════════════════════════════
// SCENE 4: HOSTEL — BREACH
// ══════════════════════════════════════════════
async function runScene4Hostel() {
  showScene('scene-hostel');
  AudioEngine.playBeep(440, 0.08, 0.15);

  // Walk through corridor with camera shake
  const corridor = $('hw-corridor');
  let walkPhase = 0;
  const walkInterval = setInterval(() => {
    walkPhase += 0.3;
    const tx = Math.sin(walkPhase) * 3;
    const ty = Math.abs(Math.sin(walkPhase * 0.5)) * 2;
    if (corridor) corridor.style.transform = `translate(${tx}px, ${ty}px)`;
  }, 50);

  const hd = $('dialog-hostel');
  const hs = $('hostel-speaker');
  const hl = $('hostel-line');

  await showDialog(hd, hs, hl, 'GHOST', "Ground floor clear. Moving to stairwell.", 'GHOST');
  await showDialog(hd, hs, hl, 'OPERATOR', "Second floor clear. Target confirmed on third — lights on in room three-oh-one.", 'OPERATOR');

  clearInterval(walkInterval);
  if (corridor) corridor.style.transform = '';

  // Transition to staircase
  hideEl('hw-corridor');
  showEl('staircase-scene');
  AudioEngine.playBeep(300, 0.1, 0.2);

  await sleep(500);
  await showDialog(hd, hs, hl, 'GHOST', "Third floor. Stack up on the door. On my mark.", 'GHOST');
  await showDialog(hd, hs, hl, 'OPERATOR', "Ready.", 'OPERATOR');
  await showDialog(hd, hs, hl, 'GHOST', "Three... two... one... breach.", 'GHOST');

  hd.style.display = 'none';
  AudioEngine.playBreach();
  await flashTransition('#fff', 200);
  await runScene5Room();
}

// ══════════════════════════════════════════════
// SCENE 5: ROOM 301 — CAPTURE
// ══════════════════════════════════════════════
async function runScene5Room() {
  showScene('scene-room');

  // Start code rain + terminal
  startCodeRain('code-rain1');
  startCodeRain('code-rain2');
  startTerminal();

  await sleep(800);

  const rd = $('dialog-room');
  const rs = $('room-speaker');
  const rl = $('room-line');

  // Operators see Nikhil at desk
  await showDialog(rd, rs, rl, 'GHOST', "There he is. Target's at the desk — multiple screens active. Kid's running live systems.", 'GHOST');
  await sleep(500);
  await showDialog(rd, rs, rl, 'PRICE', "Ghost, confirm — is that a RAG pipeline?", 'PRICE');
  await showDialog(rd, rs, rl, 'GHOST', "Confirmed. FAISS vectors. FastAPI backend. This is Saarthi — the AI platform from the intel file.", 'GHOST');
  await showDialog(rd, rs, rl, 'PRICE', "Incredible. We've been looking for this. Get him — now.", 'PRICE');

  rd.style.display = 'none';

  // Breach operators enter
  showEl('breach-ops');
  AudioEngine.playBeep(200, 0.4, 0.5);

  await sleep(1200);

  // Flash + capture
  const flash = $('breach-flash');
  showEl('breach-flash');
  await sleep(400);

  // Photo shows clearly
  const photo = $('nikh-photo');
  if (photo) {
    photo.style.filter = 'contrast(1.2) brightness(1)';
    photo.style.opacity = '0.95';
    photo.style.mixBlendMode = 'normal';
  }

  await showDialog(rd, rs, rl, 'GHOST', "Manisi Nikhil. Don't move. Hands where I can see them. You're coming with us.", 'GHOST');
  await sleep(200);
  await showDialog(rd, rs, rl, 'NIKHIL', "Who are you people?! I'm just studying!", 'NIKHIL');
  await showDialog(rd, rs, rl, 'GHOST', "Task Force 141. Your work just became classified, mate. Let's go.", 'GHOST');

  rd.style.display = 'none';

  // Capture overlay
  showEl('capture-overlay');
  AudioEngine.playTension();
  await sleep(1000);

  await flashTransition('#000', 800);
  await runScene6Extraction();
}

// ══════════════════════════════════════════════
// SCENE 6: EXTRACTION HELI
// ══════════════════════════════════════════════
async function runScene6Extraction() {
  showScene('scene-extract');
  rotorLoop = AudioEngine.playRotorLoop();
  await sleep(1000);

  const ed = $('dialog-extract');
  const es = $('extract-speaker');
  const el2 = $('extract-line');

  await showDialog(ed, es, el2, 'GHOST', "Target secured. En route to base. ETA twenty minutes.", 'GHOST');
  await showDialog(ed, es, el2, 'PRICE', "Good work, Ghost. Nikhil — I know this is unexpected. But your skills... they're needed.", 'PRICE');
  await showDialog(ed, es, el2, 'NIKHIL', "My CGPA, my projects — you guys were watching all of it?", 'NIKHIL');
  await showDialog(ed, es, el2, 'GHOST', "Nine-point-seven-seven. Yeah. We were watching.", 'GHOST');
  await showDialog(ed, es, el2, 'NIKHIL', "...What exactly do you need me to do?", 'NIKHIL');
  await showDialog(ed, es, el2, 'GHOST', "Save the world. With code.", 'GHOST');

  ed.style.display = 'none';
  if (rotorLoop) rotorLoop.stop();
  await flashTransition('#000', 600);
  await runScene7Base();
}

// ══════════════════════════════════════════════
// SCENE 7: BASE INTERROGATION
// ══════════════════════════════════════════════
async function runScene7Base() {
  showScene('scene-base');
  AudioEngine.playBeep(440, 0.1, 0.2);
  await sleep(1000);

  // Animate screen rows in
  const rows = document.querySelectorAll('.irs-row');
  rows.forEach((r, i) => {
    r.style.opacity = '0';
    r.style.transform = 'translateX(-10px)';
    setTimeout(() => {
      r.style.transition = 'all 0.4s ease-out';
      r.style.opacity = '1';
      r.style.transform = 'translateX(0)';
    }, 500 + i * 200);
  });

  const bd = $('dialog-base');
  const bs = $('base-speaker');
  const bl = $('base-line');

  await showDialog(bd, bs, bl, 'PRICE', "Sit down, son. We have your full file. Cognifyz internship — forty percent latency reduction. VoltVex, top ten. NDA cleared twice. You've been busy.", 'PRICE');
  await showDialog(bd, bs, bl, 'NIKHIL', "It's just... projects. Things I built because I wanted to.", 'NIKHIL');
  await showDialog(bd, bs, bl, 'GHOST', "That Saarthi AI you built — making government schemes accessible to millions. That's not just a project. That's infrastructure.", 'GHOST');
  await showDialog(bd, bs, bl, 'PRICE', "Here's the mission, Nikhil. You're TF141 now. We need your full stack. React, Node, Python, all of it. The world doesn't know it yet, but it needs you.", 'PRICE');
  await showDialog(bd, bs, bl, 'NIKHIL', "...I'm in.", 'NIKHIL');
  await showDialog(bd, bs, bl, 'GHOST', "Good. Welcome to Task Force 141, Architect.", 'GHOST');

  bd.style.display = 'none';
  AudioEngine.playMissionComplete();
  await flashTransition('#fff', 300);
  await runSceneEnd();
}

// ══════════════════════════════════════════════
// SCENE 8: MISSION COMPLETE
// ══════════════════════════════════════════════
async function runSceneEnd() {
  showScene('scene-end');
  AudioEngine.playBeep(523, 0.2, 0.3);
  await sleep(300);
  AudioEngine.playBeep(659, 0.2, 0.3);
  await sleep(300);
  AudioEngine.playBeep(784, 0.3, 0.3);
}

// ══════════════════════════════════════════════
// OPEN PORTFOLIO
// ══════════════════════════════════════════════
window.openPortfolio = function() {
  AudioEngine.playSceneTransition();
  document.querySelectorAll('.scene').forEach(s => s.style.display = 'none');

  const pf = $('portfolio');
  pf.style.display = '';
  pf.style.opacity = '0';
  pf.style.transition = 'opacity 1s';
  document.body.classList.add('portfolio-open');

  setTimeout(() => { pf.style.opacity = '1'; }, 50);

  // Init portfolio scroll animations
  setTimeout(initPortfolioAnimations, 1000);
};

function initPortfolioAnimations() {
  const cards = document.querySelectorAll('.mc, .medal, .op-card-big, .lg-cat, .ccc');

  // Add initial hidden state
  const style = document.createElement('style');
  style.textContent = `
    .mc, .medal, .op-card-big, .lg-cat, .ccc {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('animate-in'), idx * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(c => obs.observe(c));

  // Nav active state
  const sections = document.querySelectorAll('.pf-section[id]');
  const navLinks = document.querySelectorAll('.pn-links a');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => {
          l.style.color = l.getAttribute('href') === `#${e.target.id}` ? 'var(--orange)' : '';
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => secObs.observe(s));

  // Glitch on hero name
  const name = document.querySelector('.pfh-name');
  if (name) {
    setInterval(() => {
      if (Math.random() > 0.96) {
        name.style.textShadow = `${Math.random()*8-4}px 0 #f4831f, ${Math.random()*8-4}px 0 #4de64d`;
        setTimeout(() => name.style.textShadow = '', 80);
      }
    }, 500);
  }
}

// Smooth scroll
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
});

// Stars for heli sky
function buildStars() {
  const el = document.querySelector('.hw-stars');
  if (!el) return;
  let h = '';
  for (let i = 0; i < 120; i++) {
    const x = Math.random()*100, y = Math.random()*100;
    const s = Math.random()*2+0.5;
    const op = Math.random()*0.6+0.2;
    h += `<div style="position:absolute;left:${x}%;top:${y}%;width:${s}px;height:${s}px;background:rgba(200,220,255,${op});border-radius:50%;"></div>`;
  }
  el.innerHTML = h;
}

window.addEventListener('load', buildStars);
