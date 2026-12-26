/* Riders to the Sea – Bilingual Audiobook PWA */

const SCRIPT_PARTS = [
  {
    id: "intro",
    title: "Opening · Narrator",
    en: `[MUSIC: soft Irish flute fades in over distant waves]

NARRATOR: Riders to the Sea, by John Millington Synge. A play in one act.

NARRATOR: About the Dramatist. John Millington Synge (1871-1909) was a pioneering Irish dramatist and poet whose work significantly contributed to the Irish Literary Revival.

[SFX: page turn; short flute note]

NARRATOR: About the Drama. Riders to the Sea is one of Synge’s most celebrated one-act plays. Set on a remote Aran Islands backdrop, the play centers on the relentless struggle of an Irish family against the overwhelming force of the sea.

[SFX: one heavy wave crashes]`,
    bn: `কথক: রাইডার্স টু দ্য সি। রচনা: জন মিলিংটন সিনজ। একটি একাঙ্ক নাটক।

কথক: নাট্যকার পরিচিতি। জন মিলিংটন সিনজ (১৮৭১–১৯০৯) ছিলেন একজন অগ্রণী আইরিশ নাট্যকার ও কবি।

কথক: নাটক পরিচিতি। রাইডার্স টু দ্য সি সিনজের অন্যতম বিখ্যাত একাঙ্ক নাটক। দূরবর্তী আরান দ্বীপপুঞ্জের পটভূমিতে রচিত এই নাটকের কেন্দ্রে রয়েছে সমুদ্রের প্রবল শক্তির বিরুদ্ধে একটি আইরিশ পরিবারের নিরন্তর সংগ্রাম।`
  },
  {
    id: "opening-scene",
    title: "Opening Scene · Cottage Kitchen",
    en: `[SFX: turf fire crackles; dough being kneaded; spinning wheel starts]

NARRATOR: An Island of the West of Ireland. Cottage kitchen, with nets, oil-skins, spinning wheel, some new boards standing by the wall. Cathleen, a girl of about twenty, finishes kneading cake, and puts it down in the pot-oven by the fire; then wipes her hands, and begins to spin at the wheel. Nora, a young girl, puts her head in at the door.

[SFX: door creaks softly]

NORA: (in a low voice) Where is she?

CATHLEEN: She’s lying down, God help her, and may be sleeping, if she’s able.

[SFX: light footsteps]

Nora comes in softly, and takes a bundle from under her shawl.

[SFX: wheel whirs faster]

CATHLEEN: (spinning the wheel rapidly) What is it you have?

NORA: The young priest is after bringing them. It’s a shirt and a plain stocking were got off a drowned man in Donegal.

[SFX: wheel stops suddenly; silence]

Cathleen stops her wheel with a sudden movement, and leans out to listen.

NORA: We’re to find out if it’s Michael’s they are, some time herself will be down looking by the sea.`,
    bn: `পশ্চিম আয়ারল্যান্ডের একটি দ্বীপ। কুটিরের রান্নাঘর; জাল, জলরোধী পোশাক, চরকা, দেওয়ালে হেলান দিয়ে রাখা কয়েকটি নতুন তক্তা।

নোরা: (নিচু গলায়) মা কোথায়?

ক্যাথলিন: শুয়ে আছে, ঈশ্বর তার সহায় হোন, পারলে হয়তো ঘুমোচ্ছে।

নোরা আস্তে ঘরে ঢোকে এবং শালের নিচ থেকে একটি পুঁটলি বের করে।

ক্যাথলিন: (দ্রুত চরকা ঘোরাতে ঘোরাতে) ওটা কী তোর হাতে?

নোরা: তরুণ যাজক এইমাত্র এগুলো দিয়ে গেলেন। ডোনেগালে জলে ডোবা এক লোকের গা থেকে পাওয়া একটা শার্ট আর একটা সাদামাটা মোজা।

নোরা: আমাদের দেখতে হবে এগুলো মাইকেলের কি না। মা তো কোনও এক সময় সমুদ্রের ধারে খুঁজতে যাবে।`
  },
  {
    id: "bartley-leaves",
    title: "Bartley Prepares & Leaves",
    en: `BARTLEY: (comes in and looks round the room, speaking sadly and quietly) Where is the bit of new rope, Cathleen, was bought in Connemara?

CATHLEEN: Give it to him, Nora; it’s on a nail by the white boards.

MAURYA: You’d do right to leave that rope, Bartley, hanging by the boards. It will be wanting in this place, I’m telling you, if Michael is washed up tomorrow morning... for it’s a deep grave we’ll make him by the grace of God.

BARTLEY: I’ve no halter the way I can ride down on the mare, and I must go now quickly. This is the one boat going for two weeks or beyond it...

MAURYA: If it was a hundred horses, or a thousand horses you had itself, what is the price of a thousand horses against a son where there is one son only?

BARTLEY: (taking the halter) I must go now quickly. I’ll ride down on the red mare, and the gray pony’ll run behind me... The blessing of God on you.

[SFX: door shuts; hooves fade away]

MAURYA: (crying out as he is in the door) He’s gone now, God spare us, and we’ll not see him again. He’s gone now, and when the black night is falling I’ll have no son left me in the world.`,
    bn: `বার্টলি: কোনেমারা থেকে কেনা সেই নতুন দড়ির টুকরোটা কোথায়, ক্যাথলিন?

মরিয়া: দড়িটা তক্তাগুলোর পাশেই ঝুলিয়ে রাখলে ভালো করবে, বার্টলি। আমি বলছি, এখানে ওটার দরকার হবে, যদি কাল সকালে মাইকেল ভেসে ওঠে... ঈশ্বরের কৃপায় আমরা তার জন্য গভীর কবর খুঁড়ব।

বার্টলি: ঘুড়িটায় চড়ে নিচে যাওয়ার মতো কোনও লাগাম-দড়ি আমার নেই, আর এখনই তাড়াতাড়ি যেতে হবে।

মরিয়া: তোমার যদি একশো ঘোড়া, হাজার ঘোড়াও থাকত, যেখানে মাত্র একটি ছেলে, সেখানে তার তুলনায় হাজার ঘোড়ার দাম কী?

বার্টলি: এখনই যেতে হবে। আমি লাল ঘুড়িটায় চড়ে যাব, ধূসর টাট্টুটা পেছনে ছুটবে... ঈশ্বরের আশীর্বাদ তোমাদের ওপর থাকুক।

মরিয়া: (কেঁদে) চলে গেল, ঈশ্বর রক্ষা করুন, আর তাকে দেখব না। চলে গেল, কালো রাত নামলে পৃথিবীতে আমার আর কোনও ছেলে থাকবে না।`
  },
  {
    id: "clothes-identified",
    title: "Michael’s Clothes Identified",
    en: `NORA: (who has taken up the stocking and counted the stitches, crying out) It’s Michael, Cathleen, it’s Michael; God spare his soul, and what will herself say when she hears this story, and Bartley on the sea?

[MUSIC: sharp string swell, then silence]

CATHLEEN: (taking the stocking) It’s a plain stocking.

NORA: It’s the second one of the third pair I knitted, and I put up three score stitches, and I dropped four of them.

CATHLEEN: (counts the stitches) It’s that number is in it (crying out). Ah, Nora, isn’t it a bitter thing to think of him floating that way to the far north, and no one to keen him but the black hags that do be flying on the sea?

NORA: And isn’t it a pitiful thing when there is nothing left of a man who was a great rower and fisher, but a bit of an old shirt and a plain stocking?`,
    bn: `নোরা: (মোজা তুলে ঘর গুনে চিৎকার করে) এ মাইকেলের, ক্যাথলিন, মাইকেলেরই! ঈশ্বর তার আত্মার মঙ্গল করুন। বার্টলি সমুদ্রে, আর এ কথা শুনলে মা কী বলবে?

ক্যাথলিন: এ তো সাদামাটা মোজা।

নোরা: এ আমার বোনা তৃতীয় জোড়ার দ্বিতীয়টা; ষাটটা ঘর তুলেছিলাম, তার চারটে ফেলে দিয়েছিলাম।

ক্যাথলিন: ঠিক সেই ক'টাই আছে। আহ্, নোরা, ভাবতে কী তিক্ত লাগে, সে অমন করে দূর উত্তরে ভেসে গেছে, আর সমুদ্রের ওপর উড়ে বেড়ানো কালো ডাইনি-পাখিগুলো ছাড়া তার জন্য বিলাপ করার কেউ ছিল না!

নোরা: যে ছিল এত বড় দাঁড়ি আর জেলে, তার এক টুকরো পুরোনো শার্ট আর একটা সাদামাটা মোজা ছাড়া কিছুই রইল না, এ কী করুণ!`
  },
  {
    id: "vision",
    title: "Maurya’s Vision",
    en: `MAURYA: (speaking very slowly) I’ve seen the fearfulest thing any person has seen, since the day Bride Dara seen the dead man with the child in his arms.

CATHLEEN AND NORA: Uah.

MAURYA: I went down to the spring well, and I stood there saying a prayer to myself. Then Bartley came along, and he riding on the red mare with the gray pony behind him... The Son of God spare us, Nora!

CATHLEEN: What is it you seen?

MAURYA: I seen Michael himself.

[MUSIC: eerie high tone]

MAURYA: I’m after seeing him this day, and he riding and galloping. Bartley came first on the red mare; and I tried to say “God speed you,” but something choked the words in my throat. He went by quickly; and “the blessing of God on you,” says he, and I could say nothing. I looked up then, and I crying, at the gray pony, and there was Michael upon it—with fine clothes on him, and new shoes on his feet.`,
    bn: `মরিয়া: (খুব ধীরে) ব্রাইড ডারা যেদিন কোলে শিশু নিয়ে মৃত লোকটিকে দেখেছিল, তার পর থেকে মানুষ যা দেখেছে, তার মধ্যে সবচেয়ে ভয়ংকর জিনিস আমি দেখেছি।

ক্যাথলিন ও নোরা: উহ্!

মরিয়া: আমি ঝরনা-কুয়োর কাছে গিয়ে দাঁড়িয়ে মনে মনে প্রার্থনা করছিলাম। তখন বার্টলি এল, লাল ঘুড়িটায় চড়ে, পেছনে ধূসর টাট্টু... ঈশ্বরের পুত্র আমাদের রক্ষা করুন, নোরা!

ক্যাথলিন: কী দেখলে তুমি?

মরিয়া: আমি স্বয়ং মাইকেলকে দেখলাম।

মরিয়া: আমি আজই তাকে ঘোড়া ছুটিয়ে যেতে দেখেছি। প্রথমে এল বার্টলি, লাল ঘুড়িতে; আমি "ঈশ্বর তোমার সহায় হোন" বলতে গেলাম, কিন্তু কথাটা গলায় আটকে গেল। সে দ্রুত চলে গেল; যেতে যেতে বলল, "ঈশ্বরের আশীর্বাদ তোমার ওপর", আর আমি কিছুই বলতে পারলাম না। তারপর কাঁদতে কাঁদতে ধূসর টাট্টুটার দিকে তাকালাম, দেখি তার পিঠে মাইকেল, গায়ে সুন্দর পোশাক, পায়ে নতুন জুতো।`
  },
  {
    id: "body-brought",
    title: "Bartley’s Body Brought In",
    en: `NORA: They’re carrying a thing among them and there’s water dripping out of it and leaving a track by the big stones.

CATHLEEN: (in a whisper to the women) Is it Bartley it is?

ONE OF THE WOMEN: It is surely. God rest his soul.

[SFX: table dragged; plank set down]

Two younger women come in and pull out the table. Then men carry in the body of Bartley, laid on a plank, with a bit of a sail over it, and lay it on the table.

ONE OF THE WOMEN: The gray pony knocked him into the sea, and he was washed out where there is a great surf on the white rocks.

[SFX: low group keening]`,
    bn: `নোরা: ওরা ধরাধরি করে কী যেন আনছে, তা থেকে জল ঝরে বড় পাথরগুলোর পাশে দাগ পড়ছে।

ক্যাথলিন: (ফিসফিস করে) ও কি বার্টলি?

একজন নারী: হ্যাঁ, সে-ই। ঈশ্বর তার আত্মাকে শান্তি দিন।

দু'জন তরুণী ঢুকে টেবিল টেনে আনে। পুরুষেরা তক্তায় শোয়ানো, পালের টুকরোয় ঢাকা বার্টলির দেহ এনে টেবিলে রাখে।

একজন নারী: ধূসর টাট্টুটা ধাক্কা মেরে তাকে সমুদ্রে ফেলে দেয়; সাদা পাথরে যেখানে প্রচণ্ড ঢেউ আছড়ে পড়ে, সেখানে সে ভেসে যায়।`
  },
  {
    id: "finale",
    title: "Final Acceptance · Closing",
    en: `MAURYA: (raising her head) They’re all gone now, and there isn’t anything more the sea can do to me.... I’ll have no call now to be up crying and praying when the wind breaks from the south... I’ll have no call now to be going down and getting Holy Water in the dark nights after Samhain, and I won’t care what way the sea is when the other women will be keening.

MAURYA: (drops Michael’s clothes across Bartley’s feet, and sprinkles the Holy Water over him) It isn’t that I haven’t prayed for you, Bartley, to the Almighty God... but it’s a great rest I’ll have now, and it’s time surely.

MAURYA: (puts the empty cup mouth downwards on the table, and lays her hands together on Bartley’s feet) They’re all together this time, and the end is come. May the Almighty God have mercy on Bartley’s soul, and on Michael’s soul, and on the souls of Sheamus and Patch, and Stephen and Shawn; and may He have mercy on my soul, Nora, and on the soul of every one is left living in the world.

[MUSIC: flute theme returns very softly]

MAURYA: Michael has a clean burial in the far north, by the grace of the Almighty God. Bartley will have a fine coffin out of the white boards, and a deep grave surely. What more can we want than that? No man at all can be living for ever, and we must be satisfied.

She kneels down again and the curtain falls slowly.

[SFX: one wave; distant bell; silence]`,
    bn: `মরিয়া: সবাই চলে গেছে, সমুদ্রের আর আমার কিছু করার নেই... দক্ষিণ থেকে ঝোড়ো বাতাস উঠলে আমাকে আর রাত জেগে কাঁদতে আর প্রার্থনা করতে হবে না। সামহেইনের পরের অন্ধকার রাতগুলোতে আর পবিত্র জল আনতে যেতে হবে না।

মরিয়া: এমন নয় যে আমি তোমার জন্য সর্বশক্তিমান ঈশ্বরের কাছে প্রার্থনা করিনি, বার্টলি... কিন্তু এবার আমার বড় বিশ্রাম, আর সময়ও হয়েছে।

মরিয়া: এবার সবাই একসঙ্গে, আর শেষ এসে গেছে। সর্বশক্তিমান ঈশ্বর বার্টলির আত্মাকে, মাইকেলের আত্মাকে, শেমাস আর প্যাচ, স্টিফেন আর শনের আত্মাকে দয়া করুন; আর তিনি দয়া করুন আমার আত্মাকে, নোরা, এবং পৃথিবীতে বেঁচে থাকা প্রত্যেকের আত্মাকে।

মরিয়া: সর্বশক্তিমান ঈশ্বরের কৃপায় মাইকেল দূর উত্তরে যথাযথ সমাধি পেয়েছে। বার্টলি সাদা তক্তার সুন্দর কফিন পাবে, আর অবশ্যই গভীর কবর। এর বেশি আর কী চাইতে পারি? কোনও মানুষই চিরকাল বাঁচে না, আমাদের সন্তুষ্ট থাকতেই হবে।

সে আবার হাঁটু গেড়ে বসে; ধীরে পর্দা নামে।`
  }
];

