function loadScript(url, callback) {
    const script = document.createElement("script");
    script.src = url;
    script.onload = callback;
    script.onerror = () => console.warn("تعذر تحميل:", url);
    document.head.appendChild(script);
}

const PI_SDK_URL = ["https:", "", "https://minepi.com", "pi-sdk.js"].join("/");
const TESSERACT_URL = ["https:", "", "cdn.jsdelivr.net", "npm", "tesseract.js@5", "dist", "tesseract.min.js"].join("/");

document.addEventListener("DOMContentLoaded", () => {
    const userStatus = document.getElementById("userStatus");

    loadScript(PI_SDK_URL, () => {
        if (window.Pi) {
            try {
                window.Pi.init({ version: "2.0", sandbox: false });
                authenticatePiUser();
            } catch (e) {
                userStatus.textContent = "وضع التصفح الحر";
            }
        } else {
            userStatus.textContent = "وضع التصفح الحر (افتحه داخل Pi Browser للربط)";
        }
    });

    loadScript(TESSERACT_URL, () => {
        console.log("Tesseract OCR جاهز");
    });
});

async function authenticatePiUser() {
    const userStatus = document.getElementById("userStatus");
    try {
        const scopes = ['username'];
        const auth = await window.Pi.authenticate(scopes, (payment) => {
            console.log("Incomplete payment:", payment);
        });
        userStatus.textContent = `مرحباً بالرائد: @${auth.user.username}`;
    } catch (err) {
        userStatus.textContent = "وضع التصفح الحر (افتحه داخل Pi Browser للربط)";
    }
}

const dialectDictionary = {
    "شن الجو": "كيف الحال",
    "شني": "ماذا",
    "شنو": "ماذا",
    "باهي": "حسناً",
    "هلبة": "كثيراً",
    "هلبا": "كثيراً",
    "توا": "الآن",
    "تو": "الآن",
    "نبي": "أريد",
    "تبي": "تريد",
    "يبي": "يريد",
    "نبو": "نريد",
    "ما نبيش": "لا أريد",
    "مش": "ليس",
    "وين": "أين",
    "علاش": "لماذا",
    "قداش": "كم",
    "بقداش": "بكم",
    "امتى": "متى",
    "غدوة": "غداً",
    "امس": "أمس",
    "البارح": "البارحة",
    "كويس": "جيد",
    "مليح": "جيد",
    "دير": "افعل",
    "ندير": "أفعل",
    "قولي": "أخبرني",
    "خليك": "ابق",
    "هكي": "هكذا",
    "هكا": "هكذا",
    "برشا": "كثيراً",
    "شوية": "قليلاً"
};

function normalizeDialect(text) {
    let normalized = text;
    for (const [dialectWord, fushaWord] of Object.entries(dialectDictionary)) {
        const regex = new RegExp(`(^|\\s)${dialectWord}(?=\\s|$|[؟!.,])`, "g");
        normalized = normalized.replace(regex, `$1${fushaWord}`);
    }
    return normalized;
}
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const imageInput = document.getElementById("imageInput");
const statusText = document.getElementById("statusText");

async function translateText() {
    let text = inputText.value.trim();
    if (!text) {
        statusText.textContent = "⚠️ الرجاء إدخال نص أولاً.";
        return;
    }

    let src = sourceLang.value;
    const tgt = targetLang.value;

    if (src === "ar-ly") {
        text = normalizeDialect(text);
        src = "ar";
    }

    if (src === tgt) {
        outputText.textContent = text;
        statusText.textContent = "";
        return;
    }

    statusText.textContent = "⏳ جاري الترجمة...";
    translateBtn.disabled = true;

    const googleBase = ["https:", "", "https://googleapis.com", "translate_a", "single?client=gtx&sl="].join("/");
    const myMemoryBase = ["https:", "", "api.mymemory.translated.net", "get?q="].join("/");

    try {
        const primaryUrl = `${googleBase}${src}&tl=${tgt}&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetch(primaryUrl);
        if (!response.ok) throw new Error("Primary API failed");

        const data = await response.json();
        const translated = data[0].map(item => item[0]).join("");

        outputText.textContent = translated;
        statusText.textContent = "✅ تمت الترجمة بنجاح";
    } catch (primaryError) {
        try {
            const fallbackSrc = src === "zh-CN" ? "zh" : src;
            const fallbackTgt = tgt === "zh-CN" ? "zh" : tgt;
            const fallbackUrl = `${myMemoryBase}${encodeURIComponent(text)}&langpair=${fallbackSrc}|${fallbackTgt}`;
            const fbResponse = await fetch(fallbackUrl);
            const fbData = await fbResponse.json();

            if (fbData && fbData.responseData && fbData.responseData.translatedText) {
                outputText.textContent = fbData.responseData.translatedText;
                statusText.textContent = "✅ تمت الترجمة بنجاح";
            } else {
                throw new Error("Fallback API failed");
            }
        } catch (fallbackError) {
            statusText.textContent = "❌ تعذر الاتصال بخدمة الترجمة، تأكد من الإنترنت وحاول مرة أخرى.";
        }
    } finally {
        translateBtn.disabled = false;
    }
}

imageInput.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (typeof window.Tesseract === "undefined") {
        statusText.textContent = "⏳ جاري تجهيز قارئ الصور، انتظر ثانيتين وحاول مجدداً...";
        return;
    }

    statusText.textContent = "🔍 جاري قراءة النص من الصورة (قد يستغرق بضع ثوانٍ)...";
    try {
        const langCode = sourceLang.value.startsWith("ar") ? "ara+eng" : "eng";
        const { data: { text } } = await window.Tesseract.recognize(file, langCode);

        if (text && text.trim()) {
            inputText.value = text.trim();
            statusText.textContent = "✅ تم استخراج النص! جاري الترجمة...";
            translateText();
        } else {
            statusText.textContent = "⚠️ لم يتم العثور على نص واضح في الصورة.";
        }
    } catch (err) {
        statusText.textContent = "❌ تعذر قراءة الصورة، جرب صورة أوضح.";
    }
});

translateBtn.addEventListener("click", translateText);

clearBtn.addEventListener("click", () => {
    inputText.value = "";
    outputText.textContent = "ستظهر الترجمة هنا...";
    statusText.textContent = "";
    imageInput.value = "";
});

copyBtn.addEventListener("click", () => {
    const text = outputText.textContent;
    if (!text || text === "ستظهر الترجمة هنا...") return;
    navigator.clipboard.writeText(text).then(() => {
        statusText.textContent = "📋 تم نسخ الترجمة إلى الحافظة!";
    });
});
