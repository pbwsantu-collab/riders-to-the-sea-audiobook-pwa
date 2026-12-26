/* ---------- Script rendering ---------- */
let currentLang = "both";

function renderScript() {
  const container = document.getElementById("script-content");
  if (!container) return;
  container.innerHTML = "";

  SCRIPT_PARTS.forEach((part, idx) => {
    const block = document.createElement("div");
    block.className = "script-block";
    block.innerHTML = `<h3 style="font-size:0.95rem;color:var(--accent2);margin-bottom:0.5rem">${idx + 1}. ${part.title}</h3>`;

    if (currentLang === "both" || currentLang === "en") {
      const enDiv = document.createElement("div");
      enDiv.innerHTML = formatText(part.en);
      block.appendChild(enDiv);
    }
    if (currentLang === "both" || currentLang === "bn") {
      const bnDiv = document.createElement("div");
      bnDiv.className = currentLang === "both" ? "script-block bn" : "";
      bnDiv.style.marginTop = currentLang === "both" ? "0.7rem" : "0";
      bnDiv.innerHTML = formatText(part.bn);
      block.appendChild(bnDiv);
    }

    const row = document.createElement("div");
    row.className = "tts-row";
    row.innerHTML = `
      <button class="tts-btn" data-part="${part.id}" data-lang="en">🔊 English</button>
      <button class="tts-btn bn" data-part="${part.id}" data-lang="bn">🔊 বাংলা</button>
    `;
    block.appendChild(row);
    container.appendChild(block);
  });

  container.querySelectorAll(".tts-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const part = SCRIPT_PARTS.find(p => p.id === btn.dataset.part);
      if (part) speak(part[btn.dataset.lang], btn.dataset.lang === "bn" ? "bn" : "en", part.title);
    });
  });
}

function formatText(text) {
  return text
    .split("\n")
    .map(line => {
      line = line.trim();
      if (!line) return "";
      if (line.startsWith("[MUSIC:")) return `<span class="music">${line}</span>`;
      if (line.startsWith("[SFX:")) return `<span class="sfx">${line}</span>`;
      if (/^[A-Z][A-Z\s]+:/.test(line) || /^[\u0980-\u09FF\s]+:/.test(line)) {
        const parts = line.split(":");
        return `<div class="speaker">${parts[0]}:</div><div class="dialogue">${parts.slice(1).join(":").trim()}</div>`;
      }
      if (line.startsWith("(") || line.match(/^[A-Z][a-z].*(comes|goes|takes|looking)/)) {
        return `<div class="stage">${line}</div>`;
      }
      return `<div class="dialogue">${line}</div>`;
    })
    .join("");
}

/* ---------- TTS (improved Bengali support) ---------- */
let currentUtter = null;
let ttsIndex = 0;
let ttsPlaylist = [];
let isPlaying = false;
let cachedVoices = [];
let bnVoiceAvailable = false;
let bnVoiceName = null;

function refreshVoices() {
  cachedVoices = speechSynthesis.getVoices() || [];
  const bn =
    cachedVoices.find(v => /^bn(-|$)/i.test(v.lang)) ||
    cachedVoices.find(v => /bengali/i.test(v.name)) ||
    cachedVoices.find(v => /bangla/i.test(v.name));
  bnVoiceAvailable = !!bn;
  bnVoiceName = bn ? `${bn.name} (${bn.lang})` : null;
  updateVoiceStatusUI();
  return cachedVoices;
}

function getVoice(lang) {
  if (!cachedVoices.length) refreshVoices();
  const voices = cachedVoices;

  if (lang === "bn") {
    let v =
      voices.find(v => /^bn(-|$)/i.test(v.lang)) ||
      voices.find(v => /bengali/i.test(v.name)) ||
      voices.find(v => /bangla/i.test(v.name));
    if (v) return v;
    return null;
  }

  return (
    voices.find(v => /^en(-|$)/i.test(v.lang) && /female|zira|samantha|google uk/i.test(v.name)) ||
    voices.find(v => /^en-GB/i.test(v.lang)) ||
    voices.find(v => /^en-US/i.test(v.lang)) ||
    voices.find(v => /^en(-|$)/i.test(v.lang)) ||
    voices[0] ||
    null
  );
}

