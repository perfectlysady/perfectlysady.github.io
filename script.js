const DISCORD_ID = "1534471119053131810";
const spotify = document.getElementById("spotify-content");
let lastTrack = null;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const showSpotify = (html, key) => {
  if (!spotify || key === lastTrack) return;
  lastTrack = key;
  spotify.innerHTML = html;
};

async function updateSpotify() {
  if (!spotify) return;
  try {
    const json = await (await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`)).json();
    if (!json.success) return showSpotify("<span>Unable to load Spotify status</span>", "error");

    const sp = json.data.listening_to_spotify ? json.data.spotify : null;
    if (!sp) return showSpotify("<span>Not playing anything right now</span>", "idle");

    showSpotify(`
      ${sp.album_art_url ? `<img src="${esc(sp.album_art_url)}" alt="${esc(sp.song)} cover">` : ""}
      <div class="retro-spotify-info">
        <a href="https://open.spotify.com/track/${esc(sp.track_id)}" target="_blank" rel="noopener noreferrer" class="retro-spotify-track">${esc(sp.song)}</a>
        <span class="retro-spotify-artist">${esc(sp.artist)}</span>
      </div>
    `, sp.track_id);
  } catch (err) {
    showSpotify("<span>Unable to load Spotify status</span>", "error");
  }
}

updateSpotify();
setInterval(updateSpotify, 15000);

// Pixel figure click line
const fig = document.getElementById("fig");
const say = document.getElementById("say");
const lines = ["yo", "hey homie", "you found me", "what's up", "check the repos", "one piece > everything", "got a manga rec?"];
let sayTimer;
if (fig && say) {
  fig.addEventListener("click", () => {
    say.textContent = lines[Math.floor(Math.random() * lines.length)];
    say.hidden = false;
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => (say.hidden = true), 1800);
  });
}

// Theme toggle
const root = document.documentElement;
const lamp = document.getElementById("lamp");
const themeMeta = document.getElementById("theme-color");
function applyTheme(theme, persist) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  if (lamp) {
    lamp.setAttribute("aria-pressed", String(dark));
    lamp.setAttribute("aria-label", dark ? "Turn on the lights" : "Turn off the lights");
  }
  if (themeMeta) themeMeta.content = dark ? "#050505" : "#ffffff";
  if (persist) try { localStorage.setItem("shady-theme", theme); } catch (e) {}
}
applyTheme(root.dataset.theme === "dark" ? "dark" : "light", false);
if (lamp) lamp.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

// Interest tabs
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
function selectTab(tab, focus) {
  tabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
  panels.forEach((p) => { const on = p.id === tab.getAttribute("aria-controls"); p.hidden = !on; p.classList.toggle("is-active", on); });
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab, false));
  tab.addEventListener("keydown", (e) => {
    const map = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    selectTab(tabs[map[e.key]], true);
  });
});

