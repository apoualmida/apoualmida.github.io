const FIREBASE_DB_URL = "ضع_رابط_FIREBASE_هنا";

const uiStrings = {
  ar: { dir: "rtl", uiLbl: "🌐 لغة التطبيق:", sub: "تواصل وترجم بلغتك ولهجتك مع رواد Pi حول العالم", tabT: "🔄 المترجم والصور", tabC: "💬 دردشة الرواد الحية", from: "من لغة / لهجة:", to: "إلى لغة:", inpLbl: "اكتب رسالتك أو اللهجة المراد ترجمتها:", inpPh: "اكتب هنا...", ocrBtn: "📷 ترجمة لقطة شاشة (Screenshot)", ocrSt: "اختر صورة لاستخراج النص وترجمته", trBtn: "ترجم الآن 🔄", resLbl: "الترجمة:", outPh: "ستظهر الترجمة هنا...", copy: "📋 نسخ للرد", share: "📤 مشاركة", chatLang: "لغتك المفضلة لقراءة رسائل الرواد:", chatPh: "اكتب رسالتك للرواد بلهجتك...", send: "إرسال", trMsg: "🌐 ترجم إلى لغتي" },
  en: { dir: "ltr", uiLbl: "🌐 App Language:", sub: "Connect and translate in your language & dialect with Pi Pioneers worldwide", tabT: "🔄 Translator & OCR", tabC: "💬 Live Pioneers Chat", from: "From Language / Dialect:", to: "To Language:", inpLbl: "Write your message or dialect to translate:", inpPh: "Type here...", ocrBtn: "📷 Translate Screenshot (OCR)", ocrSt: "Select an image to extract & translate text", trBtn: "Translate Now 🔄", resLbl: "Translation:", outPh: "Translation will appear here...", copy: "📋 Copy Reply", share: "📤 Share", chatLang: "Your preferred language to read messages:", chatPh: "Write your message to Pioneers...", send: "Send", trMsg: "🌐 Translate to my language" },
  zh: { dir: "ltr", uiLbl: "🌐 应用语言:", sub: "与全球 Pi 先锋使用您的语言和方言交流翻译", tabT: "🔄 翻译与截图", tabC: "💬 先锋实时聊天", from: "源语言 / 方言:", to: "目标语言:", inpLbl: "输入您要翻译的消息或方言:", inpPh: "在此输入...", ocrBtn: "📷 翻译屏幕截图 (OCR)", ocrSt: "选择图片以提取并翻译文字", trBtn: "立即翻译 🔄", resLbl: "翻译结果:", outPh: "翻译将显示在这里...", copy: "📋 复制回复", share: "📤 分享", chatLang: "您阅读消息的首选语言:", chatPh: "向先锋发送消息...", send: "发送", trMsg: "🌐 翻译成我的语言" },
  hi: { dir: "ltr", uiLbl: "🌐 ऐप भाषा:", sub: "दुनिया भर के Pi पायनियर्स के साथ अपनी भाषा में जुड़ें और अनुवाद करें", tabT: "🔄 अनुवादक और फोटो", tabC: "💬 लाइव पायनियर चैट", from: "भाषा / बोली से:", to: "इस भाषा में:", inpLbl: "अनुवाद करने के लिए अपना संदेश लिखें:", inpPh: "यहाँ लिखें...", ocrBtn: "📷 स्क्रीनशॉट अनुवाद करें", ocrSt: "टेक्स्ट निकालने के लिए फोटो चुनें", trBtn: "अभी अनुवाद करें 🔄", resLbl: "अनुवाद:", outPh: "अनुवाद यहाँ दिखाई देगा...", copy: "📋 कॉपी करें", share: "📤 साझा करें", chatLang: "संदेश पढ़ने के लिए आपकी पसंदीदा भाषा:", chatPh: "पायनियर्स को संदेश लिखें...", send: "भेजें", trMsg: "🌐 मेरी भाषा में अनुवाद करें" },
  vi: { dir: "ltr", uiLbl: "🌐 Ngôn ngữ ứng dụng:", sub: "Kết nối và dịch thuật bằng ngôn ngữ của bạn với Pioneers toàn cầu", tabT: "🔄 Dịch & Ảnh chụp", tabC: "💬 Trò chuyện trực tiếp", from: "Từ ngôn ngữ:", to: "Sang ngôn ngữ:", inpLbl: "Nhập tin nhắn hoặc tiếng địa phương cần dịch:", inpPh: "Nhập tại đây...", ocrBtn: "📷 Dịch ảnh chụp màn hình", ocrSt: "Chọn ảnh để trích xuất và dịch văn bản", trBtn: "Dịch ngay 🔄", resLbl: "Bản dịch:", outPh: "Bản dịch sẽ hiện ở đây...", copy: "📋 Sao chép", share: "📤 Chia sẻ", chatLang: "Ngôn ngữ ưu tiên để đọc tin nhắn:", chatPh: "Viết tin nhắn cho Pioneers...", send: "Gửi", trMsg: "🌐 Dịch sang ngôn ngữ của tôi" },
  ko: { dir: "ltr", uiLbl: "🌐 앱 언어:", sub: "전 세계 Pi 파이오니어들과 모국어 및 방언으로 소통하고 번역하세요", tabT: "🔄 번역 및 스크린샷", tabC: "💬 실시간 채팅", from: "원본 언어 / 방언:", to: "번역할 언어:", inpLbl: "번역할 메시지나 방언을 입력하세요:", inpPh: "여기에 입력...", ocrBtn: "📷 스크린샷 번역 (OCR)", ocrSt: "텍스트를 추출할 이미지를 선택하세요", trBtn: "지금 번역 🔄", resLbl: "번역 결과:", outPh: "번역 결과가 여기에 표시됩니다...", copy: "📋 복사하기", share: "📤 공유하기", chatLang: "메시지를 읽을 선호 언어:", chatPh: "파이오니어들에게 메시지 작성...", send: "전송", trMsg: "🌐 내 언어로 번역" },
  id: { dir: "ltr", uiLbl: "🌐 Bahasa Aplikasi:", sub: "Terhubung dan terjemahkan dalam bahasa Anda dengan Pioneer Pi di seluruh dunia", tabT: "🔄 Penerjemah & Gambar", tabC: "💬 Obrolan Langsung", from: "Dari Bahasa:", to: "Ke Bahasa:", inpLbl: "Tulis pesan atau dialek Anda untuk diterjemahkan:", inpPh: "Ketik di sini...", ocrBtn: "📷 Terjemahkan Tangkapan Layar", ocrSt: "Pilih gambar untuk mengekstrak teks", trBtn: "Terjemahkan Sekarang 🔄", resLbl: "Terjemahan:", outPh: "Terjemahan akan muncul di sini...", copy: "📋 Salin Balasan", share: "📤 Bagikan", chatLang: "Bahasa pilihan untuk membaca pesan:", chatPh: "Tulis pesan ke Pioneer...", send: "Kirim", trMsg: "🌐 Terjemahkan ke bahasa saya" },
  es: { dir: "ltr", uiLbl: "🌐 Idioma de la App:", sub: "Conecta y traduce en tu idioma y dialecto con Pioneros de Pi en todo el mundo", tabT: "🔄 Traductor y Capturas", tabC: "💬 Chat en Vivo", from: "Del idioma / dialecto:", to: "Al idioma:", inpLbl: "Escribe tu mensaje o dialecto para traducir:", inpPh: "Escribe aquí...", ocrBtn: "📷 Traducir Captura de Pantalla", ocrSt: "Selecciona una imagen para extraer texto", trBtn: "Traducir Ahora 🔄", resLbl: "Traducción:", outPh: "La traducción aparecerá aquí...", copy: "📋 Copiar", share: "📤 Compartir", chatLang: "Tu idioma preferido para leer mensajes:", chatPh: "Escribe un mensaje a los Pioneros...", send: "Enviar", trMsg: "🌐 Traducir a mi idioma" },
  fr: { dir: "ltr", uiLbl: "🌐 Langue de l'app :", sub: "Communiquez et traduisez dans votre langue avec les Pionniers Pi du monde entier", tabT: "🔄 Traducteur & Image", tabC: "💬 Chat en Direct", from: "De la langue / dialecte :", to: "Vers la langue :", inpLbl: "Écrivez votre message ou dialecte à traduire :", inpPh: "Écrivez ici...", ocrBtn: "📷 Traduire une capture d'écran", ocrSt: "Choisissez une image pour extraire le texte", trBtn: "Traduire maintenant 🔄", resLbl: "Traduction :", outPh: "La traduction apparaîtra ici...", copy: "📋 Copier", share: "📤 Partager", chatLang: "Votre langue préférée pour lire les messages :", chatPh: "Écrivez un message aux Pionniers...", send: "Envoyer", trMsg: "🌐 Traduire dans ma langue" },
  tr: { dir: "ltr", uiLbl: "🌐 Uygulama Dili:", sub: "Dünyadaki Pi Öncüleri ile kendi dilinizde iletişim kurun ve çevirin", tabT: "🔄 Çevirmen ve Görsel", tabC: "💬 Canlı Öncü Sohbeti", from: "Kaynak Dil / Lehçe:", to: "Hedef Dil:", inpLbl: "Çevrilecek mesajınızı veya lehçenizi yazın:", inpPh: "Buraya yazın...", ocrBtn: "📷 Ekran Görüntüsü Çevir", ocrSt: "Metin çıkarmak için bir resim seçin", trBtn: "Şimdi Çevir 🔄", resLbl: "Çeviri:", outPh: "Çeviri burada görünecek...", copy: "📋 Kopyala", share: "📤 Paylaş", chatLang: "Mesajları okumak için tercih ettiğiniz dil:", chatPh: "Öncülere mesaj yazın...", send: "Gönder", trMsg: "🌐 Dilime çevir" },
  ru: { dir: "ltr", uiLbl: "🌐 Язык приложения:", sub: "Общайтесь и переводите на свой язык с Пионерами Pi по всему миру", tabT: "🔄 Переводчик и Фото", tabC: "💬 Живой Чат Пионеров", from: "С языка / диалекта:", to: "На язык:", inpLbl: "Введите сообщение для перевода:", inpPh: "Введите текст...", ocrBtn: "📷 Перевести скриншот", ocrSt: "Выберите изображение для распознавания текста", trBtn: "Перевести сейчас 🔄", resLbl: "Перевод:", outPh: "Перевод появится здесь...", copy: "📋 Копировать", share: "📤 Поделиться", chatLang: "Предпочитаемый язык для чтения сообщений:", chatPh: "Напишите сообщение Пионерам...", send: "Отправить", trMsg: "🌐 Перевести на мой язык" }
};