function cleanText(text) {
  return text
    .replace(/\[MUSIC:[^\]]*\]/gi, " ")
    .replace(/\[SFX:[^\]]*\]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function speak(text, lang, title) {
  stopTTS();
  if (!window.speechSynthesis) {
    alert("এই ব্রাউজারে Text-to-Speech সাপোর্ট নেই। Chrome বা Edge ব্যবহার করুন।");
    return;
  }

  refreshVoices();
  const voice = getVoice(lang);
  const cleaned = cleanText(text);

  if (lang === "bn" && !bnVoiceAvailable) {
    const msg =
      "বাংলা ভয়েস এই ডিভাইসে পাওয়া যায়নি।\n\n" +
      "সমাধান:\n" +
      "• Android: Settings → Language → Text-to-speech → Google TTS → Install Bengali\n" +
      "• Windows: Settings → Time & Language → Speech → Add voices → Bengali\n" +
      "• macOS/iOS: System Settings → Accessibility → Spoken Content → Voices → Download Bengali\n\n" +
      "ইংরেজি অডিও এখনও চালানো যাবে।";
    alert(msg);
    updatePlayerUI("বাংলা ভয়েস নেই");
    return;
  }

  if (!voice) {
    alert(lang === "bn" ? "কোনো উপযুক্ত ভয়েস পাওয়া যায়নি।" : "No suitable English voice found.");
    return;
  }

  const utter = new SpeechSynthesisUtterance(cleaned);
  utter.voice = voice;
  utter.lang = lang === "bn" ? (voice.lang || "bn-IN") : (voice.lang || "en-GB");
  utter.rate = lang === "bn" ? 0.9 : 0.92;
  utter.pitch = 1;
  utter.volume = 1;

  currentUtter = utter;
  isPlaying = true;
  updatePlayerUI((title || "Playing") + (lang === "bn" ? " · বাংলা" : " · EN"));

  utter.onend = () => {
    isPlaying = false;
    updatePlayerUI();
    if (ttsPlaylist.length && ttsIndex < ttsPlaylist.length - 1) {
      ttsIndex++;
      playTTSItem(ttsIndex);
    }
  };
  utter.onerror = (e) => {
    isPlaying = false;
    updatePlayerUI("Error");
    console.warn("TTS error", e);
  };

  setTimeout(() => speechSynthesis.speak(utter), 50);
  document.getElementById("player-bar").classList.remove("hidden");
}

function stopTTS() {
  try { speechSynthesis.cancel(); } catch (_) {}
  currentUtter = null;
  isPlaying = false;
  updatePlayerUI();
}

function updatePlayerUI(title) {
  const now = document.getElementById("now-playing");
  const btn = document.getElementById("btn-play");
  if (title) now.textContent = title;
  if (btn) btn.textContent = isPlaying ? "⏸" : "▶️";
  if (!isPlaying && !title) now.textContent = "Stopped";
}

function updateVoiceStatusUI() {
  const el = document.getElementById("voice-status");
  if (!el) return;
  if (bnVoiceAvailable) {
    el.innerHTML = `<span style="color:#34d399">✓ বাংলা ভয়েস পাওয়া গেছে:</span> ${bnVoiceName}`;
    el.style.borderColor = "rgba(52,211,153,0.4)";
  } else {
    el.innerHTML = `
      <strong style="color:#f59e0b">⚠ বাংলা ভয়েস এই ডিভাইসে নেই</strong><br>
      <span style="font-size:0.78rem;color:#94a3b8">
        Android: Settings → Language → Text-to-speech → Google → Install <b>Bengali</b><br>
        Windows: Settings → Time &amp; Language → Speech → Add voices → Bengali<br>
        iPhone/Mac: Accessibility → Spoken Content → Voices → Download Bengali<br>
        ইংরেজি অডিও ঠিকমতো চলবে।
      </span>`;
    el.style.borderColor = "rgba(245,158,11,0.4)";
  }
}

