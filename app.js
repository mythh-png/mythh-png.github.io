/* MYTH — portfolio gallery
   The covers below are the built-in portfolio.
   Anything new you upload into the covers/ folder appears automatically. */

var GALLERY = [
  { file: "01-complicated.jpg",            title: "Complicated",             artist: "@wwenszy",        type: "Single cover",   month: "December 2026" },
  { file: "02-be-ur-man.jpg",              title: "be ur man",               artist: "@s0rrowmusic",    type: "Single cover",   month: "November 2026" },
  { file: "03-super-bee.jpg",              title: "Super Bee",               artist: "@mellowpvnk",     type: "Cover",          month: "November 2026" },
  { file: "04-i-never-want-this-to-end.jpg", title: "I Never Want This To End", artist: "@mellowpvnk",    type: "EP cover",       month: "October 2026" },
  { file: "05-oyasumination.jpg",          title: "oyasumination",           artist: "@vallyutaite",    type: "Cover",          month: "October 2026" },
  { file: "06-worth-the-wait.jpg",         title: "Worth The Wait",          artist: "@mahfouzz_",      type: "Single cover",   month: "October 2026" },
  { file: "07-paralyzed.jpg",              title: "Paralyzed",               artist: "@whatswrongnick", type: "Single cover",   month: "October 2026" },
  { file: "08-gmod.jpg",                   title: "Gmod",                    artist: "@mellowpvnk",     type: "Cover",          month: "October 2026" },
  { file: "09-love-gun.jpg",               title: "Love Gun",                artist: "@whatsaheart3",   type: "Single cover",   month: "October 2026" },
  { file: "10-bleed4u.jpg",                title: "bleed4u",                 artist: "kieri",           type: "Single cover",   month: "September 2026" },
  { file: "11-sore-loser.jpg",             title: "sore loser",              artist: "@andrewgardenn",  type: "Single cover",   month: "September 2026" },
  { file: "12-archive.jpg",                title: "Archive.",                artist: "Personal project", type: "Playlist cover", month: "September 2026" },
  { file: "13-kicking-cars.jpg", title: "Kicking Cars", artist: "@panchiko_deathmetal", type: "Cover", month: "September 2026" },
  { file: "14-wish.jpg", title: "wish", artist: "@aileyrainn", type: "Cover", month: "September 2026" },
  { file: "15-scars.jpg", title: "scars", artist: "@novulent", type: "Cover", month: "September 2026" },
  { file: "16-unknown-feelings.jpg", title: "unknown feelings", artist: "@novulent", type: "Cover", month: "September 2026" },
  { file: "17-how-can-i-forget.jpg", title: "How can i forget", artist: "@mahfouzz_", type: "Cover", month: "September 2026" },
  { file: "18-reckless-redesign.jpg", title: "Reckless", artist: "@chandol.wav", type: "Cover", month: "September 2026" },
  { file: "19-december-alchemy.jpg", title: "December Alchemy", artist: "@h3nce", type: "Cover", month: "August 2026" },
  { file: "20-some-kind-of-necromancer.jpg", title: "some kind of necromancer", artist: "@tigerreally", type: "Cover", month: "August 2026" },
  { file: "21-once-then-well-be-free.jpg", title: "Once then we'll be free", artist: "@whirrwhoreforlyfe", type: "Cover", month: "July 2026" },
  { file: "22-run-like-hell.jpg", title: "Run Like Hell", artist: "@ihatebixby", type: "Cover", month: "July 2026" },
  { file: "23-embers.jpg", title: "Embers", artist: "@deadbutterfliesband", type: "Cover", month: "July 2026" },
  { file: "24-float-away.jpg", title: "Float Away", artist: "@thegrinns", type: "Cover", month: "July 2026" },
  { file: "25-nervous.jpg", title: "Nervous", artist: "@cryingcitymusic", type: "Cover", month: "July 2026" },
  { file: "26-across-the-sea.jpg", title: "Across the sea", artist: "@bluchrist", type: "Cover", month: "July 2026" },
  { file: "27-intergrade.jpg", title: "Intergrade", artist: "@wwenszy", type: "Cover", month: "July 2026" },
  { file: "28-i-know-youre-sleeping.jpg", title: "I know you're sleeping", artist: "crayon", type: "Cover", month: "July 2026" },
  { file: "29-internet-romantics.jpg", title: "Internet romantics", artist: "@vlmpapc", type: "Cover", month: "July 2026" },
  { file: "30-doubt.jpg", title: "Doubt", artist: "chandol.wav", type: "Cover", month: "July 2026" },
  { file: "32-2002.jpg", title: "2002", artist: "Chandol", type: "Cover", month: "June 2026" }
];

var COVERS_DIR = "covers/";
var IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

var grid = document.getElementById("grid");
var countEl = document.getElementById("count");