let currentUILang = "ar";
const langs = [
  ["ar", "العربية / اللهجات (Arabic)"], ["en", "الإنجليزية (English)"], ["zh-CN", "الصينية المبسطة (中文)"], ["zh-TW", "الصينية التقليدية (繁體中文)"],
  ["hi", "الهندية (हिन्दी)"], ["vi", "الفيتنامية (Tiếng Việt)"], ["ko", "الكورية (한국어)"], ["id", "الإندونيسية (Bahasa Indonesia)"],
  ["tl", "الفلبينية (Tagalog)"], ["es", "الإسبانية (Español)"], ["fr", "الفرنسية (Français)"], ["pt", "البرتغالية (Português)"],
  ["ru", "الروسية (Русский)"], ["tr", "التركية (Türkçe)"], ["de", "الألمانية (Deutsch)"], ["ja", "اليابانية (日本語)"],
  ["ur", "الأردية (اردو)"], ["bn", "البنغالية (বাংলা)"], ["fa", "الفارسية (فارسی)"], ["ms", "الماليزية (Bahasa Melayu)"],
  ["th", "التايلاندية (ไทย)"], ["it", "الإيطالية (Italiano)"]
];

const s = document.getElementById("sourceLang");
const t = document.getElementById("targetLang");
const cLang = document.getElementById("myChatLang");
langs.forEach(l => {
  s.add(new Option(l[1], l[0]));
  t.add(new Option(l[1], l[0]));
  cLang.add(new Option(l[1], l[0]));
});
s.value = "ar";
t.value = "en";
cLang.value = "ar";