/* ---------- Listen tab ---------- */
function renderTTSList() {
  const list = document.getElementById("tts-list");
  if (!list) return;
  list.innerHTML = "";

  const status = document.createElement("div");
  status.id = "voice-status";
  status.className = "note";
  status.style.border = "1px solid rgba(255,255,255,0.1)";
  status.style.marginBottom = "0.9rem";
  status.textContent = "ভয়েস চেক করা হচ্ছে…";
  list.appendChild(status);

  refreshVoices();

  SCRIPT_PARTS.forEach((part, i) => {
    const item = document.createElement("div");
    item.className = "audio-item";
    item.innerHTML = `
      <div class="play-icon">▶</div>
      <div class="audio-meta">
        <h4>${i + 1}. ${part.title}</h4>
        <p>English + বাংলা TTS</p>
      </div>
    `;
    item.addEventListener("click", () => {
      ttsPlaylist = SCRIPT_PARTS.map(p => ({ ...p, _lang: "en" }));
      ttsIndex = i;
      playTTSItem(i, "en");
    });
    list.appendChild(item);
  });

  const full = document.createElement("div");
  full.className = "card";
  full.style.marginTop = "1rem";
  full.innerHTML = `
    <h3>Full Playlists</h3>
    <div class="tts-row">
      <button class="tts-btn" id="play-all-en">▶ Play All (English)</button>
      <button class="tts-btn bn" id="play-all-bn">▶ Play All (বাংলা)</button>
    </div>
    <p style="font-size:0.78rem;color:var(--muted);margin-top:0.6rem">
      বাংলা শুনতে হলে ডিভাইসে Bengali TTS voice ইনস্টল থাকতে হবে (উপরে দেখুন)।
    </p>
  `;
  list.appendChild(full);

  document.getElementById("play-all-en").onclick = () => {
    ttsPlaylist = SCRIPT_PARTS.map(p => ({ ...p, _lang: "en" }));
    ttsIndex = 0;
    playTTSItem(0, "en");
  };
  document.getElementById("play-all-bn").onclick = () => {
    refreshVoices();
    if (!bnVoiceAvailable) {
      speak("test", "bn", "test");
      return;
    }
    ttsPlaylist = SCRIPT_PARTS.map(p => ({ ...p, _lang: "bn" }));
    ttsIndex = 0;
    playTTSItem(0, "bn");
  };
}

function playTTSItem(idx, forceLang) {
  const part = ttsPlaylist[idx];
  if (!part) return;
  const lang = forceLang || part._lang || "en";
  const text = lang === "bn" ? part.bn : part.en;
  speak(text, lang, part.title);

  document.querySelectorAll(".audio-item").forEach((el, i) => {
    el.classList.toggle("playing", i === idx);
  });
}

/* ---------- Player controls ---------- */
document.getElementById("btn-play")?.addEventListener("click", () => {
  if (!window.speechSynthesis) return;
  if (isPlaying) {
    speechSynthesis.pause();
    isPlaying = false;
  } else if (speechSynthesis.paused) {
    speechSynthesis.resume();
    isPlaying = true;
  }
  updatePlayerUI();
});

document.getElementById("btn-stop")?.addEventListener("click", stopTTS);

document.getElementById("btn-prev")?.addEventListener("click", () => {
  if (ttsIndex > 0) {
    ttsIndex--;
    playTTSItem(ttsIndex);
  }
});

document.getElementById("btn-next")?.addEventListener("click", () => {
  if (ttsIndex < ttsPlaylist.length - 1) {
    ttsIndex++;
    playTTSItem(ttsIndex);
  }
});

/* ---------- Tabs ---------- */
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab)?.classList.add("active");
  });
});

/* ---------- Language toggle ---------- */
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.dataset.lang;
    renderScript();
  });
});

/* ---------- PWA install ---------- */
let deferredPrompt;
const installBtn = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn?.classList.remove("hidden");
});

installBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === "accepted") installBtn.classList.add("hidden");
  deferredPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

/* ---------- Init ---------- */
function init() {
  refreshVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = () => refreshVoices();
  }
  setTimeout(refreshVoices, 500);
  setTimeout(refreshVoices, 1500);

  renderScript();
  renderTTSList();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
