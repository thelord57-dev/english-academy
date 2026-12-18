import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { learningPlans } from "./curriculum.js?v=foundation-v2-day1-3";

// Isolate all new learning records from the archived curriculum.
const PLAN_VERSION = "foundation-v2";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  collection,
  getDocs,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyAxakEPLGZ5o2wKFah41ApmATwg-KjZ22o",
  authDomain: "english-academy-ed4c4.firebaseapp.com",
  projectId: "english-academy-ed4c4",
  storageBucket: "english-academy-ed4c4.firebasestorage.app",
  messagingSenderId: "228042128296",
  appId: "1:228042128296:web:a49141ca380bb54e6bbb9d"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const loadingScreen = document.getElementById("student-auth-loading");
const loginCard = document.getElementById("student-login-card");
const homeCard = document.getElementById("student-home-card");
const form = document.getElementById("student-login-form");
const button = document.getElementById("student-login-button");
const message = document.getElementById("student-login-message");


let currentLoadedUid = null;
let loadingUid = null;


function showMessage(text, error = false) {
  message.hidden = false;
  message.textContent = text;
  message.classList.toggle("error", error);
}


function setLoading(isLoading) {
  button.disabled = isLoading;
  button.textContent = isLoading
    ? "جارٍ التحقق..."
    : "دخول إلى الأكاديمية";
}


