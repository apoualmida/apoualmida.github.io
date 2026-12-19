const langs = [
  ["ar", "العربية / اللهجات"],
  ["en", "الإنجليزية (English)"],
  ["zh-CN", "الصينية المبسطة (中文)"],
  ["zh-TW", "الصينية التقليدية (繁體中文)"],
  ["hi", "الهندية (हिन्दी)"],
  ["vi", "الفيتنامية (Tiếng Việt)"],
  ["ko", "الكورية (한국어)"],
  ["id", "الإندونيسية (Bahasa Indonesia)"],
  ["tl", "الفلبينية (Tagalog)"],
  ["es", "الإسبانية (Español)"],
  ["fr", "الفرنسية (Français)"],
  ["pt", "البرتغالية (Português)"],
  ["ru", "الروسية (Русский)"],
  ["tr", "التركية (Türkçe)"],
  ["de", "الألمانية (Deutsch)"],
  ["ja", "اليابانية (日本語)"],
  ["ur", "الأردية (اردو)"],
  ["bn", "البنغالية (বাংলা)"],
  ["fa", "الفارسية (فارسی)"],
  ["ms", "الماليزية (Bahasa Melayu)"],
  ["th", "التايلاندية (ไทย)"],
  ["it", "الإيطالية (Italiano)"]
];

const s = document.getElementById("sourceLang");
const t = document.getElementById("targetLang");
langs.forEach(l => {
  s.add(new Option(l[1], l[0]));
  t.add(new Option(l[1], l[0]));
});
s.value = "ar";
t.value = "en";

(function () {
  const sc = document.createElement("script");
  sc.src = ["https://sdk", "minepi.com", "pi-sdk.js"].join("/").replace("sdk/", "sdk.");
  sc.onload = () => {
    try {
      if (typeof Pi !== "undefined") {
        Pi.init({ version: "2.0", sandbox: false });
        document.getElementById("piStatus").innerText = "✅ متصل بمتصفح Pi Network";
      }
    } catch (e) {
      document.getElementById("piStatus").innerText = "وضع الضيف";
    }
  };
  sc.onerror = () => {
    document.getElementById("piStatus").innerText = "وضع الضيف (افتح التطبيق من متصفح Pi)";
  };
  document.head.appendChild(sc);
})();

function normalizeDialect(txt) {
  const m = {
    "شن الجو": "كيف الحال",
    "شن الاخبار": "ما الأخبار",
    "باهي": "جيد",
    "هلبا": "كثيرا",
    "توا": "الآن",
    "نبغى": "أريد",
    "نبي": "أريد",
    "عايز": "أريد",
    "شلونك": "كيف حالك",
    "واش راك": "كيف حالك",
    "مليح": "جيد",
    "برشا": "كثيرا"
  };
  for (const [k, v] of Object.entries(m)) {
    txt = txt.replace(new RegExp(k, "g"), v);
  }
  return txt;
}

function swapLanguages() {
  const tmp = s.value;
  s.value = t.value;
  t.value = tmp;
}

async function translateText() {
  const raw = document.getElementById("inputText").value.trim();
  const from = s.value;
  const to = t.value;
  const out = document.getElementById("outputText");
  const btn = document.getElementById("translateBtn");

  if (!raw) { out.innerText = "يرجى كتابة نص أولاً."; return; }
  if (from === to) { out.innerText = raw; return; }

  btn.disabled = true;
  out.innerText = "جاري الترجمة...";
  const q = (from === "ar") ? normalizeDialect(raw) : raw;

  try {
    const ep = ["https://api.mymemory", "translated.net", "get"].join(".").replace(".get", "/get");
    const r = await fetch(ep + "?q=" + encodeURIComponent(q) + "&langpair=" + from + "|" + to);
    const d = await r.json();
    if (d && d.responseData && d.responseData.translatedText) {
      const tr = d.responseData.translatedText;
      out.innerText = tr;
      const b = document.createElement("div");
      b.className = "bbl";
      b.innerHTML = "<div class='orig'>" + raw + "</div><div class='trns'>" + tr + "</div>";
      document.getElementById("chatHistory").prepend(b);
    } else {
      out.innerText = "تعذر الحصول على ترجمة، حاول مجدداً.";
    }
  } catch (e) {
    out.innerText = "خطأ في الاتصال بالإنترنت.";
  } finally {
    btn.disabled = false;
  }
}

function copyResult() {
  const txt = document.getElementById("outputText").innerText;
  const cb = document.getElementById("copyBtn");
  if (!txt || txt.startsWith("ستظهر") || txt.startsWith("جاري")) return;
  navigator.clipboard.writeText(txt).then(() => {
    cb.innerText = "✔ تم النسخ!";
    setTimeout(() => cb.innerText = "📋 نسخ للرد", 2000);
  });
}

function shareResult() {
  const txt = document.getElementById("outputText").innerText;
  if (!txt || txt.startsWith("ستظهر") || txt.startsWith("جاري")) return;
  if (navigator.share) navigator.share({ text: txt });
  else copyResult();
}

function clearHistory() {
  document.getElementById("chatHistory").innerHTML = "";
}
