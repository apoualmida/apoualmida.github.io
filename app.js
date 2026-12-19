// 1. تهيئة شبكة Pi Network عند فتح التطبيق
const Pi = window.Pi;
let currentUser = null;

async function initPi() {
    try {
        Pi.init({ version: "2.0", sandbox: true }); // اجعل sandbox: false عند النشر الفعلي
        const scopes = ['username', 'payments'];
        
        function onIncompletePaymentFound(payment) {
            console.log("دفعة غير مكتملة:", payment);
        }

        const auth = await Pi.authenticate(scopes, onIncompletePaymentFound);
        currentUser = auth.user;
        document.getElementById('pi-user').innerText = `مرحباً رائد: @${currentUser.username}`;
    } catch (err) {
        console.error("خطأ في مصادقة Pi:", err);
        document.getElementById('pi-user').innerText = "وضع الضيف (افتح التطبيق من متصفح Pi)";
    }
}

// تشغيل المصادقة تلقائياً
window.onload = initPi;

// 2. قاموس محلي مبسط للهجات (كنواة للتعلم الذاتي)
const localDialects = {
    "شن الجو": "كيف الحال / What's up",
    "نبي": "أريد / I want",
    "باهي": "حسناً / Okay",
    "هلبة": "كثيراً / A lot",
    "توا": "الآن / Now",
    "وين": "أين / Where"
};

// دالة تنظيف اللهجة وتحويلها قبل الترجمة
function normalizeDialect(text) {
    let processedText = text;
    for (const [dialect, standard] of Object.entries(localDialects)) {
        const regex = new RegExp(dialect, "g");
        processedText = processedText.replace(regex, standard.split('/')[0].trim());
    }
    return processedText;
}

// 3. دالة ترجمة النصوص عبر API مجاني
async function translateText() {
    const rawText = document.getElementById('input-text').value.trim();
    const sourceLang = document.getElementById('source-lang').value;
    const targetLang = document.getElementById('target-lang').value;
    const outputBox = document.getElementById('output-text');

    if (!rawText) {
        outputBox.innerText = "الرجاء إدخال نص للترجمة.";
        return;
    }

    outputBox.innerText = "جاري الترجمة... ⏳";

    // معالجة الكلمات العامية/الليبية إذا كانت اللغة المصدر عربية
    const textToTranslate = (sourceLang === 'ar') ? normalizeDialect(rawText) : rawText;

    try {
        // استخدام MyMemory API المجاني للترجمة الفورية
        const url = `https://translated.net{encodeURIComponent(textToTranslate)}&langpair=${sourceLang}|${targetLang}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data && data.responseData && data.responseData.translatedText) {
            outputBox.innerText = data.responseData.translatedText;
        } else {
            outputBox.innerText = "تعذرت الترجمة حالياً، حاول مرة أخرى.";
        }
    } catch (error) {
        console.error("خطأ في الترجمة:", error);
        outputBox.innerText = "حدث خطأ في الاتصال بالشبكة.";
    }
}

// 4. دالة استخراج النص من لقطات الشاشة (Screenshots) وترجمته
async function processScreenshot() {
    const fileInput = document.getElementById('image-input');
    const statusText = document.getElementById('ocr-status');
    const inputTextArea = document.getElementById('input-text');

    if (!fileInput.files || fileInput.files.length === 0) return;

    const imageFile = fileInput.files[0];
    statusText.innerText = "جاري قراءة النص من الصورة... قد يستغرق بضع ثوانٍ 🔍";

    try {
        // قراءة النص باللغتين العربية والإنجليزية
        const result = await Tesseract.recognize(
            imageFile,
            'ara+eng',
            {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        statusText.innerText = `جاري الاستخراج: ${Math.round(m.progress * 100)}%`;
                    }
                }
            }
        );

        const extractedText = result.data.text.trim();
        if (extractedText) {
            inputTextArea.value = extractedText;
            statusText.innerText = "تم استخراج النص بنجاح! جاري الترجمة...";
            translateText(); // ترجمة النص المستخرج تلقائياً
        } else {
            statusText.innerText = "لم يتم العثور على نص واضح في الصورة.";
        }
    } catch (error) {
        console.error("خطأ في قراءة الصورة:", error);
        statusText.innerText = "فشل استخراج النص من الصورة.";
    }
}

// 5. دالة نسخ النتيجة
function copyResult() {
    const text = document.getElementById('output-text').innerText;
    if (text && text !== "ستظهر الترجمة هنا...") {
        navigator.clipboard.writeText(text);
        alert("تم نسخ الترجمة إلى الحافظة! ✅");
    }
}
