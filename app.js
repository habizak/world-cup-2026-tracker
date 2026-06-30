/* World Cup Replay 2026 — Engine
   App Artisans: one job, done well. The job here is exactly one thing —
   let you relive June 2026 one day at a time, with zero spoilers. */

const STORE_KEY = "wcreplay2026";

const DEFAULT_STATE = {
  watchedMatches: {},   // matchId -> true
  daysCompleted: {},    // date -> true (all matches watched + evening edition opened)
  journal: {},          // matchId -> text
  achievements: {},      // id -> timestamp unlocked
  currentDay: null,      // last opened date
  preferredTeam: null,
  settings: { reducedMotion: false, darkMode: true },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw));
  } catch (e) { return structuredClone(DEFAULT_STATE); }
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

let state = loadState();

function matchId(date, idx) { return `${date}#${idx}`; }

function dayStatus(day) {
  const ids = day.matches.map((_, i) => matchId(day.date, i));
  const watchedCount = ids.filter(id => state.watchedMatches[id]).length;
  const playable = day.matches.filter(m => m.score).length; // unplayed (future) matches don't block completion
  if (watchedCount === 0) return "locked";
  if (watchedCount >= playable && playable > 0) return "complete";
  return "in-progress";
}

function isDayUnlocked(dayIndex) {
  if (dayIndex === 0) return true;
  const prevDay = TOURNAMENT_DAYS[dayIndex - 1];
  return dayStatus(prevDay) === "complete" || !!state.daysCompleted[prevDay.date];
}

// ---------- Achievements ----------
const ACHIEVEMENTS = [
  { id: "no-spoilers", name: "No Spoilers", desc: "Complete your first matchday without peeking ahead.", check: () => Object.keys(state.daysCompleted).length >= 1 },
  { id: "group-stage-complete", name: "Group Stage Complete", desc: "Watch every match through June 27.", check: () => TOURNAMENT_DAYS.filter(d => d.phase.includes("Matchday")).every(d => dayStatus(d) === "complete") },
  { id: "match-marathon", name: "Match Marathon", desc: "Watch 6 matches in a single day.", check: () => Object.values(Object.keys(state.watchedMatches).reduce((acc, id) => { const d = id.split("#")[0]; acc[d] = (acc[d]||0)+1; return acc; }, {})).some(c => c >= 6) },
  { id: "giant-killer", name: "Giant Killer Witness", desc: "Watch Canada beat South Africa in the Round of 32.", check: () => !!state.watchedMatches[matchId("2026-06-28", 0)] },
  { id: "night-owl", name: "Night Owl", desc: "Watch a match with a kickoff at 21:00 ET or later.", check: () => TOURNAMENT_DAYS.some(d => d.matches.some((m,i) => state.watchedMatches[matchId(d.date,i)] && m.kickoff && parseInt(m.kickoff) >= 21)) },
  { id: "perfect-attendance", name: "Perfect Attendance", desc: "Complete 10 different matchdays.", check: () => Object.keys(state.daysCompleted).length >= 10 },
];

function checkAchievements() {
  let unlocked = [];
  ACHIEVEMENTS.forEach(a => {
    if (!state.achievements[a.id] && a.check()) {
      state.achievements[a.id] = Date.now();
      unlocked.push(a);
    }
  });
  if (unlocked.length) saveState();
  return unlocked;
}

// ---------- Standings (computed live from watched results only) ----------
function computeStandings(groupLetter, uptoDate) {
  const table = {};
  TOURNAMENT_DAYS.forEach(day => {
    if (day.date > uptoDate) return;
    day.matches.forEach((m, i) => {
      if (m.group !== groupLetter || !m.score) return;
      if (!state.watchedMatches[matchId(day.date, i)]) return; // spoiler-safe: only watched results count
      const [a, b] = m.teams; const [sa, sb] = m.score;
      [a, b].forEach(t => { if (!table[t]) table[t] = { team: t, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }; });
      table[a].p++; table[b].p++; table[a].gf += sa; table[a].ga += sb; table[b].gf += sb; table[b].ga += sa;
      if (sa > sb) { table[a].w++; table[a].pts += 3; table[b].l++; }
      else if (sb > sa) { table[b].w++; table[b].pts += 3; table[a].l++; }
      else { table[a].d++; table[b].d++; table[a].pts++; table[b].pts++; }
    });
  });
  return Object.values(table).sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf);
}

// ---------- Rendering ----------
const app = document.getElementById("app");

function applyTheme(cityName) {
  const t = HOST_CITY_THEMES[cityName] || { accent: "#3a6ea5", accent2: "#c8a951" };
  document.documentElement.style.setProperty("--accent", t.accent);
  document.documentElement.style.setProperty("--accent2", t.accent2);
}

function render() {
  const route = location.hash || "#home";
  if (route === "#home") renderHome();
  else if (route.startsWith("#day/")) renderDay(decodeURIComponent(route.split("/")[1]));
  else if (route === "#achievements") renderAchievements();
  else if (route === "#journal") renderJournalIndex();
  else renderHome();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);