async function renderLearningPlan(studentId, uid, parentUid) {
  const host = document.getElementById("student-learning-plan");
  const plan = learningPlans[studentId];
  if (!host || !plan) {
    if (host) host.hidden = true;
    return;
  }

  const lessons = plan.weeks.flatMap((week, weekIndex) =>
    week.days.map((lesson, dayIndex) => ({ ...lesson, weekIndex, dayIndex }))
  );
  const planVersionRef = doc(db, "parents", parentUid, "students", studentId, "learningPlanVersions", PLAN_VERSION);
  const progressCollection = collection(planVersionRef, "progress");
  const assessmentCollection = collection(planVersionRef, "assessments");
  const activityCollection = collection(planVersionRef, "activity");
  let completed = 0;
  try {
    const savedProgress = await getDocs(progressCollection);
    completed = savedProgress.docs.filter(item =>
      item.data().status === "completed"
    ).length;

    try {
      const savedAssessments = await getDocs(collection(
        planVersionRef, "assessments"
    ));
      savedAssessments.docs.forEach(item => { assessmentSummaries[item.id] = item.data(); });
    } catch (assessmentReadError) {
      console.warn("Mastery summaries are not readable yet; publish the updated Firestore rules:", assessmentReadError);
    }


  } catch (error) {
    console.error("Learning progress could not be loaded:", error);
    showMessage("تعذر تحميل تقدمك المحفوظ. تحقق من صلاحيات قاعدة البيانات.", true);
    return;
  }

  let currentIndex = Math.min(completed, lessons.length - 1);
  const title = document.getElementById("learning-plan-title");
  const target = document.getElementById("learning-plan-target");
  const weekLabel = document.getElementById("learning-week-label");
  const dayLabel = document.getElementById("learning-day-label");
  const lessonTitle = document.getElementById("learning-lesson-title");
  const lessonGoal = document.getElementById("learning-lesson-goal");
  const progress = document.getElementById("learning-progress");
  const progressText = document.getElementById("learning-progress-text");
  const previous = document.getElementById("learning-previous");
  const next = document.getElementById("learning-next");
  const completeButton = document.getElementById("learning-complete");
  const weekSelect = document.getElementById("learning-week-select");
  const daySelect = document.getElementById("learning-day-select");
  const rewardPoints = document.getElementById("learning-reward-points");
  const rewardBadges = document.getElementById("learning-reward-badges");
  const rewardNext = document.getElementById("learning-reward-next");
  const stationHost = document.getElementById("learning-station-host");
  const stationStatus = document.getElementById("learning-station-status");
  let stationIndex = 0;
  let stationMenuOpen = true;
  let vocabIndex = 0;
  let readingIndex = 0;
  let listeningReady = false;
  let grammarDrillIndex = 0;
  let grammarAnswered = false;
  let assessmentPassed = false;
  let assessmentSummaries = {};


  title.textContent = "مسارك اليومي — " + plan.level;
  target.textContent = plan.target;
  weekSelect.innerHTML = plan.weeks.map((week, i) =>
    '<option value="' + i + '">الأسبوع ' + (i + 1) + ': ' + week.title.split(": ").slice(1).join(": ") + '</option>'
  ).join("");

  function updateDayOptions() {
    const w = Number(weekSelect.value);
    daySelect.innerHTML = plan.weeks[w].days.map((lesson, i) =>
      '<option value="' + i + '">اليوم ' + (w * 7 + i + 1) + ' — ' + lesson.title + '</option>'
    ).join("");
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    }[char]));
  }

  function parseWords(lesson) {
    return String(lesson.words || "").split("·").map(part => {
      const match = part.trim().match(/^(.+?)\s*\((.+?)\)$/);
      return match ? { word: match[1].trim(), meaning: match[2].trim() } : null;
    }).filter(Boolean);
  }

  // Use a deterministic, lightweight illustration asset instead of random image search.
  // Twemoji provides consistent, legible visual cues; the emoji remains as a fallback.
  function emojiImageUrl(emoji) {
    const code = Array.from(emoji)
      .map(char => char.codePointAt(0).toString(16))
      .filter(point => point !== "fe0f")
      .join("-");
    return "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/" + code + ".svg";
  }

  function buildStations(lesson) {
    return [
      {name:"Vocabulary",label:"المفردات",icon:"📚",time:"7 دقائق",kind:"vocabulary"},
      {name:"Grammar",label:"القواعد",icon:"🧩",time:"10 دقائق",kind:"grammar"},
      {name:"Reading",label:"القراءة والفهم",icon:"📖",time:"7 دقائق",kind:"reading"},
      {name:"Listening",label:"الاستماع والفهم",icon:"🎧",time:"7 دقائق",kind:"listening"},
      {name:"Speaking",label:"النطق والتحدث",icon:"🗣️",time:"5 دقائق",kind:"speaking"},
      {name:"Writing",label:"الكتابة والتطبيق",icon:"✍️",time:"5 دقائق",kind:"writing"},
      {name:"Review Quiz",label:"اختبار المراجعة",icon:"🏆",time:"4 دقائق",kind:"quiz"}
    ];
  }

  async function recordLearningActivity(lesson, stationKind) {
    const lessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
    const activityRef = doc(activityCollection, lessonId);
    try {
      const existing = await getDoc(activityRef);
      const payload = {
        studentId, lessonId, lessonTitle: lesson.title, planLevel: plan.level,
        lastActiveAt: serverTimestamp(),
        stationVisits: (await import("https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js")).arrayUnion(stationKind)
      };
      if (!existing.exists()) payload.firstAccessAt = serverTimestamp();
      await setDoc(activityRef, payload, {merge:true});
    } catch (error) {
      console.warn("Daily activity could not be recorded:", error);
    }
  }

  function buildDailyQuestions(lesson, words) {
    const vocab = words.length ? words : [{word:"practice",meaning:"تدريب"}];
    const makeChoice = (correct, distractors) => [correct, ...distractors.filter(item=>item && item!==correct)].slice(0,3);
    const readingSentences = String(lesson.reading || "").match(/[^.!?]+[.!?]?/g) || [];
    const listeningSentences = String(lesson.listening || "").match(/[^.!?]+[.!?]?/g) || [];
    const readingFact = (readingSentences[0] || lesson.reading || "The text introduces the lesson.").trim();
    const listeningFact = (listeningSentences[0] || lesson.listening || "The speaker talks about the lesson.").trim();
    const grammarRule = String(lesson.grammar || "Use the lesson examples to build a correct sentence.");
    const otherRule1 = "Use the same verb form with every subject and every time expression.";
    const otherRule2 = "Word order does not matter in an English sentence.";
    const questions = [];
    for (let i=0;i<Math.min(2,vocab.length);i++) {
      const item=vocab[i];
      const alternatives=vocab.filter((w,index)=>index!==i).map(w=>w.meaning);
      questions.push({
        prompt:"ما معنى كلمة "+item.word+"؟",
        options:makeChoice(item.meaning,alternatives.length?alternatives:["غير معروف","جملة"]),
        answer:item.meaning
      });
    }
    questions.push({
      prompt:"أي وصف يعبّر عن قاعدة هذا الدرس؟",
      options:makeChoice(grammarRule,[otherRule1,otherRule2]),
      answer:grammarRule
    });
    questions.push({
      prompt:"أي عبارة تذكّرك بتطبيق القاعدة في هذا الدرس؟",
      options:makeChoice(grammarRule,[otherRule2,otherRule1]),
      answer:grammarRule
    });
    questions.push({
      prompt:"أي جملة وردت في نص القراءة؟",
      options:makeChoice(readingFact,[listeningFact,"The students are playing in the garden."]),
      answer:readingFact
    });
    questions.push({
      prompt:"ما الجملة التي وردت في نص القراءة؟",
      options:makeChoice(readingSentences[readingSentences.length-1] || readingFact,[listeningFact,"Learning English is always impossible."]),
      answer:(readingSentences[readingSentences.length-1] || readingFact).trim()
    });
    questions.push({
      prompt:"أي جملة سمعتها في مقطع الاستماع؟",
      options:makeChoice(listeningFact,[readingFact,"The speaker never practises English."]),
      answer:listeningFact
    });
    questions.push({
      prompt:"اختر العبارة التي وردت في الاستماع.",
      options:makeChoice(listeningSentences[listeningSentences.length-1] || listeningFact,[readingFact,"Tomorrow, everyone will stop learning."]),
      answer:(listeningSentences[listeningSentences.length-1] || listeningFact).trim()
    });
    return questions.slice(0,8);
  }

  function renderStation(lesson) {
    if (!stationHost) return;
    const stations = buildStations(lesson);
    if (stationMenuOpen) {
      stationHost.classList.add("station-fullscreen");
      stationHost.innerHTML = `
        <div class="station-fullscreen-top"><span>EA ENGLISH ACADEMY · TODAY'S JOURNEY</span><button type="button" id="station-exit" class="learning-secondary">إغلاق ✕</button></div>
        <div class="station-menu-intro"><span class="grammar-kicker">YOUR DAILY LEARNING JOURNEY</span><h3>اختر محطتك التعليمية</h3><p>تنقّل بحرية بين المحطات، ويمكنك العودة إلى أي محطة في أي وقت.</p></div>
        <div class="station-menu-grid">${stations.map((item,i)=>`
          <button type="button" class="station-menu-card" data-station-index="${i}">
            <span class="station-menu-icon">${item.icon}</span><strong dir="ltr">${item.name}</strong><span>${item.label}</span><small>${item.time}</small>
          </button>`).join("")}</div>
        <p class="station-menu-footnote">إكمال المحطة لا يعني إتقانها؛ يظهر الإتقان بعد التدريب والتقييم المعتمد.</p>`;
      stationHost.querySelectorAll("[data-station-index]").forEach(button=>button.addEventListener("click",()=>{
        stationIndex=Number(button.dataset.stationIndex);
        stationMenuOpen=false;
        renderStation(lesson);
      }));
      document.getElementById("station-exit")?.addEventListener("click",()=>stationHost.classList.remove("station-fullscreen"));
      return;
    }
    const station = stations[stationIndex];
    recordLearningActivity(lesson, station.kind);
    const words = parseWords(lesson);
    if (!words.length) {
      for (const earlierLesson of lessons.slice(0, currentIndex)) words.push(...parseWords(earlierLesson));
    }
    let body = "";
    let vocabItem = null;
    let vocabExample = null;
    let activeQuestions = [];
    if (station.kind === "vocabulary") {
      const item = words[vocabIndex] || words[0] || {word:lesson.words,meaning:""};
      const examples = {
        "name":["My name is Adam.","اسمي آدم."],
        "age":["I am twelve years old.","عمري اثنتا عشرة سنة."],
        "student":["I am a student.","أنا طالب."],
        "from":["I am from Saudi Arabia.","أنا من المملكة العربية السعودية."],
        "book":["This is my English book.","هذا كتابي للغة الإنجليزية."],
        "pencil":["I write with a pencil.","أكتب بقلم رصاص."],
        "bag":["My school bag is blue.","حقيبتي المدرسية زرقاء."],
        "ruler":["I use a ruler to draw a line.","أستخدم المسطرة لرسم خط."],
        "experience":["I have experience in learning English.","لدي خبرة في تعلم الإنجليزية."],
        "recently":["I have recently finished my homework.","أنهيت واجبي مؤخرًا."],
        "since":["I have studied English since 2022.","أدرس الإنجليزية منذ عام 2022."],
        "yet":["I have not finished my project yet.","لم أنهِ مشروعي حتى الآن."]
      };
      const example = examples[item.word.toLowerCase()] || [`I can use the word ${item.word} in a sentence.`, `أستطيع استخدام كلمة ${item.word} في جملة.`];
      const emojiByWord = {
        father:"👨", dad:"👨", mother:"👩", mom:"👩", parent:"🧑‍🧑‍🧒", family:"👨‍👩‍👧‍👦",
        brother:"👦", sister:"👧", baby:"👶", man:"👨", woman:"👩", child:"🧒",
        car:"🚗", drive:"🚙", bus:"🚌", train:"🚆", plane:"✈️", bicycle:"🚲",
        book:"📚", pencil:"✏️", pen:"🖊️", bag:"🎒", ruler:"📏", school:"🏫",
        teacher:"👩‍🏫", student:"🧑‍🎓", classroom:"🏫", desk:"🪑", chair:"🪑",
        house:"🏠", home:"🏡", room:"🚪", door:"🚪", window:"🪟", water:"💧",
        food:"🍎", apple:"🍎", banana:"🍌", orange:"🍊", milk:"🥛", bread:"🍞",
        cat:"🐈", dog:"🐕", bird:"🐦", fish:"🐟", tree:"🌳", flower:"🌸",
        sun:"☀️", moon:"🌙", star:"⭐", football:"⚽", ball:"🏀", phone:"📱",
        computer:"💻", clock:"🕒", watch:"⌚", happy:"😊", sad:"😢", big:"🐘",
        small:"🐜", run:"🏃", read:"📖", write:"✍️", eat:"🍽️", sleep:"😴"
      };
      const vocabEmoji = emojiByWord[item.word.toLowerCase()] || "🔤";
      vocabItem = item;
      vocabExample = example;
      const choices = [item.meaning, ...words.filter((w,i)=>i!==vocabIndex).slice(0,2).map(w=>w.meaning)];
      const shuffledChoices = choices.sort((a,b)=>a.localeCompare(b));
      body = `<div class="vocab-learning-card">
        <div class="vocab-count">المفردة ${vocabIndex+1} من ${Math.max(words.length,1)}</div>
        <div class="vocab-picture vocab-picture-illustration"><img src="${emojiImageUrl(vocabEmoji)}" alt="رسم توضيحي: ${escapeHtml(item.word)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="vocab-picture-fallback" role="img" aria-label="رمز توضيحي للكلمة" style="display:none">${vocabEmoji}</span></div>
        <h2 class="vocab-word" dir="ltr">${escapeHtml(item.word)}</h2>
        <p class="vocab-meaning">${escapeHtml(item.meaning)}</p>
        <div class="vocab-audio-actions">
          <button type="button" class="learning-listen" id="vocab-say-word">🔊 استمع إلى الكلمة</button>
          <button type="button" class="learning-secondary" id="vocab-say-slow">🐢 نطق بطيء</button>
        </div>
        <div class="vocab-example"><span>استمع وافهم الجملة</span><p dir="ltr">${escapeHtml(example[0])}</p><small>${escapeHtml(example[1])}</small><div class="vocab-audio-actions"><button type="button" class="learning-listen" id="vocab-say-sentence-en">🔊 استمع إلى الجملة بالإنجليزية</button><button type="button" class="learning-secondary" id="vocab-say-sentence-ar">🔊 استمع إلى الجملة بالعربية</button></div></div>
        <div class="vocab-recall"><strong>تأكد أنك تذكرت المعنى</strong><p>ما معنى هذه الكلمة؟</p><div class="vocab-choice-list">${shuffledChoices.map((choice,i)=>`<button type="button" class="vocab-choice" data-choice="${escapeHtml(choice)}">${escapeHtml(choice)}</button>`).join("")}</div><p id="vocab-feedback" aria-live="polite"></p></div>
        <button type="button" id="station-word-next" class="learning-complete" disabled>${vocabIndex >= words.length-1 ? "أنهيت المفردات ✓" : "الكلمة التالية ←"}</button>
      </div>`;
    } else if (station.kind === "grammar") {
      const grammarExamples = plan.level === "A1"
        ? { "Introducing yourself": ["I am a student. — أنا طالب.", "She is happy. — هي سعيدة.", "My name ___ Amer.", ["am","is","are"], "am"],
            "Classroom objects and a/an": ["This is a book. — هذا كتاب.", "It is an apple. — إنها تفاحة.", "It is ___ apple.", ["a","an"], "an"],
            "Family and possessive adjectives": ["This is my father. — هذا أبي.", "His name is Ali. — اسمه علي.", "Ali has a sister. ___ sister is ten.", ["His","Her"], "His"],
            "Daily routines and present simple": ["I go to school. — أذهب إلى المدرسة.", "She goes to school. — هي تذهب إلى المدرسة.", "She ___ to school every day.", ["go","goes"], "goes"],
            "Numbers, time and days": ["It is seven o'clock. — الساعة السابعة تمامًا.", "I study at five. — أدرس الساعة الخامسة.", "I go to bed ___ nine o'clock.", ["at","in"], "at"],
            "Likes and dislikes": ["I like football. — أحب كرة القدم.", "I like reading. — أحب القراءة.", "I like ___ stories.", ["read","reading"], "reading"],
            "My home: there is / there are": ["There is a kitchen in my house. — يوجد مطبخ في منزلي.", "There are two bedrooms. — توجد غرفتا نوم.", "___ three chairs in the room.", ["There is","There are"], "There are"],
            "Adjectives and colours": ["The bag is blue. — الحقيبة زرقاء.", "The tall boy is my brother. — الولد الطويل أخي.", "The flowers are ___.", ["beautiful","beauty"], "beautiful"],
            "Places and prepositions": ["The book is on the desk. — الكتاب على المكتب.", "The school is next to the park. — المدرسة بجوار الحديقة.", "The cat is ___ the table.", ["under","between"], "under"],
            "Can and can't": ["I can swim. — أستطيع السباحة.", "She can't drive. — لا تستطيع القيادة.", "___ you help me, please?", ["Can","Are"], "Can"],
            "Food and some/any": ["There is some milk. — يوجد بعض الحليب.", "Are there any apples? — هل توجد أي تفاحات؟", "We don't have ___ bread.", ["some","any"], "any"],
            "Present continuous": ["I am reading now. — أقرأ الآن.", "They are playing outside. — يلعبون في الخارج.", "He ___ watching TV now.", ["is","are"], "is"] }
        : { "Present perfect vs. past simple": ["I have visited London. — سبق أن زرت لندن.", "I visited London in 2024. — زرت لندن عام 2024.", "I ___ this book last week.", ["read","have read"], "read"],
            "Past continuous and interruptions": ["I was reading when he called. — كنت أقرأ عندما اتصل.", "She was cooking when it rained. — كانت تطبخ عندما أمطرت.", "While we ___ dinner, the phone rang.", ["had","were having"], "were having"],
            "Future forms and plans": ["I am going to study. — أنوي الدراسة.", "I am meeting my team tomorrow. — سألتقي فريقي غدًا.", "Look at those clouds! It ___ rain.", ["will","is going to"], "is going to"],
            "Modals: obligation and advice": ["You must wear a seat belt. — يجب أن ترتدي حزام الأمان.", "You should get some rest. — ينبغي أن ترتاح.", "It is optional. You ___ wear a uniform.", ["mustn't","don't have to"], "don't have to"],
            "Articles and countability": ["I need some information. — أحتاج إلى بعض المعلومات.", "She gave me a piece of advice. — أعطتني نصيحة.", "Choose: ___ useful information.", ["a","some"], "some"],
            "Linking ideas clearly": ["It was raining. However, we continued. — كانت تمطر، ومع ذلك واصلنا.", "Although it was late, he studied. — رغم تأخر الوقت، درس.", "___ she was tired, she finished the task.", ["Although","Therefore"], "Although"] };
      const exampleSet = grammarExamples[lesson.title] || null;
      const practice = exampleSet || [lesson.grammar, "اقرأ القاعدة وحاول تطبيقها في مثال من عندك.", lesson.check || "اكتب مثالًا صحيحًا باستخدام القاعدة.", [], ""];
      const grammarOptions = practice[3];
      body = `<div class="grammar-learning-card">
        <div class="grammar-discovery"><span class="grammar-kicker">1 · اكتشف</span><h3>لاحظ المثالين</h3>
          <div class="grammar-example"><p dir="ltr">${escapeHtml(practice[0])}</p></div>
          <div class="grammar-example"><p dir="ltr">${escapeHtml(practice[1])}</p></div>
          <p class="grammar-question-hint">ما الجزء الذي تغيّر؟ حاول ملاحظة النمط قبل قراءة الشرح.</p>
        </div>
        <div class="grammar-rule"><span class="grammar-kicker">2 · افهم القاعدة</span><p>${escapeHtml(lesson.grammar)}</p></div>
        <div class="grammar-practice"><span class="grammar-kicker">3 · طبّق بنفسك</span><h3 dir="ltr">${escapeHtml(practice[2])}</h3>
          ${grammarOptions.length ? `<div class="grammar-options">${grammarOptions.map(option=>`<button type="button" class="grammar-option" data-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}</div>` : `<div class="grammar-question-hint" role="status">هذا التطبيق لم يُجهّز له سؤال بإجابة معتمدة بعد. لن نحتسبه إجابة صحيحة أو نسمح بتجاوزه حتى يكتمل إعداد السؤال ومفتاح التصحيح.</div>`}
          <p id="grammar-feedback" aria-live="polite"></p>
        </div>
        <div class="grammar-audio"><button type="button" id="grammar-say-example" class="learning-listen">🔊 استمع إلى المثال</button></div>
      </div>`;
      var grammarCorrectAnswer = practice[4];
      var grammarExampleToRead = practice[0];
    } else if (station.kind === "reading") {
      const sentences = String(lesson.reading || "").match(/[^.!?]+[.!?]?/g) || [lesson.reading || ""];
      const sentence = sentences[readingIndex] || sentences[0] || "";
      body = `<div class="station-content"><span>الجملة ${readingIndex+1} من ${sentences.length}</span><p class="learning-english station-reading" dir="ltr">${escapeHtml(sentence)}</p><button type="button" id="station-reading-next" class="learning-secondary">${readingIndex >= sentences.length-1 ? "أنهيت القراءة" : "الجملة التالية"}</button></div>`;
    } else if (station.kind === "listening") {
      body = `<div class="station-content listening-station"><div class="listening-instructions"><strong>🎧 تحدّي الاستماع</strong><p>استمع أولًا دون النظر إلى النص. حاول التقاط الفكرة العامة وكلمتين تعرفهما، ثم أعد الاستماع للتحقق.</p></div><div class="vocab-audio-actions"><button type="button" id="station-listen" class="learning-listen">🔊 استمع بالسرعة الطبيعية</button><button type="button" id="station-listen-slow" class="learning-secondary">🐢 استمع ببطء</button></div><details class="listening-transcript"><summary>أظهر النص بعد الاستماع</summary><p class="learning-english" dir="ltr">${escapeHtml(lesson.listening)}</p></details></div>`;
    } else if (station.kind === "speaking") {
      body = `<div class="station-content production-station"><p>${escapeHtml(lesson.speak)}</p><div class="production-prompt">🎙️ تحدث بصوت مسموع لمدة 30–60 ثانية. بعد التحدث، دوّن الكلمات أو الجمل التي استخدمتها لتراجعها لاحقًا.</div><label for="station-speaking-notes">ملاحظاتي بعد التحدث</label><textarea id="station-speaking-notes" rows="3" maxlength="5000" placeholder="اكتب ملخصًا قصيرًا لما قلته..."></textarea><button type="button" id="station-save-speaking" class="learning-complete">حفظ ملاحظات التحدث</button><p id="station-speaking-feedback" aria-live="polite"></p><p class="station-tip">هذا حفظ للتأمل الذاتي وليس تسجيلًا صوتيًا أو تقييمًا آليًا للنطق.</p></div>`;
    } else if (station.kind === "writing") {
      body = `<div class="station-content production-station"><p>${escapeHtml(lesson.task)}</p><label for="station-writing-answer">مساحة الكتابة</label><textarea id="station-writing-answer" rows="6" maxlength="5000" placeholder="اكتب إجابتك هنا..."></textarea><button type="button" id="station-save-writing" class="learning-complete">حفظ كتابتي لولي الأمر</button><p id="station-writing-feedback" aria-live="polite"></p><p class="station-tip">يمكنك تعديل إجابتك وحفظ نسخة أحدث. ستظهر آخر نسخة محفوظة في لوحة ولي الأمر.</p></div>`;
    } else {
      const dayOneQuestions = plan.level === "A1" ? [
        {prompt:"What does “favourite” mean?",options:["مفضّل","مدينة","عمر"],answer:"مفضّل"},
        {prompt:"Choose the correct sentence.",options:["I am a student.","I is a student.","I are a student."],answer:"I am a student."},
        {prompt:"Complete: She ___ twelve years old.",options:["am","is","are"],answer:"is"},
        {prompt:"Choose the correct sentence.",options:["I live in Dammam.","I lives in Dammam.","I living in Dammam."],answer:"I live in Dammam."},
        {prompt:"In the reading, what is Adam’s favourite subject?",options:["Science","English","Math"],answer:"Science"},
        {prompt:"What does Adam enjoy playing?",options:["Football","Tennis","Basketball"],answer:"Football"},
        {prompt:"Complete: They ___ students.",options:["is","am","are"],answer:"are"},
        {prompt:"Why does Adam practise English every day?",options:["To speak with confidence","To become a football player","To travel tomorrow"],answer:"To speak with confidence"}
      ] : [
        {prompt:"Which phrase means “مؤخرًا”?",options:["recently","already","yet"],answer:"recently"},
        {prompt:"Choose the correct present perfect form.",options:["She has improved.","She have improved.","She has improve."],answer:"She has improved."},
        {prompt:"Choose the sentence with a finished past time.",options:["I visited London in 2024.","I have visited London.","I have already visited London."],answer:"I visited London in 2024."},
        {prompt:"Complete: I have studied English ___ 2022.",options:["since","yesterday","last"],answer:"since"},
        {prompt:"In the reading, what did Noura join last month?",options:["An online speaking group","A writing competition","A science club"],answer:"An online speaking group"},
        {prompt:"What has Noura done since joining the group?",options:["Practised twice a week","Moved to London","Stopped listening"],answer:"Practised twice a week"},
        {prompt:"Which sentence is correct?",options:["I have not finished yet.","I did not finished yet.","I has not finish yet."],answer:"I have not finished yet."},
        {prompt:"Which statement is supported by the listening passage?",options:["The speaker understood a whole story yesterday.","The speaker speaks to a native speaker every day.","The speaker started the routine last week."],answer:"The speaker understood a whole story yesterday."}
      ];
      const questions = currentIndex === 0 ? dayOneQuestions : buildDailyQuestions(lesson,words);
      activeQuestions = questions.length ? questions : [{
        prompt:"راجع محتوى الدرس، ثم اختر «أنهيت المراجعة» للعودة إلى المسار.",
        options:["أنهيت المراجعة","أحتاج إلى مراجعة أخرى"],
        answer:"أنهيت المراجعة"
      }];
      body = `<div class="station-quiz"><p>أجب عن أسئلة المفردات والقواعد والفهم. تحتاج إلى 80% على الأقل لاجتياز هذا التقويم.</p>${activeQuestions.map((q,i)=>`
        <fieldset class="station-question"><legend>${i+1}. ${escapeHtml(q.prompt)}</legend>${q.options.map((option,j)=>`<label><input type="radio" name="station-q-${i}" value="${escapeHtml(option)}"> ${escapeHtml(option)}</label>`).join("")}</fieldset>`).join("")}<button type="button" id="station-submit-quiz" class="learning-complete">تصحيح الاختبار</button><p id="station-quiz-result" aria-live="polite"></p></div>`;
    }
    stationHost.classList.add("station-fullscreen");
    stationHost.innerHTML = `
      <div class="station-fullscreen-top"><span>EA ENGLISH ACADEMY · ${station.label}</span><button type="button" id="station-exit" class="learning-secondary">كل المحطات ☷</button></div>
      <div class="station-progress"><span>المحطة ${stationIndex+1} من ${stations.length}</span><strong>${station.name}</strong><small>${station.time}</small></div>
      <div class="station-track station-track-selectable">${stations.map((item,i)=>`<button type="button" data-jump-station="${i}" class="${i===stationIndex?'active':''}" aria-label="انتقل إلى ${item.name}">${item.icon}</button>`).join("")}</div>
      <h4 class="station-title">${station.label}</h4>
      ${body}
      <div class="station-navigation">
        <button type="button" id="station-back" class="learning-secondary">المحطة السابقة</button>
        <button type="button" id="station-next" class="learning-complete">محطة أخرى ←</button>
      </div>`;
    const say = (text, rate=0.82, language="en-US") => {
      if (!("speechSynthesis" in window)) { alert("ميزة الصوت غير متاحة في هذا المتصفح."); return; }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    };
    const grammarSay=document.getElementById("grammar-say-example");
    if(grammarSay) grammarSay.addEventListener("click",()=>say((typeof grammarExampleToRead!=="undefined"?grammarExampleToRead:""),0.82,"en-US"));
    stationHost.querySelectorAll(".grammar-option").forEach(option=>option.addEventListener("click",()=>{
      const feedback=document.getElementById("grammar-feedback");
      const correct=option.dataset.answer===grammarCorrectAnswer;
      if(correct){
        stationHost.querySelectorAll(".grammar-option").forEach(button=>{button.disabled=true;button.classList.toggle("correct",button===option);});
        feedback.textContent="أحسنت! فهمت القاعدة وطبّقتها بشكل صحيح 🌟";
        feedback.className="grammar-correct";
        const next=document.getElementById("station-next"); if(next) next.disabled=false;
      }else{
        feedback.textContent="محاولة جيدة. ارجع إلى القاعدة ولاحظ المثالين، ثم حاول مرة أخرى.";
        feedback.className="grammar-try-again";
        option.classList.add("incorrect");
      }
    }));
    const sayWord=document.getElementById("vocab-say-word");
    if(sayWord) sayWord.addEventListener("click",()=>say(vocabItem.word,0.82));
    const saySlow=document.getElementById("vocab-say-slow");
    if(saySlow) saySlow.addEventListener("click",()=>say(vocabItem.word,0.58));
    const saySentenceEn=document.getElementById("vocab-say-sentence-en");
    if(saySentenceEn) saySentenceEn.addEventListener("click",()=>say(vocabExample[0],0.82,"en-US"));
    const saySentenceAr=document.getElementById("vocab-say-sentence-ar");
    if(saySentenceAr) saySentenceAr.addEventListener("click",()=>say(vocabExample[1],0.86,"ar-SA"));
    stationHost.querySelectorAll(".vocab-choice").forEach(choiceButton=>choiceButton.addEventListener("click",()=>{
      const feedback=document.getElementById("vocab-feedback");
      const correct=choiceButton.dataset.choice===vocabItem.meaning;
      stationHost.querySelectorAll(".vocab-choice").forEach(b=>{b.disabled=true;b.classList.toggle("correct",b.dataset.choice===vocabItem.meaning);});
      feedback.textContent=correct?"ممتاز! تذكرت المعنى بشكل صحيح 🌟":"لا بأس، الإجابة الصحيحة هي: "+vocabItem.meaning+" — استمع للكلمة مرة أخرى.";
      feedback.className=correct?"vocab-correct":"vocab-try-again";
      const next=document.getElementById("station-word-next");
      if(next) next.disabled=false;
    }));
    const wordNext=document.getElementById("station-word-next");
    if(wordNext) wordNext.addEventListener("click",()=>{
      if(vocabIndex < words.length-1){vocabIndex++;renderStation(lesson);}
      else { stationIndex=Math.min(stations.length-1,stationIndex+1); renderStation(lesson); }
    });
    const exitStation=document.getElementById("station-exit");
    if(exitStation) exitStation.addEventListener("click",()=>{stationMenuOpen=true;renderStation(lesson);});
    stationHost.querySelectorAll("[data-jump-station]").forEach(button=>button.addEventListener("click",()=>{
      stationIndex=Number(button.dataset.jumpStation);stationMenuOpen=false;renderStation(lesson);
    }));
    const readingNext=document.getElementById("station-reading-next");
    if(readingNext) readingNext.addEventListener("click",()=>{const count=(String(lesson.reading||"").match(/[^.!?]+[.!?]?/g)||[]).length;readingIndex=Math.min(readingIndex+1,Math.max(count-1,0));renderStation(lesson);});
    const playListening=(rate)=>{if(!("speechSynthesis" in window)){alert("ميزة الصوت غير متاحة في هذا المتصفح.");return;}window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(lesson.listening||"");utterance.lang="en-US";utterance.rate=rate;window.speechSynthesis.speak(utterance);};
    const listen=document.getElementById("station-listen");
    if(listen) listen.addEventListener("click",()=>playListening(0.88));
    const listenSlow=document.getElementById("station-listen-slow");
    if(listenSlow) listenSlow.addEventListener("click",()=>playListening(0.62));
    async function saveProductionWork(type) {
      const isWriting = type === "writing";
      const field = document.getElementById(isWriting ? "station-writing-answer" : "station-speaking-notes");
      const feedback = document.getElementById(isWriting ? "station-writing-feedback" : "station-speaking-feedback");
      const response = (field?.value || "").trim();
      if (!response) {
        feedback.textContent = isWriting ? "اكتب إجابتك أولًا ثم احفظها." : "دوّن ملخصًا لما قلته أولًا ثم احفظه.";
        feedback.className = "production-error";
        return;
      }
      const lessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
      const workId = lessonId + "-" + type;
      const workRef = doc(planVersionRef, "work", workId);
      const prompt = isWriting ? lesson.task : lesson.speak;
      const saveButton = document.getElementById(isWriting ? "station-save-writing" : "station-save-speaking");
      saveButton.disabled = true;
      saveButton.textContent = "جارٍ الحفظ...";
      try {
        await setDoc(workRef, {
          studentId, lessonId, lessonTitle: lesson.title, planLevel: plan.level,
          type, prompt, response, submittedAt: serverTimestamp()
        });
        feedback.textContent = "تم حفظ عملك بنجاح، وسيظهر لولي الأمر في لوحة المتابعة. 🌟";
        feedback.className = "production-success";
      } catch (error) {
        console.error("Student work save failed:", error);
        feedback.textContent = "تعذر الحفظ. تحقق من اتصالك وصلاحيات قاعدة البيانات، ثم أعد المحاولة.";
        feedback.className = "production-error";
      } finally {
        saveButton.disabled = false;
        saveButton.textContent = isWriting ? "حفظ كتابتي لولي الأمر" : "حفظ ملاحظات التحدث";
      }
    }
    const saveWriting = document.getElementById("station-save-writing");
    if (saveWriting) saveWriting.addEventListener("click", () => saveProductionWork("writing"));
    const saveSpeaking = document.getElementById("station-save-speaking");
    if (saveSpeaking) saveSpeaking.addEventListener("click", () => saveProductionWork("speaking"));

    const back=document.getElementById("station-back");
    if(back) back.addEventListener("click",()=>{stationMenuOpen=true;renderStation(lesson);});
    const nextStation=document.getElementById("station-next");
    if(nextStation) nextStation.addEventListener("click",()=>{stationMenuOpen=true;renderStation(lesson);});
    if (station.kind === "quiz") {
      const historyLessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
      getDocs(collection(assessmentCollection,historyLessonId,"attempts"))
        .then(snapshot => {
          const attempts = snapshot.docs.map(item=>item.data()).sort((a,b)=>
            (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0)
          ).slice(0,3);
          if (!attempts.length) return;
          const panel=document.createElement("details");
          panel.className="station-attempt-history";
          panel.innerHTML="<summary>راجع محاولاتك السابقة ("+snapshot.size+")</summary>"+
            attempts.map((attempt,index)=>"<div class='station-attempt'><strong>المحاولة "+(attempts.length-index)+" — "+attempt.percentage+"%</strong>"+
              (attempt.questions||[]).map((question,i)=>"<p>"+escapeHtml(question)+"</p><small>إجابتك: "+escapeHtml(attempt.answers?.[i]||"—")+" · الإجابة الصحيحة: "+escapeHtml(attempt.correctAnswers?.[i]||"—")+"</small>").join("")+
              "</div>").join("");
          stationHost.appendChild(panel);
        })
        .catch(error=>console.warn("Previous learning attempts unavailable:",error));
    }

    const submit=document.getElementById("station-submit-quiz");
    if(submit) submit.addEventListener("click",async()=>{
      const result=document.getElementById("station-quiz-result");
      const answers=activeQuestions.map((q,i)=>stationHost.querySelector('input[name="station-q-'+i+'"]:checked')?.value||"");
      const score=activeQuestions.filter((q,i)=>answers[i]===q.answer).length;
      const percent=Math.round(score/activeQuestions.length*100);
      result.textContent=`نتيجتك: ${score} من ${activeQuestions.length} — ${percent}%.`;
      const lessonId="day-"+String(currentIndex+1).padStart(2,"0");
      const attemptId="attempt-"+Date.now();
      try{
        await setDoc(doc(assessmentCollection,lessonId,"attempts",attemptId),{
          studentId,lessonId,lessonTitle:lesson.title,planLevel:plan.level,
          score,questionCount:activeQuestions.length,percentage:percent,
          answers,correctAnswers:activeQuestions.map(q=>q.answer),
          questions:activeQuestions.map(q=>q.prompt),
          passed:percent>=80,createdAt:serverTimestamp()
        });
        if(percent<80){
          result.textContent+=" لم تصل بعد إلى 80%. حُفظت إجاباتك لتراجعها، ثم أعد المحاولة.";
          return;
        }
        const previousSummary = assessmentSummaries[lessonId] || {};
        const summary = {
          studentId,lessonId,lessonTitle:lesson.title,planLevel:plan.level,
          score,questionCount:activeQuestions.length,percentage:percent,
          passed:true,attemptCount:(previousSummary.attemptCount || 0)+1,
          lastAttemptAt:serverTimestamp()
        };
        await setDoc(doc(assessmentCollection,lessonId),summary);
        assessmentSummaries[lessonId] = summary;
        assessmentPassed=true;
        completeButton.disabled=currentIndex!==completed||completed>=28;
        result.textContent+= " أحسنت! اجتزت الاختبار وحُفظت محاولتك.";
        stationStatus.textContent="اجتزت اختبار الإتقان بنسبة "+percent+"%. يمكنك الآن تسجيل إنجاز اليوم.";
      }catch(error){console.error("Assessment save failed:",error);result.textContent+=" تعذر حفظ المحاولة؛ حاول مرة أخرى.";}
    });
  }

  function render() {
    const lesson = lessons[currentIndex];
    const week = plan.weeks[lesson.weekIndex];
    weekSelect.value = String(lesson.weekIndex);
    updateDayOptions();
    daySelect.value = String(lesson.dayIndex);
    weekLabel.textContent = week.title;
    dayLabel.textContent = "اليوم " + (currentIndex + 1) + " من 28";
    lessonTitle.textContent = lesson.title;
    lessonGoal.textContent = week.focus;
    stationIndex = 0; stationMenuOpen = true; vocabIndex = 0; readingIndex = 0; listeningReady = false; grammarDrillIndex = 0; grammarAnswered = false;
    const selectedLessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
    assessmentPassed = currentIndex < completed || assessmentSummaries[selectedLessonId]?.passed === true;
    stationStatus.textContent = assessmentPassed ? "هذا اليوم مسجل ضمن إنجازاتك السابقة." : "أكمل المحطات ثم اجتز الاختبار بنسبة 80% على الأقل.";
    renderStation(lesson);
    progress.value = Math.min(completed, 28);
    progressText.textContent = completed + " من 28 يومًا مكتملًا — محفوظ في حسابك";
    if (rewardPoints) rewardPoints.textContent = String(completed * 10);
    if (rewardBadges) {
      const badges = [
        {name:"البداية الذهبية", icon:"🌟", earned:completed >= 1, hint:"إكمال أول يوم"},
        {name:"صانع العادات", icon:"🔥", earned:completed >= 3, hint:"إكمال 3 أيام"},
        {name:"بطل الأسبوع", icon:"🏅", earned:completed >= 7, hint:"إكمال أسبوع كامل"},
        {name:"مستكشف المعرفة", icon:"💎", earned:completed >= 14, hint:"إكمال نصف المسار"},
        {name:"بطل الأكاديمية", icon:"🏆", earned:completed >= 28, hint:"إكمال المسار كاملًا"}
      ];
      rewardBadges.innerHTML = badges.map(badge =>
        '<div class="learning-badge ' + (badge.earned ? 'earned' : 'locked') + '" title="' + badge.hint + '">' +
        '<span class="learning-badge-icon">' + (badge.earned ? badge.icon : '🔒') + '</span>' +
        '<strong>' + badge.name + '</strong><small>' + badge.hint + '</small></div>'
      ).join("");
      const nextBadge = badges.find(badge => !badge.earned);
      if (rewardNext) rewardNext.textContent = nextBadge
        ? 'الوسام القادم: ' + nextBadge.name + ' — تبقى ' + (nextBadge.name === "البداية الذهبية" ? 1 - completed : nextBadge.name === "صانع العادات" ? 3 - completed : nextBadge.name === "بطل الأسبوع" ? 7 - completed : nextBadge.name === "مستكشف المعرفة" ? 14 - completed : 28 - completed) + ' يومًا.'
        : 'رائع! حصلت على جميع أوسمة المسار.';
    }
    previous.disabled = currentIndex === 0;
    next.disabled = currentIndex === lessons.length - 1;
    completeButton.textContent = currentIndex < completed ? "أُنجز هذا اليوم ✓" : currentIndex > completed ? "أكمل الأيام السابقة أولًا" : "تسجيل إنجاز اليوم";
    completeButton.disabled = currentIndex !== completed || completed >= 28 || !assessmentPassed;
  }

  weekSelect.addEventListener("change", () => {
    currentIndex = Number(weekSelect.value) * 7;
    updateDayOptions();
    render();
  });
  daySelect.addEventListener("change", () => {
    currentIndex = Number(weekSelect.value) * 7 + Number(daySelect.value);
    render();
  });
  previous.addEventListener("click", () => { currentIndex = Math.max(0, currentIndex - 1); render(); });
  next.addEventListener("click", () => { currentIndex = Math.min(27, currentIndex + 1); render(); });
  completeButton.addEventListener("click", async () => {
    if (currentIndex !== completed || completed >= 28 || !assessmentPassed) return;
    completeButton.disabled = true;
    completeButton.textContent = "جارٍ حفظ الإنجاز...";
    const lesson = lessons[currentIndex];
    const lessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
    try {
      await setDoc(doc(progressCollection, lessonId), {
        studentId,
        lessonId,
        lessonTitle: lesson.title,
        planLevel: plan.level,
        weekNumber: lesson.weekIndex + 1,
        dayNumber: currentIndex + 1,
        status: "completed",
        completedAt: serverTimestamp()
      });
      completed += 1;
      render();
      showMessage("أحسنت! حُفظ إنجازك وأضيفت 10 نقاط إلى رصيدك.");
    } catch (error) {
      console.error("Could not save lesson progress:", error);
      completeButton.disabled = false;
      completeButton.textContent = "تعذر الحفظ — أعد المحاولة";
      showMessage("لم يُحفظ إنجاز الدرس. تحقق من اتصال الإنترنت وصلاحيات Firestore.", true);
    }
  });
  render();
  host.hidden = false;
}


async function loadStudentSpace(user) {

  if (currentLoadedUid === user.uid) return;
  if (loadingUid === user.uid) return;

  loadingUid = user.uid;

  try {

    const accountSnap = await getDoc(
      doc(db, "studentAccounts", user.uid)
    );

    if (!accountSnap.exists()) {
      showMessage(
        "لم يتم العثور على ربط حساب الطالب. يرجى مراجعة ولي الأمر.",
        true
      );
      return;
    }

    const account = accountSnap.data();

    if (!account.parentUid || !account.studentId) {
      showMessage(
        "بيانات ربط الحساب غير مكتملة. يرجى مراجعة ولي الأمر.",
        true
      );
      return;
    }

    const profileSnap = await getDoc(
      doc(
        db,
        "parents",
        account.parentUid,
        "students",
        account.studentId
      )
    );

    if (!profileSnap.exists()) {
      showMessage(
        "لم نعثر على الملف التعليمي المرتبط بهذا الحساب.",
        true
      );
      return;
    }

    const profile = profileSnap.data();
    await renderLearningPlan(account.studentId, user.uid, account.parentUid);

    document.getElementById("student-greeting").textContent =
      "مرحبًا يا " + (profile.name || "طالبنا المبدع");

    document.getElementById("student-grade").textContent =
      profile.grade || "—";

    document.getElementById("student-level").textContent =
      profile.cefrLevel || "لم يحدد بعد";

    document.getElementById("student-status").textContent =
      profile.placementTestStatus === "completed"
        ? "الاختبار مكتمل — بانتظار المراجعة"
        : "بانتظار تحديد المستوى";

    document.getElementById("student-next-step").textContent =
      profile.placementTestStatus === "completed"
        ? "أحسنت! اكتمل الاختبار التشخيصي. ستُراجع النتيجة قبل اعتماد مستواك وبناء مسارك التعليمي."
        : "خطوتك التالية هي إكمال اختبار تحديد المستوى.";

    loginCard.hidden = true;
    homeCard.hidden = false;

    message.hidden = true;
    currentLoadedUid = user.uid;

  } catch (error) {

    console.error("Student profile load failed:", error);

    showMessage(
      "تعذر تحميل ملف الطالب. يرجى التحقق من اتصال الإنترنت وصلاحيات قاعدة البيانات.",
      true
    );

  } finally {
    loadingUid = null;
  }
}


// تسجيل دخول الطالب

form.addEventListener("submit", async (event) => {

  event.preventDefault();

  const username = form.elements.namedItem("username").value
    .trim()
    .toLowerCase();

  const password = form.elements.namedItem("password").value;

  if (!/^[a-z0-9._-]{3,32}$/.test(username)) {
    showMessage(
      "اسم المستخدم يجب أن يتكون من 3 إلى 32 حرفًا إنجليزيًا أو رقمًا.",
      true
    );
    return;
  }

  setLoading(true);
  message.hidden = true;

  try {

    const internalEmail =
      username + "@students.english-academy.invalid";

    await signInWithEmailAndPassword(
      auth,
      internalEmail,
      password
    );

    // تحميل ملف الطالب يتم عبر onAuthStateChanged

  } catch (error) {

    console.error("Student sign-in failed:", error);

    let errorText = "تعذر تسجيل الدخول. تحقق من اسم المستخدم وكلمة المرور.";

    if (error.code === "auth/invalid-credential") {
      errorText = "اسم المستخدم أو كلمة المرور غير صحيحة.";
    }

    if (error.code === "auth/user-not-found") {
      errorText = "حساب الطالب غير موجود.";
    }

    if (error.code === "auth/wrong-password") {
      errorText = "كلمة المرور غير صحيحة.";
    }

    if (error.code === "auth/too-many-requests") {
      errorText = "محاولات كثيرة. انتظر قليلًا ثم حاول مجددًا.";
    }

    if (error.code === "auth/network-request-failed") {
      errorText = "تعذر الاتصال بالإنترنت.";
    }

    showMessage(errorText, true);

  } finally {

    setLoading(false);

  }

});


// تسجيل الخروج

document.getElementById("student-logout")
  .addEventListener("click", async () => {

    try {

      await signOut(auth);

      currentLoadedUid = null;
      homeCard.hidden = true;
      loginCard.hidden = false;

      form.reset();
      message.hidden = true;

    } catch (error) {

      console.error("Student logout failed:", error);

      showMessage("تعذر تسجيل الخروج. حاول مرة أخرى.", true);

    }

  });


// استعادة جلسة الطالب وإظهار الشاشة المناسبة بعد التحقق

onAuthStateChanged(auth, async (user) => {

  loadingScreen.hidden = false;
  loginCard.hidden = true;
  homeCard.hidden = true;

  if (user) {

    await loadStudentSpace(user);

    if (homeCard.hidden) {
      loginCard.hidden = false;
    }

  } else {

    currentLoadedUid = null;
    loginCard.hidden = false;

  }

  loadingScreen.hidden = true;

});
