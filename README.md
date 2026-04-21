# OPERATION: NIKHIL — TF141 PORTFOLIO
## Call of Duty MW2-Style Cinematic Portfolio

---

## 🎮 FULL STORY MODE — 8 SCENES

1. **START SCREEN** — TF141 classified briefing title
2. **SCENE 1: BRIEFING ROOM** — Ghost + Price discuss your file. 3D room, skull mask, operators at table, screen shows your resume
3. **SCENE 2: HELICOPTER** — Night vision, rotor sound, altitude dropping, team en route to Ghaziabad
4. **SCENE 3: LANDING ZONE** — SRM football ground LZ, heli descends, fast rope, operators land
5. **SCENE 4: HOSTEL BREACH** — First-person corridor walk, staircase, stacking up on door 301
6. **SCENE 5: ROOM 301** — Your monitors running, code rain, operators breach, you get captured cinematically
7. **SCENE 6: EXTRACTION** — Helicopter ride, Ghost and you face to face, dialogue
8. **SCENE 7: BASE INTERROGATION** — Dimly lit room, Ghost questions you, your resume on screen, you join TF141
9. **MISSION COMPLETE** → **[ ACCESS PORTFOLIO ]** button unlocks full portfolio

---

## 🔊 AUDIO
- Web Speech API for all dialogue (works in Chrome/Edge)
- Radio static, beeps, rotor sound, breach explosion — all via Web Audio API
- **HEADPHONES RECOMMENDED**

---

## 🚀 DEPLOY TO GITHUB + HOST FREE

### Step 1: Update your links
Open `index.html` and find these sections, update your real URLs:
- `href="https://linkedin.com"` → your LinkedIn
- `href="https://github.com"` → your GitHub
- `href="mailto:manisinikhil@gmail.com"` → already correct

### Step 2: Push to GitHub

```bash
# Open terminal inside the nikhil-portfolio folder

git init
git add .
git commit -m "🎖️ OPERATION NIKHIL — TF141 Cinematic Portfolio"

# Go to github.com → New Repository
# Name: nikhil-portfolio
# Keep it PUBLIC
# Don't initialize with README

git remote add origin https://github.com/NIKHIL-14238/nikhil-portfolio.git
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages (FREE HOSTING)

1. Go to your repo on GitHub
2. Click **Settings** tab
3. Left sidebar → **Pages**
4. Under **Source** → select **main** branch → **/ (root)**
5. Click **Save**
6. Wait ~60 seconds
7. ✅ Your site is LIVE at: `https://YOUR_USERNAME.github.io/nikhil-portfolio/`

---

## 📁 FILE STRUCTURE

```
nikhil-portfolio/
├── index.html          ← All 8 scenes + full portfolio (one file)
├── css/
│   └── style.css       ← Full cinematic CSS — 3D rooms, lighting, all scenes
├── js/
│   ├── audio.js        ← Web Audio Engine — radio voice, rotor, static, beeps
│   └── main.js         ← Scene engine — all 8 scenes with typewriter + speech
├── assets/
│   ├── photo1.png      ← Your photo (used in dossier, room, extraction)
│   └── photo2.png      ← Selection Centre photo
└── README.md
```

---

## 🎨 CUSTOMIZATION

### Update resume stats
In `index.html`, find the `ir-screen` div (interrogation room) and `pfh-stats` — update numbers.

### Change dialog
In `js/main.js`, each scene function has the dialog lines. Find `showDialog(...)` calls and change the text strings.

### Add projects
In `index.html`, copy a `.mc` div in the `#pf-missions` section.

### Colors
In `css/style.css`, edit the `:root` variables at the top.

---

## ⚠️ NOTES

- **Best browser:** Chrome or Edge (for Web Speech API)
- **Headphones on** for best audio experience
- Works on mobile but designed for desktop (1080p+)
- Speech synthesis requires user interaction (handled by the start button)

---

*"He's not just a developer. He's the weapon we needed."*
*— SGT. GHOST // TF141*
