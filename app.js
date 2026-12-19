const DB_URL = "ضع_رابط_FIREBASE_هنا";
const UI = {
  ar:{d:"rtl",u:"🌐 لغة التطبيق:",s:"تواصل وترجم بلغتك ولهجتك مع رواد Pi حول العالم",tt:"🔄 المترجم والصور",tc:"💬 دردشة الرواد الحية",f:"من لغة / لهجة:",t:"إلى لغة:",il:"اكتب رسالتك أو اللهجة:",ip:"اكتب هنا...",ob:"📷 ترجمة لقطة شاشة",os:"اختر صورة لاستخراج النص",tb:"ترجم الآن 🔄",rl:"الترجمة:",op:"ستظهر الترجمة هنا...",cp:"📋 نسخ للرد",sh:"📤 مشاركة",cl:"لغتك لقراءة الرسائل:",ci:"اكتب رسالتك للرواد...",sb:"إرسال",tm:"🌐 ترجم إلى لغتي"},
  en:{d:"ltr",u:"🌐 App Language:",s:"Translate in your language with Pi Pioneers worldwide",tt:"🔄 Translator & OCR",tc:"💬 Live Pioneers Chat",f:"From:",t:"To:",il:"Write message or dialect:",ip:"Type here...",ob:"📷 Translate Screenshot",os:"Select image to extract text",tb:"Translate Now 🔄",rl:"Translation:",op:"Translation appears here...",cp:"📋 Copy",sh:"📤 Share",cl:"Chat reading language:",ci:"Write message...",sb:"Send",tm:"🌐 Translate"},
  zh:{d:"ltr",u:"🌐 应用语言:",s:"与全球 Pi 先锋使用您的语言交流翻译",tt:"🔄 翻译与截图",tc:"💬 先锋实时聊天",f:"源语言:",t:"目标语言:",il:"输入消息:",ip:"在此输入...",ob:"📷 翻译截图",os:"选择图片",tb:"立即翻译 🔄",rl:"翻译结果:",op:"翻译显示在这里...",cp:"📋 复制",sh:"📤 分享",cl:"阅读语言:",ci:"发送消息...",sb:"发送",tm:"🌐 翻译"},
  hi:{d:"ltr",u:"🌐 ऐप भाषा:",s:"Pi पायनियर्स के साथ अपनी भाषा में जुड़ें",tt:"🔄 अनुवाद और फोटो",tc:"💬 लाइव चैट",f:"से:",t:"में:",il:"संदेश लिखें:",ip:"यहाँ लिखें...",ob:"📷 स्क्रीनशॉट अनुवाद",os:"फोटो चुनें",tb:"अनुवाद करें 🔄",rl:"अनुवाद:",op:"अनुवाद यहाँ दिखेगा...",cp:"📋 कॉपी",sh:"📤 साझा करें",cl:"चैट भाषा:",ci:"संदेश लिखें...",sb:"भेजें",tm:"🌐 अनुवाद करें"},
  vi:{d:"ltr",u:"🌐 Ngôn ngữ:",s:"Kết nối với Pioneers toàn cầu",tt:"🔄 Dịch & Ảnh",tc:"💬 Trò chuyện",f:"Từ:",t:"Sang:",il:"Nhập tin nhắn:",ip:"Nhập tại đây...",ob:"📷 Dịch ảnh",os:"Chọn ảnh",tb:"Dịch ngay 🔄",rl:"Bản dịch:",op:"Bản dịch...",cp:"📋 Sao chép",sh:"📤 Chia sẻ",cl:"Ngôn ngữ đọc:",ci:"Viết tin...",sb:"Gửi",tm:"🌐 Dịch"},
  ko:{d:"ltr",u:"🌐 앱 언어:",s:"전 세계 Pi 파이오니어들과 소통하세요",tt:"🔄 번역 및 사진",tc:"💬 실시간 채팅",f:"원본:",t:"번역:",il:"메시지 입력:",ip:"여기에 입력...",ob:"📷 스크린샷 번역",os:"이미지 선택",tb:"지금 번역 🔄",rl:"번역 결과:",op:"번역 결과...",cp:"📋 복사",sh:"📤 공유",cl:"선호 언어:",ci:"메시지 작성...",sb:"전송",tm:"🌐 번역"},
  id:{d:"ltr",u:"🌐 Bahasa:",s:"Terhubung dengan Pioneer Pi dunia",tt:"🔄 Penerjemah",tc:"💬 Obrolan",f:"Dari:",t:"Ke:",il:"Tulis pesan:",ip:"Ketik di sini...",ob:"📷 Terjemahkan Gambar",os:"Pilih gambar",tb:"Terjemahkan 🔄",rl:"Terjemahan:",op:"Hasil terjemahan...",cp:"📋 Salin",sh:"📤 Bagikan",cl:"Bahasa:",ci:"Tulis pesan...",sb:"Kirim",tm:"🌐 Terjemahkan"},
  es:{d:"ltr",u:"🌐 Idioma:",s:"Conecta con Pioneros de Pi en todo el mundo",tt:"🔄 Traductor",tc:"💬 Chat en Vivo",f:"De:",t:"A:",il:"Escribe mensaje:",ip:"Escribe aquí...",ob:"📷 Traducir Captura",os:"Selecciona imagen",tb:"Traducir 🔄",rl:"Traducción:",op:"Traducción...",cp:"📋 Copiar",sh:"📤 Compartir",cl:"Idioma:",ci:"Escribe...",sb:"Enviar",tm:"🌐 Traducir"},
  fr:{d:"ltr",u:"🌐 Langue :",s:"Communiquez avec les Pionniers Pi",tt:"🔄 Traducteur",tc:"💬 Chat Direct",f:"De :",t:"Vers :",il:"Écrivez message :",ip:"Écrivez ici...",ob:"📷 Traduire Capture",os:"Choisir image",tb:"Traduire 🔄",rl:"Traduction :",op:"Traduction...",cp:"📋 Copier",sh:"📤 Partager",cl:"Langue :",ci:"Message...",sb:"Envoyer",tm:"🌐 Traduire"},
  tr:{d:"ltr",u:"🌐 Dil:",s:"Pi Öncüleri ile iletişim kurun",tt:"🔄 Çevirmen",tc:"💬 Canlı Sohbet",f:"Kaynak:",t:"Hedef:",il:"Mesaj yazın:",ip:"Buraya yazın...",ob:"📷 Görsel Çevir",os:"Resim seçin",tb:"Çevir 🔄",rl:"Çeviri:",op:"Çeviri...",cp:"📋 Kopyala",sh:"📤 Paylaş",cl:"Dil:",ci:"Mesaj...",sb:"Gönder",tm:"🌐 Çevir"},
  ru:{d:"ltr",u:"🌐 Язык:",s:"Общайтесь с Пионерами Pi",tt:"🔄 Переводчик",tc:"💬 Живой Чат",f:"С:",t:"На:",il:"Введите текст:",ip:"Текст...",ob:"📷 Перевести фото",os:"Выбрать фото",tb:"Перевести 🔄",rl:"Перевод:",op:"Перевод...",cp:"📋 Копировать",sh:"📤 Поделиться",cl:"Язык:",ci:"Сообщение...",sb:"Отправить",tm:"🌐 Перевести"}
};
let curUI="ar", pName="Pioneer #"+Math.floor(1000+Math.random()*9000);
const L=[{c:"ar",n:"العربية / اللهجات"},{c:"en",n:"English"},{c:"zh-CN",n:"中文 (简体)"},{c:"zh-TW",n:"繁體中文"},{c:"hi",n:"हिन्दी"},{c:"vi",n:"Tiếng Việt"},{c:"ko",n:"한국어"},{c:"id",n:"Indonesia"},{c:"tl",n:"Tagalog"},{c:"es",n:"Español"},{c:"fr",n:"Français"},{c:"pt",n:"Português"},{c:"ru",n:"Русский"},{c:"tr",n:"Türkçe"},{c:"de",n:"Deutsch"},{c:"ja",n:"日本語"},{c:"ur",n:"اردو"},{c:"bn",n:"বাংলা"},{c:"fa",n:"فارسی"},{c:"ms",n:"Melayu"},{c:"th",n:"ไทย"},{c:"it",n:"Italiano"}];
const s=document.getElementById("srcLang"),t=document.getElementById("tgtLang"),cl=document.getElementById("cLang");
L.forEach(x=>{s.add(new Option(x.n,x.c));t.add(new Option(x.n,x.c));cl.add(new Option(x.n,x.c))});
s.value="ar";t.value="en";cl.value="ar";
function setUI(c){
  const x=UI[c]||UI.en;curUI=c;document.getElementById("ht").dir=x.d;
  document.getElementById("uiLbl").innerText=x.u;document.getElementById("uiSub").innerText=x.s;
  document.getElementById("tTrans").innerText=x.tt;document.getElementById("tChat").innerText=x.tc;
  document.getElementById("lFrom").innerText=x.f;document.getElementById("lTo").innerText=x.t;
  document.getElementById("lInp").innerText=x.il;document.getElementById("inTxt").placeholder=x.ip;
  document.getElementById("lOcr").innerText=x.ob;document.getElementById("ocrSt").innerText=x.os;
  document.getElementById("trBtn").innerText=x.tb;document.getElementById("lRes").innerText=x.rl;
  document.getElementById("outTxt").innerText=x.op;document.getElementById("cpBtn").innerText=x.cp;
  document.getElementById("shBtn").innerText=x.sh;document.getElementById("lCLang").innerText=x.cl;
  document.getElementById("cInp").placeholder=x.ci;document.getElementById("sCBtn").innerText=x.sb;
  const tv=(c==="zh")?"zh-CN":c;Array.from(cl.options).forEach(o=>{if(o.value===tv)cl.value=tv});
}
const nv=(navigator.language||"ar").slice(0,2).toLowerCase();
if(UI[nv]){document.getElementById("uiSel").value=nv;setUI(nv)}
(function(){
  const sc=document.createElement("script");
  sc.src=["https://sdk","minepi.com","pi-sdk.js"].join("/").replace("sdk/","sdk.");
  sc.onload=()=>{try{if(typeof Pi!=="undefined"){Pi.init({version:"2.0",sandbox:false});document.getElementById("piSt").innerText="✅ Pi Network Connected";Pi.authenticate(["username"],()=>{}).then(a=>{if(a&&a.user&&a.user.username){pName="@"+a.user.username;document.getElementById("piSt").innerText="✅ "+pName}}).catch(()=>{})}}catch(e){document.getElementById("piSt").innerText="Guest Mode"}};
  sc.onerror=()=>{document.getElementById("piSt").innerText="Guest Mode (Pi Browser)"};
  document.head.appendChild(sc);
})();
function goTab(tab){
  document.getElementById("secTrans").classList.toggle("hidden",tab!=="trans");
  document.getElementById("secChat").classList.toggle("hidden",tab!=="chat");
  document.getElementById("tTrans").classList.toggle("active",tab==="trans");
  document.getElementById("tChat").classList.toggle("active",tab==="chat");
  if(tab==="chat")loadChat();
}
function norm(txt){
  const m={"شن الجو":"كيف الحال","شن الاخبار":"ما الأخبار","باهي":"جيد","هلبا":"كثيرا","توا":"الآن","نبغى":"أريد","نبي":"أريد","عايز":"أريد","شلونك":"كيف حالك","واش راك":"كيف حالك","مليح":"جيد","برشا":"كثيرا"};
  Object.keys(m).forEach(k=>{txt=txt.replace(new RegExp(k,"g"),m[k])});return txt;
}
function swapL(){const x=s.value;s.value=t.value;t.value=x}
async function apiTr(txt,f,to){
  const q=(f==="ar")?norm(txt):txt;
  const ep=["https://api.mymemory","translated.net","get"].join(".").replace(".get","/get");
  const r=await fetch(ep+"?q="+encodeURIComponent(q)+"&langpair="+f+"|"+to);
  const d=await r.json();return(d&&d.responseData)?d.responseData.translatedText:null;
}
async function doTrans(){
  const raw=document.getElementById("inTxt").value.trim(),f=s.value,to=t.value,out=document.getElementById("outTxt"),b=document.getElementById("trBtn");
  if(!raw)return;if(f===to){out.innerText=raw;return}
  b.disabled=true;out.innerText="...";
  try{const r=await apiTr(raw,f,to);out.innerText=r||"Error"}catch(e){out.innerText="Network Error"}finally{b.disabled=false}
}
async function runOCR(e){
  const file=e.target.files.item(0);if(!file)return;
  const st=document.getElementById("ocrSt");st.innerText="⏳ Loading OCR...";
  try{
    if(typeof Tesseract==="undefined"){
      await new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=["https://cdn","jsdelivr.net","npm","tesseract.js@5","dist","tesseract.min.js"].join("/").replace("cdn/","cdn.");sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)});
    }
    st.innerText="🔍 Reading...";
    const r=await Tesseract.recognize(file,(s.value==="ar")?"ara+eng":"eng");
    const tx=r.data.text.trim();
    if(tx){document.getElementById("inTxt").value=tx;st.innerText="✅ Done!";doTrans()}else st.innerText="⚠️ No text";
  }catch(err){st.innerText="❌ OCR Error"}
}
function dbUrl(q){let b=DB_URL.trim();while(b.endsWith("/"))b=b.slice(0,-1);return b+"/messages.json"+(q||"")}
async function sendMsg(){
  const inp=document.getElementById("cInp"),tx=inp.value.trim();if(!tx)return;
  if(!DB_URL.startsWith("http")){alert("Add Firebase URL first");return}
  inp.value="";await fetch(dbUrl(),{method:"POST",body:JSON.stringify({user:pName,text:tx,lang:cl.value,time:Date.now()})});loadChat();
}
async function loadChat(){
  const box=document.getElementById("cBox"),lbl=(UI[curUI]||UI.en).tm;
  if(!DB_URL.startsWith("http")){box.innerHTML="Add Firebase URL in app.js";return}
  try{
    const r=await fetch(dbUrl("?orderBy=%22$key%22&limitToLast=20")),d=await r.json();
    if(!d){box.innerHTML="No messages yet!";return}
    box.innerHTML="";
    Object.keys(d).forEach(id=>{
      const m=d[id],dv=document.createElement("div"),hd=document.createElement("div"),sp1=document.createElement("span"),sp2=document.createElement("span"),or=document.createElement("div"),tr=document.createElement("div"),bt=document.createElement("button");
const DB_URL = "ضع_رابط_FIREBASE_هنا";
const UI = {
  ar:{d:"rtl",u:"🌐 لغة التطبيق:",s:"تواصل وترجم بلغتك ولهجتك مع رواد Pi حول العالم",tt:"🔄 المترجم والصور",tc:"💬 دردشة الرواد الحية",f:"من لغة / لهجة:",t:"إلى لغة:",il:"اكتب رسالتك أو اللهجة:",ip:"اكتب هنا...",ob:"📷 ترجمة لقطة شاشة",os:"اختر صورة لاستخراج النص",tb:"ترجم الآن 🔄",rl:"الترجمة:",op:"ستظهر الترجمة هنا...",cp:"📋 نسخ للرد",sh:"📤 مشاركة",cl:"لغتك لقراءة الرسائل:",ci:"اكتب رسالتك للرواد...",sb:"إرسال",tm:"🌐 ترجم إلى لغتي"},
  en:{d:"ltr",u:"🌐 App Language:",s:"Translate in your language with Pi Pioneers worldwide",tt:"🔄 Translator & OCR",tc:"💬 Live Pioneers Chat",f:"From:",t:"To:",il:"Write message or dialect:",ip:"Type here...",ob:"📷 Translate Screenshot",os:"Select image to extract text",tb:"Translate Now 🔄",rl:"Translation:",op:"Translation appears here...",cp:"📋 Copy",sh:"📤 Share",cl:"Chat reading language:",ci:"Write message...",sb:"Send",tm:"🌐 Translate"},
  zh:{d:"ltr",u:"🌐 应用语言:",s:"与全球 Pi 先锋使用您的语言交流翻译",tt:"🔄 翻译与截图",tc:"💬 先锋实时聊天",f:"源语言:",t:"目标语言:",il:"输入消息:",ip:"在此输入...",ob:"📷 翻译截图",os:"选择图片",tb:"立即翻译 🔄",rl:"翻译结果:",op:"翻译显示在这里...",cp:"📋 复制",sh:"📤 分享",cl:"阅读语言:",ci:"发送消息...",sb:"发送",tm:"🌐 翻译"},
  hi:{d:"ltr",u:"🌐 ऐप भाषा:",s:"Pi पायनियर्स के साथ अपनी भाषा में जुड़ें",tt:"🔄 अनुवाद और फोटो",tc:"💬 लाइव चैट",f:"से:",t:"में:",il:"संदेश लिखें:",ip:"यहाँ लिखें...",ob:"📷 स्क्रीनशॉट अनुवाद",os:"फोटो चुनें",tb:"अनुवाद करें 🔄",rl:"अनुवाद:",op:"अनुवाद यहाँ दिखेगा...",cp:"📋 कॉपी",sh:"📤 साझा करें",cl:"चैट भाषा:",ci:"संदेश लिखें...",sb:"भेजें",tm:"🌐 अनुवाद करें"},
  vi:{d:"ltr",u:"🌐 Ngôn ngữ:",s:"Kết nối với Pioneers toàn cầu",tt:"🔄 Dịch & Ảnh",tc:"💬 Trò chuyện",f:"Từ:",t:"Sang:",il:"Nhập tin nhắn:",ip:"Nhập tại đây...",ob:"📷 Dịch ảnh",os:"Chọn ảnh",tb:"Dịch ngay 🔄",rl:"Bản dịch:",op:"Bản dịch...",cp:"📋 Sao chép",sh:"📤 Chia sẻ",cl:"Ngôn ngữ đọc:",ci:"Viết tin...",sb:"Gửi",tm:"🌐 Dịch"},
  ko:{d:"ltr",u:"🌐 앱 언어:",s:"전 세계 Pi 파이오니어들과 소통하세요",tt:"🔄 번역 및 사진",tc:"💬 실시간 채팅",f:"원본:",t:"번역:",il:"메시지 입력:",ip:"여기에 입력...",ob:"📷 스크린샷 번역",os:"이미지 선택",tb:"지금 번역 🔄",rl:"번역 결과:",op:"번역 결과...",cp:"📋 복사",sh:"📤 공유",cl:"선호 언어:",ci:"메시지 작성...",sb:"전송",tm:"🌐 번역"},
  id:{d:"ltr",u:"🌐 Bahasa:",s:"Terhubung dengan Pioneer Pi dunia",tt:"🔄 Penerjemah",tc:"💬 Obrolan",f:"Dari:",t:"Ke:",il:"Tulis pesan:",ip:"Ketik di sini...",ob:"📷 Terjemahkan Gambar",os:"Pilih gambar",tb:"Terjemahkan 🔄",rl:"Terjemahan:",op:"Hasil terjemahan...",cp:"📋 Salin",sh:"📤 Bagikan",cl:"Bahasa:",ci:"Tulis pesan...",sb:"Kirim",tm:"🌐 Terjemahkan"},
  es:{d:"ltr",u:"🌐 Idioma:",s:"Conecta con Pioneros de Pi en todo el mundo",tt:"🔄 Traductor",tc:"💬 Chat en Vivo",f:"De:",t:"A:",il:"Escribe mensaje:",ip:"Escribe aquí...",ob:"📷 Traducir Captura",os:"Selecciona imagen",tb:"Traducir 🔄",rl:"Traducción:",op:"Traducción...",cp:"📋 Copiar",sh:"📤 Compartir",cl:"Idioma:",ci:"Escribe...",sb:"Enviar",tm:"🌐 Traducir"},
  fr:{d:"ltr",u:"🌐 Langue :",s:"Communiquez avec les Pionniers Pi",tt:"🔄 Traducteur",tc:"💬 Chat Direct",f:"De :",t:"Vers :",il:"Écrivez message :",ip:"Écrivez ici...",ob:"📷 Traduire Capture",os:"Choisir image",tb:"Traduire 🔄",rl:"Traduction :",op:"Traduction...",cp:"📋 Copier",sh:"📤 Partager",cl:"Langue :",ci:"Message...",sb:"Envoyer",tm:"🌐 Traduire"},
  tr:{d:"ltr",u:"🌐 Dil:",s:"Pi Öncüleri ile iletişim kurun",tt:"🔄 Çevirmen",tc:"💬 Canlı Sohbet",f:"Kaynak:",t:"Hedef:",il:"Mesaj yazın:",ip:"Buraya yazın...",ob:"📷 Görsel Çevir",os:"Resim seçin",tb:"Çevir 🔄",rl:"Çeviri:",op:"Çeviri...",cp:"📋 Kopyala",sh:"📤 Paylaş",cl:"Dil:",ci:"Mesaj...",sb:"Gönder",tm:"🌐 Çevir"},
  ru:{d:"ltr",u:"🌐 Язык:",s:"Общайтесь с Пионерами Pi",tt:"🔄 Переводчик",tc:"💬 Живой Чат",f:"С:",t:"На:",il:"Введите текст:",ip:"Текст...",ob:"📷 Перевести фото",os:"Выбрать фото",tb:"Перевести 🔄",rl:"Перевод:",op:"Перевод...",cp:"📋 Копировать",sh:"📤 Поделиться",cl:"Язык:",ci:"Сообщение...",sb:"Отправить",tm:"🌐 Перевести"}
};
let curUI="ar", pName="Pioneer #"+Math.floor(1000+Math.random()*9000);
const L=[{c:"ar",n:"العربية / اللهجات"},{c:"en",n:"English"},{c:"zh-CN",n:"中文 (简体)"},{c:"zh-TW",n:"繁體中文"},{c:"hi",n:"हिन्दी"},{c:"vi",n:"Tiếng Việt"},{c:"ko",n:"한국어"},{c:"id",n:"Indonesia"},{c:"tl",n:"Tagalog"},{c:"es",n:"Español"},{c:"fr",n:"Français"},{c:"pt",n:"Português"},{c:"ru",n:"Русский"},{c:"tr",n:"Türkçe"},{c:"de",n:"Deutsch"},{c:"ja",n:"日本語"},{c:"ur",n:"اردو"},{c:"bn",n:"বাংলা"},{c:"fa",n:"فارسی"},{c:"ms",n:"Melayu"},{c:"th",n:"ไทย"},{c:"it",n:"Italiano"}];
const s=document.getElementById("srcLang"),t=document.getElementById("tgtLang"),cl=document.getElementById("cLang");
L.forEach(x=>{s.add(new Option(x.n,x.c));t.add(new Option(x.n,x.c));cl.add(new Option(x.n,x.c))});
s.value="ar";t.value="en";cl.value="ar";
function setUI(c){
  const x=UI[c]||UI.en;curUI=c;document.getElementById("ht").dir=x.d;
  document.getElementById("uiLbl").innerText=x.u;document.getElementById("uiSub").innerText=x.s;
  document.getElementById("tTrans").innerText=x.tt;document.getElementById("tChat").innerText=x.tc;
  document.getElementById("lFrom").innerText=x.f;document.getElementById("lTo").innerText=x.t;
  document.getElementById("lInp").innerText=x.il;document.getElementById("inTxt").placeholder=x.ip;
  document.getElementById("lOcr").innerText=x.ob;document.getElementById("ocrSt").innerText=x.os;
  document.getElementById("trBtn").innerText=x.tb;document.getElementById("lRes").innerText=x.rl;
  document.getElementById("outTxt").innerText=x.op;document.getElementById("cpBtn").innerText=x.cp;
  document.getElementById("shBtn").innerText=x.sh;document.getElementById("lCLang").innerText=x.cl;
  document.getElementById("cInp").placeholder=x.ci;document.getElementById("sCBtn").innerText=x.sb;
  const tv=(c==="zh")?"zh-CN":c;Array.from(cl.options).forEach(o=>{if(o.value===tv)cl.value=tv});
}
const nv=(navigator.language||"ar").slice(0,2).toLowerCase();
if(UI[nv]){document.getElementById("uiSel").value=nv;setUI(nv)}
(function(){
  const sc=document.createElement("script");
  sc.src=["https://sdk","minepi.com","pi-sdk.js"].join("/").replace("sdk/","sdk.");
  sc.onload=()=>{try{if(typeof Pi!=="undefined"){Pi.init({version:"2.0",sandbox:false});document.getElementById("piSt").innerText="✅ Pi Network Connected";Pi.authenticate(["username"],()=>{}).then(a=>{if(a&&a.user&&a.user.username){pName="@"+a.user.username;document.getElementById("piSt").innerText="✅ "+pName}}).catch(()=>{})}}catch(e){document.getElementById("piSt").innerText="Guest Mode"}};
  sc.onerror=()=>{document.getElementById("piSt").innerText="Guest Mode (Pi Browser)"};
  document.head.appendChild(sc);
})();
function goTab(tab){
  document.getElementById("secTrans").classList.toggle("hidden",tab!=="trans");
  document.getElementById("secChat").classList.toggle("hidden",tab!=="chat");
  document.getElementById("tTrans").classList.toggle("active",tab==="trans");
  document.getElementById("tChat").classList.toggle("active",tab==="chat");
  if(tab==="chat")loadChat();
}
function norm(txt){
  const m={"شن الجو":"كيف الحال","شن الاخبار":"ما الأخبار","باهي":"جيد","هلبا":"كثيرا","توا":"الآن","نبغى":"أريد","نبي":"أريد","عايز":"أريد","شلونك":"كيف حالك","واش راك":"كيف حالك","مليح":"جيد","برشا":"كثيرا"};
  Object.keys(m).forEach(k=>{txt=txt.replace(new RegExp(k,"g"),m[k])});return txt;
}
function swapL(){const x=s.value;s.value=t.value;t.value=x}
async function apiTr(txt,f,to){
  const q=(f==="ar")?norm(txt):txt;
  const ep=["https://api.mymemory","translated.net","get"].join(".").replace(".get","/get");
  const r=await fetch(ep+"?q="+encodeURIComponent(q)+"&langpair="+f+"|"+to);
  const d=await r.json();return(d&&d.responseData)?d.responseData.translatedText:null;
}
async function doTrans(){
  const raw=document.getElementById("inTxt").value.trim(),f=s.value,to=t.value,out=document.getElementById("outTxt"),b=document.getElementById("trBtn");
  if(!raw)return;if(f===to){out.innerText=raw;return}
  b.disabled=true;out.innerText="...";
  try{const r=await apiTr(raw,f,to);out.innerText=r||"Error"}catch(e){out.innerText="Network Error"}finally{b.disabled=false}
}
async function runOCR(e){
  const file=e.target.files.item(0);if(!file)return;
  const st=document.getElementById("ocrSt");st.innerText="⏳ Loading OCR...";
  try{
    if(typeof Tesseract==="undefined"){
      await new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=["https://cdn","jsdelivr.net","npm","tesseract.js@5","dist","tesseract.min.js"].join("/").replace("cdn/","cdn.");sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)});
    }
    st.innerText="🔍 Reading...";
    const r=await Tesseract.recognize(file,(s.value==="ar")?"ara+eng":"eng");
    const tx=r.data.text.trim();
    if(tx){document.getElementById("inTxt").value=tx;st.innerText="✅ Done!";doTrans()}else st.innerText="⚠️ No text";
  }catch(err){st.innerText="❌ OCR Error"}
}
function dbUrl(q){let b=DB_URL.trim();while(b.endsWith("/"))b=b.slice(0,-1);return b+"/messages.json"+(q||"")}
async function sendMsg(){
  const inp=document.getElementById("cInp"),tx=inp.value.trim();if(!tx)return;
  if(!DB_URL.startsWith("http")){alert("Add Firebase URL first");return}
  inp.value="";await fetch(dbUrl(),{method:"POST",body:JSON.stringify({user:pName,text:tx,lang:cl.value,time:Date.now()})});loadChat();
}
async function loadChat(){
  const box=document.getElementById("cBox"),lbl=(UI[curUI]||UI.en).tm;
  if(!DB_URL.startsWith("http")){box.innerHTML="Add Firebase URL in app.js";return}
  try{
    const r=await fetch(dbUrl("?orderBy=%22$key%22&limitToLast=20")),d=await r.json();
    if(!d){box.innerHTML="No messages yet!";return}
    box.innerHTML="";
    Object.keys(d).forEach(id=>{
      const m=d[id],dv=document.createElement("div"),hd=document.createElement("div"),sp1=document.createElement("span"),sp2=document.createElement("span"),or=document.createElement("div"),tr=document.createElement("div"),bt=document.createElement("button");