var items = [];        // everything currently shown, in order
var lightbox = document.getElementById("lightbox");
var lbImg = document.getElementById("lb-img");
var lbTitle = document.getElementById("lb-title");
var lbMeta = document.getElementById("lb-meta");
var lastFocused = null;
var current = 0;

function metaLine(item) {
  var bits = [];
  if (item.type) bits.push(item.type);
  if (item.artist) bits.push(item.artist);
  if (item.month) bits.push(item.month);
  return bits.join(" · ");
}

function makeTile(item, index) {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "tile";
  btn.setAttribute("aria-label", "Open " + item.title + (item.artist ? " by " + item.artist : ""));

  var frame = document.createElement("div");
  frame.className = "tile-frame";

  var img = document.createElement("img");
  img.src = COVERS_DIR + encodeURIComponent(item.file);
  img.alt = item.title + (item.artist ? " — cover artwork for " + item.artist : " — cover artwork");
  img.loading = "eager";
  img.decoding = "async";
  img.width = 900;
  img.height = 900;
  frame.appendChild(img);

  var cap = document.createElement("span");
  cap.className = "tile-cap";

  var num = document.createElement("span");
  num.className = "tile-num";
  num.textContent = String(index + 1).padStart(2, "0");

  var title = document.createElement("span");
  title.className = "tile-title";
  title.textContent = item.title;

  cap.appendChild(num);
  cap.appendChild(title);

  var meta = document.createElement("span");
  meta.className = "tile-meta";

  var full = document.createElement("span");
  full.className = "meta-full";
  full.textContent = metaLine(item);

  var short = document.createElement("span");
  short.className = "meta-short";
  short.textContent = item.artist || item.type || "";

  meta.appendChild(full);
  meta.appendChild(short);

  btn.appendChild(frame);
  btn.appendChild(cap);
  btn.appendChild(meta);

  btn.addEventListener("click", function () { openLightbox(index); });

  return btn;
}

function render() {
  grid.innerHTML = "";
  items.forEach(function (item, i) {
    grid.appendChild(makeTile(item, i));
  });
  countEl.textContent = items.length + (items.length === 1 ? " cover" : " covers");

  // keep the scrolling ticker's count in sync with what is actually on the page
  var tickerText = items.length + " covers · 2026";
  var spans = document.querySelectorAll(".ticker-track span");
  for (var i = 0; i < spans.length; i++) {
    if (/^\d+ covers · 2026$/.test(spans[i].textContent.trim())) {
      spans[i].textContent = tickerText;
    }
  }
}

/* ---------- lightbox ---------- */

function openLightbox(index) {
  current = index;
  showCurrent();
  lastFocused = document.activeElement;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lb-close").focus();
}

function showCurrent() {
  var item = items[current];
  lbImg.src = COVERS_DIR + encodeURIComponent(item.file);
  lbImg.alt = item.title + (item.artist ? " — cover artwork for " + item.artist : " — cover artwork");
  lbTitle.textContent = item.title;
  lbMeta.textContent = metaLine(item);
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

function step(dir) {
  current = (current + dir + items.length) % items.length;
  showCurrent();
}

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
document.getElementById("lb-next").addEventListener("click", function () { step(1); });

lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", function (e) {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") step(-1);
  else if (e.key === "ArrowRight") step(1);
});

/* ---------- auto-add new uploads ----------
   When the site is served from GitHub Pages, ask GitHub for the list of files
   in covers/ and add any image that is not already in GALLERY.
   Name a new file "Title - @artist.jpg" and it appears with that name.
   If this call fails for any reason, the 12 built-in covers still show. */

function parseName(filename) {
  var base = filename.replace(IMAGE_EXT, "").replace(/[_-]+/g, " ").trim();
  var parts = base.split(" - ");
  if (parts.length >= 2) {
    return { title: parts[0].trim(), artist: parts[1].trim() };
  }
  return { title: base, artist: "" };
}

function loadUploaded() {
  var host = location.hostname;
  if (!/\.github\.io$/.test(host)) return;

  var owner = host.split(".")[0];
  var repo = owner + ".github.io";
  var api = "https://api.github.com/repos/" + owner + "/" + repo + "/contents/" + COVERS_DIR;

  fetch(api, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (list) {
      if (!Array.isArray(list)) return;

      var known = {};
      GALLERY.forEach(function (g) { known[g.file.toLowerCase()] = true; });

      var added = list
        .filter(function (f) {
          return f.type === "file" && IMAGE_EXT.test(f.name) && !known[f.name.toLowerCase()];
        })
        .sort(function (a, b) { return a.name.localeCompare(b.name); })
        .map(function (f) {
          var p = parseName(f.name);
          return { file: f.name, title: p.title, artist: p.artist, type: "", month: "New work" };
        });

      if (!added.length) return;

      // newest uploads first
      items = added.concat(items);
      render();
    })
    .catch(function () { /* built-in gallery still stands */ });
}

items = GALLERY.slice();
render();
loadUploaded();