/* ---------- Script rendering ---------- */
let currentLang = "both";

function renderScript() {
  const container = document.getElementById("script-content");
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
      if (/^[A-Z][A-Z\s]+:/.test(line) || /^[ক-হ\s]+:/.test(line)) {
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

/* ---------- TTS ---------- */
let currentUtter = null;
let ttsIndex = 0;
let ttsPlaylist = [];
let isPlaying = false;

function getVoice(lang) {
  const voices = speechSynthesis.getVoices();
  if (lang === "bn") {
    return voices.find(v => v.lang.startsWith("bn")) ||
           voices.find(v => v.lang.includes("Bengali")) ||
           voices.find(v => v.lang.startsWith("hi")) ||
           voices[0];
  }
  return voices.find(v => v.lang.startsWith("en") && v.name.includes("Female")) ||
         voices.find(v => v.lang.startsWith("en")) ||
         voices[0];
}

function speak(text, lang, title) {
  stopTTS();
  const utter = new SpeechSynthesisUtterance(text.replace(/\[.*?\]/g, " ").replace(/\s+/g, " ").trim());
  utter.lang = lang === "bn" ? "bn-IN" : "en-GB";
  utter.rate = lang === "bn" ? 0.95 : 0.92;
  utter.pitch = 1;
  const voice = getVoice(lang);
  if (voice) utter.voice = voice;

  currentUtter = utter;
  isPlaying = true;
  updatePlayerUI(title || "Playing…");

  utter.onend = () => {
    isPlaying = false;
    updatePlayerUI();
    if (ttsPlaylist.length && ttsIndex < ttsPlaylist.length - 1) {
      ttsIndex++;
      playTTSItem(ttsIndex);
    }
  };
  utter.onerror = () => { isPlaying = false; updatePlayerUI(); };

  speechSynthesis.speak(utter);
  document.getElementById("player-bar").classList.remove("hidden");
}

function stopTTS() {
  speechSynthesis.cancel();
  currentUtter = null;
  isPlaying = false;
  updatePlayerUI();
}

function updatePlayerUI(title) {
  const bar = document.getElementById("player-bar");
  const now = document.getElementById("now-playing");
  const btn = document.getElementById("btn-play");
  if (title) now.textContent = title;
  btn.textContent = isPlaying ? "⏸" : "▶️";
  if (!isPlaying && !title) now.textContent = "Stopped";
}

/* ---------- Listen tab list ---------- */
function renderTTSList() {
  const list = document.getElementById("tts-list");
  list.innerHTML = "";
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
      ttsPlaylist = SCRIPT_PARTS;
      ttsIndex = i;
      playTTSItem(i);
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
  `;
  list.appendChild(full);

  document.getElementById("play-all-en").onclick = () => {
    ttsPlaylist = SCRIPT_PARTS.map(p => ({ ...p, _lang: "en" }));
    ttsIndex = 0;
    playTTSItem(0, "en");
  };
  document.getElementById("play-all-bn").onclick = () => {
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
  speak(text, lang, part.title + (lang === "bn" ? " (বাংলা)" : " (EN)"));

  document.querySelectorAll(".audio-item").forEach((el, i) => {
    el.classList.toggle("playing", i === idx);
  });
}

/* ---------- Player controls ---------- */
document.getElementById("btn-play").addEventListener("click", () => {
  if (isPlaying) {
    speechSynthesis.pause();
    isPlaying = false;
  } else {
    if (speechSynthesis.paused) {
      speechSynthesis.resume();
      isPlaying = true;
    }
  }
  updatePlayerUI();
});

document.getElementById("btn-stop").addEventListener("click", stopTTS);

document.getElementById("btn-prev").addEventListener("click", () => {
  if (ttsIndex > 0) {
    ttsIndex--;
    playTTSItem(ttsIndex);
  }
});

document.getElementById("btn-next").addEventListener("click", () => {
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
    document.getElementById(tab.dataset.tab).classList.add("active");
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
  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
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
speechSynthesis.onvoiceschanged = () => {}; // warm up
renderScript();
renderTTSList();