function progressStats() {
  const totalDays = TOURNAMENT_DAYS.length;
  const completeDays = TOURNAMENT_DAYS.filter(d => dayStatus(d) === "complete").length;
  const totalMatches = TOURNAMENT_DAYS.reduce((s, d) => s + d.matches.filter(m=>m.score).length, 0);
  const watched = Object.keys(state.watchedMatches).length;
  return { totalDays, completeDays, totalMatches, watched };
}

function renderHome() {
  applyTheme(null);
  const stats = progressStats();
  const pct = Math.round((stats.completeDays / stats.totalDays) * 100);
  const nextUnlockedIdx = TOURNAMENT_DAYS.findIndex((d, i) => isDayUnlocked(i) && dayStatus(d) !== "complete");
  const continueDay = nextUnlockedIdx >= 0 ? TOURNAMENT_DAYS[nextUnlockedIdx] : TOURNAMENT_DAYS[0];

  app.innerHTML = `
    <header class="hero">
      <div class="hero-mark">⚽ TIME CAPSULE — JUNE 2026</div>
      <h1>World Cup Replay</h1>
      <p class="hero-sub">Relive the tournament exactly as it happened. One day at a time. Zero spoilers.</p>
      <div class="ring-wrap">
        <svg viewBox="0 0 120 120" class="ring">
          <circle cx="60" cy="60" r="52" class="ring-bg"/>
          <circle cx="60" cy="60" r="52" class="ring-fg" style="stroke-dasharray:${2*Math.PI*52}; stroke-dashoffset:${2*Math.PI*52*(1-pct/100)}"/>
        </svg>
        <div class="ring-label"><strong>${pct}%</strong><span>through June</span></div>
      </div>
      <button class="btn-primary" onclick="location.hash='#day/${continueDay.date}'">
        ${stats.watched === 0 ? "Begin June 11" : "Continue → " + formatDate(continueDay.date)}
      </button>
    </header>

    <section class="panel">
      <h2>Tournament Progress</h2>
      <div class="stat-row">
        <div class="stat"><strong>${stats.completeDays}</strong><span>days completed</span></div>
        <div class="stat"><strong>${stats.watched}</strong><span>matches watched</span></div>
        <div class="stat"><strong>${Object.keys(state.achievements).length}/${ACHIEVEMENTS.length}</strong><span>achievements</span></div>
      </div>
    </section>

    <section class="panel">
      <h2>Timeline</h2>
      <div class="timeline">
        ${TOURNAMENT_DAYS.map((d, i) => {
          const status = isDayUnlocked(i) ? dayStatus(d) : "locked";
          return `<a class="chapter chapter-${status}" href="${status==='locked' ? '#' : '#day/'+d.date}" title="${formatDate(d.date)}">
            <span class="chapter-date">${formatDateShort(d.date)}</span>
            <span class="chapter-dot"></span>
          </a>`;
        }).join("")}
      </div>
      <div class="timeline-legend">
        <span><i class="dot complete"></i> Complete</span>
        <span><i class="dot in-progress"></i> In progress</span>
        <span><i class="dot locked"></i> Locked</span>
      </div>
    </section>

    <nav class="home-links">
      <a href="#achievements">Achievements</a>
      <a href="#journal">Your Journal</a>
    </nav>
  `;
}

function formatDate(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}
function formatDateShort(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function renderDay(dateStr) {
  const idx = TOURNAMENT_DAYS.findIndex(d => d.date === dateStr);
  if (idx === -1 || !isDayUnlocked(idx)) { location.hash = "#home"; return; }
  const day = TOURNAMENT_DAYS[idx];
  applyTheme(day.city);
  state.currentDay = dateStr; saveState();

  const playableMatches = day.matches.filter(m => m.score);
  const allWatched = playableMatches.length > 0 && playableMatches.every((m) => state.watchedMatches[matchId(day.date, day.matches.indexOf(m))]);
  if (allWatched) state.daysCompleted[dateStr] = true;

  const theme = HOST_CITY_THEMES[day.city] || {};

  app.innerHTML = `
    <a class="back-link" href="#home">← Timeline</a>
    <header class="day-hero">
      <div class="eyebrow">${day.phase} · ${day.city}</div>
      <h1>${formatDate(day.date)}</h1>
      <p class="city-note">${theme.flagNote || ""}</p>
    </header>

    <section class="edition morning">
      <h2>Morning Edition</h2>
      <p class="fun-fact">${day.funFact}</p>
    </section>

    <section class="matches">
      ${day.matches.map((m, i) => renderMatchCard(day, m, i)).join("")}
    </section>

    <section class="edition evening ${allWatched ? "unlocked" : "locked"}">
      <h2>Evening Edition</h2>
      ${allWatched ? `
        <p>All matches watched for ${formatDateShort(day.date)}. Here's how the day's groups now stand, based only on results you've seen.</p>
        ${renderStandingsForDay(day)}
      ` : `<p class="locked-note">🔒 Watch every match today to unlock results, recaps and updated standings.</p>`}
    </section>

    ${allWatched ? `<button class="btn-secondary" onclick="goNextDay('${day.date}')">Next chapter →</button>` : ""}
  `;

  const unlocked = checkAchievements();
  if (unlocked.length) showAchievementToast(unlocked);
}

function renderStandingsForDay(day) {
  const groups = [...new Set(day.matches.map(m => m.group).filter(Boolean))];
  if (!groups.length) return "<p class='locked-note'>No group table applies to the knockout stage.</p>";
  return groups.map(g => {
    const table = computeStandings(g, day.date);
    return `<div class="standings-table">
      <h3>Group ${g}</h3>
      <table><thead><tr><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr></thead>
      <tbody>${table.map(t => `<tr><td>${t.team}</td><td>${t.p}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf-t.ga>0?'+':''}${t.gf-t.ga}</td><td><strong>${t.pts}</strong></td></tr>`).join("")}</tbody></table>
    </div>`;
  }).join("");
}