function changeUILanguage(langCode) {
  const ui = uiStrings[langCode] || uiStrings.en;
  currentUILang = langCode;
  document.getElementById("htmlTag").dir = ui.dir;
  document.getElementById("uiLangLabel").innerText = ui.uiLbl;
  document.getElementById("uiSubtitle").innerText = ui.sub;
  document.getElementById("tabTrans").innerText = ui.tabT;
  document.getElementById("tabChat").innerText = ui.tabC;
  document.getElementById("lblFrom").innerText = ui.from;
  document.getElementById("lblTo").innerText = ui.to;
  document.getElementById("lblInput").innerText = ui.inpLbl;
  document.getElementById("inputText").placeholder = ui.inpPh;
  document.getElementById("lblOcrBtn").innerText = ui.ocrBtn;
  document.getElementById("ocrStatus").innerText = ui.ocrSt;
  document.getElementById("translateBtn").innerText = ui.trBtn;
  document.getElementById("lblResult").innerText = ui.resLbl;
  document.getElementById("outputText").innerText = ui.outPh;
  document.getElementById("copyBtn").innerText = ui.copy;
  document.getElementById("shareBtn").innerText = ui.share;
  document.getElementById("lblChatLang").innerText = ui.chatLang;
  document.getElementById("chatInput").placeholder = ui.chatPh;
  document.getElementById("sendChatBtn").innerText = ui.send;
  const tv = (langCode === "zh") ? "zh-CN" : langCode;
  if ([...cLang.options].some(o => o.value === tv)) cLang.value = tv;
}

(function () {
  const nav = (navigator.language || "ar").slice(0, 2).toLowerCase();
  if (uiStrings[nav]) {
    document.getElementById("uiLangSelect").value = nav;
    changeUILanguage(nav);
  }
})();

let pioneerName = "Pioneer #" + Math.floor(1000 + Math.random() * 9000);
(function () {
  const sc = document.createElement("script");
  sc.src = ["https://sdk", "minepi.com", "pi-sdk.js"].join("/").replace("sdk/", "sdk.");
  sc.onload = () => {
    try {
