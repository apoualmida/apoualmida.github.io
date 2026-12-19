// 1. تهيئة الاتصال بشبكة Pi Network
try {
    if (typeof Pi !== 'undefined') {
        Pi.init({ version: "2.0", sandbox: false });
        Pi.authenticate(['username'], function(payment) {})
            .then(function(auth) {
                document.getElementById('piStatus').innerText = "مرحباً رائد Pi: @" + auth.user.username;
            })
            .catch(function(error) {
                console.log("Guest mode");
            });
    }
} catch (e) {
    console.log("Not in Pi Browser");
}

// 2. قاموس محلي لتبسيط اللهجات العربية قبل الترجمة
const dialectDictionary = {
    "شن الأمور": "ما الأخبار",
    "شن الجو": "كيف الحال",
    "باهي": "جيد",
    "هلبا": "كثيراً",
    "هلبة": "كثيراً",
    "توا": "الآن",
    "نبّي": "أريد",
    "نبي": "أريد",
    "مفيش": "لا يوجد",
    "علاش": "لماذا",
    "وين": "أين",
    "امتى": "متى",
    "يعطيك الصحة": "شكراً لك",
    "برشا": "كثيراً",
    "شلونك": "كيف حالك",
    "ابي": "أريد",
    "وش": "ماذا",
    "ازيك": "كيف حالك",
    "عايز": "أريد"
};

function normalizeDialect(text) {
    let processedText = text;
    for (const [dialectWord, standardWord] of Object.entries(dialectDictionary)) {
        const regex = new RegExp(dialectWord, "gi");
        processedText = processedText.replace(regex, standardWord);
    }
    return processedText;
}

// 3. دالة الترجمة الفورية المجانية لجميع اللغات مع خادم احتياطي
async function translateText() {
    const rawText = document.getElementById('inputText').value.trim();
    const sourceLang = document.getElementById('sourceLang').value;
    const targetLang = document.getElementById('targetLang').value;
    const outputBox = document.getElementById('outputText');

    if (!rawText) {
        outputBox.innerText = "يرجى كتابة نص للترجمة أولاً.";
        return;
    }

    if (sourceLang === targetLang) {
        outputBox.innerText = rawText;
        return;
    }

    outputBox.innerText = "جاري الترجمة...";

    const textToTranslate = (sourceLang === 'ar') ? normalizeDialect(rawText) : rawText;

    // تجميع الروابط برمجياً لضمان عدم اختصارها أو تلفها
    const primaryHost = "https://" + "api.mymemory.translated.net" + "/get?q=";
    const backupHost = "https://" + "https://googleapis.com" + "/translate_a/single?client=gtx&sl=";

    try {
        // المحاولة الأولى: خادم MyMemory المجاني
        const myMemoryUrl = primaryHost + encodeURIComponent(textToTranslate) + "&langpair=" + sourceLang + "|" + targetLang;
        const response = await fetch(myMemoryUrl);
        const data = await response.json();

        if (data && data.responseData && data.responseData.translatedText) {
            outputBox.innerText = data.responseData.translatedText;
            return;
        }
        throw new Error("Primary API failed");
    } catch (primaryError) {
        try {
            // المحاولة الثانية (الاحتياطية): واجهة الترجمة السريعة
            const fallbackUrl = backupHost + sourceLang + "&tl=" + targetLang + "&dt=t&q=" + encodeURIComponent(textToTranslate);
            const res = await fetch(fallbackUrl);
            const fallbackData = await res.json();
            if (fallbackData && fallbackData[0] && fallbackData[0][0] && fallbackData[0][0][0]) {
                outputBox.innerText = fallbackData[0].map(item => item[0]).join('');
                return;
            }
            outputBox.innerText = "تعذر الحصول على الترجمة، حاول مرة أخرى.";
        } catch (fallbackError) {
            outputBox.innerText = "تأكد من اتصالك بالإنترنت وحاول مجدداً.";
        }
    }
}

// 4. دالة استخراج النص من الصور (Screenshot) مجاناً داخل المتصفح
async function processImage() {
    const fileInput = document.getElementById('imageInput');
    const ocrStatus = document.getElementById('ocrStatus');
    const inputText = document.getElementById('inputText');
    const sourceLang = document.getElementById('sourceLang').value;

    if (!fileInput.files || fileInput.files.length === 0) return;

    const file = fileInput.files[0];
    ocrStatus.innerText = "جاري قراءة النص من الصورة... (قد يستغرق بضع ثوانٍ)";

    const tesseractLang = (sourceLang === 'ar') ? 'ara+eng' : 'eng';

    try {
        const result = await Tesseract.recognize(file, tesseractLang);
        const extractedText = result.data.text.trim();

        if (extractedText) {
            inputText.value = extractedText;
            ocrStatus.innerText = "تم استخراج النص بنجاح! جاري الترجمة...";
            translateText();
        } else {
            ocrStatus.innerText = "لم يتم العثور على نص واضح في الصورة.";
        }
    } catch (error) {
        ocrStatus.innerText = "حدث خطأ أثناء معالجة الصورة، جرب صورة أوضح.";
    }
}