function renderMatchCard(day, m, i) {
  const id = matchId(day.date, i);
  const watched = !!state.watchedMatches[id];
  const hasScore = !!m.score;
  const journalText = state.journal[id] || "";

  let body;
  if (!hasScore) {
    body = `<div class="match-state">📅 Not yet played — check back once this match has kicked off.</div>`;
  } else if (!watched) {
    body = `
      <div class="match-state locked-state">
        <p>Locked until you watch the highlights.</p>
        <div class="match-actions">
          <a class="btn-ghost" href="${m.highlightUrl}" target="_blank" rel="noopener">▶ Watch Highlights</a>
          <button class="btn-primary" onclick="markWatched('${id}')">Mark as Watched</button>
        </div>
      </div>`;
  } else {
    const scoreLine = m.pens ? `${m.score[0]} (${m.pens[0]}) – ${m.score[1]} (${m.pens[1]}) <span class="pens-note">pens</span>` : `${m.score[0]} – ${m.score[1]}`;
    body = `
      <div class="match-state reveal">
        <div class="scoreline">${m.teams[0]} <span class="score">${scoreLine}</span> ${m.teams[1]}</div>
        <textarea class="journal-input" placeholder="Jot a thought about this match…" onchange="saveJournal('${id}', this.value)">${journalText}</textarea>
      </div>`;
  }

  return `
    <article class="match-card ${watched ? 'is-watched' : ''}">
      <div class="match-meta">${m.group ? `Group ${m.group}` : m.round} · ${m.venue}, ${m.city} · ${m.kickoff}</div>
      <h3 class="match-teams">${m.teams[0]} vs ${m.teams[1]}</h3>
      ${body}
    </article>`;
}

function markWatched(id) {
  state.watchedMatches[id] = true;
  saveState();
  render();
}
function saveJournal(id, text) {
  state.journal[id] = text;
  saveState();
}
function goNextDay(currentDate) {
  const idx = TOURNAMENT_DAYS.findIndex(d => d.date === currentDate);
  const next = TOURNAMENT_DAYS[idx + 1];
  location.hash = next ? `#day/${next.date}` : "#home";
}

function renderAchievements() {
  applyTheme(null);
  app.innerHTML = `
    <a class="back-link" href="#home">← Timeline</a>
    <h1>Achievements</h1>
    <div class="achv-grid">
      ${ACHIEVEMENTS.map(a => {
        const unlocked = !!state.achievements[a.id];
        return `<div class="achv-card ${unlocked ? 'unlocked' : ''}">
          <div class="achv-icon">${unlocked ? '🏆' : '🔒'}</div>
          <h3>${a.name}</h3><p>${a.desc}</p>
        </div>`;
      }).join("")}
    </div>`;
}

function renderJournalIndex() {
  applyTheme(null);
  const entries = Object.entries(state.journal).filter(([,v]) => v && v.trim());
  app.innerHTML = `
    <a class="back-link" href="#home">← Timeline</a>
    <h1>Your Journal</h1>
    ${entries.length === 0 ? `<p class="locked-note">No entries yet. Thoughts you jot after matches show up here.</p>` : `
      <div class="journal-list">
      ${entries.map(([id, text]) => {
        const [date, idx] = id.split("#");
        const day = TOURNAMENT_DAYS.find(d => d.date === date);
        const m = day ? day.matches[parseInt(idx)] : null;
        return `<div class="journal-entry">
          <div class="journal-meta">${formatDateShort(date)} · ${m ? m.teams.join(' vs ') : ''}</div>
          <p>${text}</p>
        </div>`;
      }).join("")}
      </div>`}
  `;
}

function showAchievementToast(unlocked) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = `🏆 Achievement unlocked: ${unlocked[0].name}`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

render();
