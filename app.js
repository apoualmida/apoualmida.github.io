// 1. تهيئة الاتصال بشبكة Pi Network
try {
    Pi.init({ version: "2.0", sandbox: false });
    Pi.authenticate(['username'], function(payment) {})
        .then(function(auth) {
            document.getElementById('piStatus').innerText = "مرحباً رائد Pi: @" + auth.user.username;
        })
        .catch(function(error) {
            console.log("Guest mode");
        });
} catch (e) {
    console.log("Not in Pi Browser");
}

// 2. قاموس محلي ذكي لتبسيط اللهجات العربية (خاصة الليبية والمغاربية والخليجية) قبل الترجمة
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
    "كيف حالك": "كيف حالك",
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

// 3. دالة الترجمة الفورية المجانية لجميع اللغات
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

    // تحويل الكلمات العامية إلى فصحى لضمان دقة الترجمة
    const textToTranslate = (sourceLang === 'ar') ? normalizeDialect(rawText) : rawText;

    try {
        const url = `https://translated.net{encodeURIComponent(textToTranslate)}&langpair=${sourceLang}|${targetLang}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data && data.responseData && data.responseData.translatedText) {
            outputBox.innerText = data.responseData.translatedText;
        } else {
            outputBox.innerText = "تعذر الحصول على الترجمة، حاول مرة أخرى.";
        }
    } catch (error) {
        outputBox.innerText = "تأكد من اتصالك بالإنترنت وحاول مجدداً.";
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

    // تحديد لغة القراءة (إنجليزية أو عربية)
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
