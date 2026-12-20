import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { learningPlans } from "./curriculum.js?v=ahmed-b2-question-audit-20261220";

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
  serverTimestamp,
  arrayUnion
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


async function renderLearningPlan(planId, studentId, uid, parentUid) {
  const host = document.getElementById("student-learning-plan");
  const plan = learningPlans[planId];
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
  let vocabPassedIndices = new Set();
  let readingIndex = -1;
  let listeningQuestionIndex = 0;
  let listeningReady = false;
  let grammarDrillIndex = 0;
  let grammarSlideIndex = 0;
  let vocabStage = 0;
  let writingTaskIndex = 0;
  let writingCompletedSentences = [];
  let grammarAnswered = false;
  let assessmentPassed = false;
  let completedStations = new Set();
  let visitedStations = new Set();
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
    const standardCatalog = [
      {name:"Vocabulary",label:"المفردات",icon:"📚",time:"7 دقائق",kind:"vocabulary"},
      {name:"Grammar",label:"القواعد",icon:"🧩",time:"10 دقائق",kind:"grammar"},
      {name:"Reading",label:"القراءة والفهم",icon:"📖",time:"7 دقائق",kind:"reading"},
      {name:"Listening",label:"الاستماع والفهم",icon:"🎧",time:"7 دقائق",kind:"listening"},
      {name:"Speaking",label:"النطق والتحدث",icon:"🗣️",time:"5 دقائق",kind:"speaking"},
      {name:"Writing",label:"الكتابة والتطبيق",icon:"✍️",time:"5 دقائق",kind:"writing"},
      {name:"Review Quiz",label:"اختبار المراجعة",icon:"🏆",time:"4 دقائق",kind:"quiz"}
    ];
    const catalog = Array.isArray(plan.stationCatalog) ? plan.stationCatalog : standardCatalog;
    const additions = Array.isArray(lesson.additionalStations) ? lesson.additionalStations : [];
    return [...catalog.filter(item=>item.enabled!==false),...additions];
  }

  async function updateLearningActivity(lesson, stationKind, completedStation = false) {
    const lessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
    const activityRef = doc(activityCollection, lessonId);
    try {
      const existing = await getDoc(activityRef);
      const payload = {
        studentId, lessonId, lessonTitle: lesson.title, planLevel: plan.level,
        lastActiveAt: serverTimestamp(),
        stationVisits: arrayUnion(stationKind)
      };
      if (!existing.exists()) {
        payload.firstAccessAt = serverTimestamp();
        payload.stationCompleted = completedStation ? [stationKind] : [];
      } else {
        // Older activity documents may predate the completion field.
        payload.stationCompleted = Array.isArray(existing.data().stationCompleted)
          ? existing.data().stationCompleted
          : [];
        if (completedStation) payload.stationCompleted = arrayUnion(stationKind);
      }
      await setDoc(activityRef, payload, {merge:true});
      return true;
    } catch (error) {
      console.warn("Daily learning activity could not be recorded:", error);
      return false;
    }
  }
  let activityWriteReady = Promise.resolve();
  function recordLearningActivity(lesson, stationKind) {
    activityWriteReady = updateLearningActivity(lesson, stationKind, false);
    return activityWriteReady;
  }
  function updateCompletionGate(lesson) {
    const required = ["vocabulary","grammar","reading","listening","speaking","writing","quiz"];
    const missing = required.filter(kind => !completedStations.has(kind));
    const ready = assessmentPassed && missing.length === 0;
    completeButton.disabled = currentIndex !== completed || completed >= 28 || !ready;
    if (currentIndex < completed) {
      stationStatus.textContent = "هذا اليوم مكتمل ومحفوظ سابقًا.";
      return;
    }
    if (!ready) {
      const labels = {vocabulary:"المفردات",grammar:"القواعد",reading:"القراءة",listening:"الاستماع",speaking:"النطق",writing:"الكتابة",quiz:"اختبار المراجعة"};
      const remaining = missing.map(kind=>labels[kind]);
      if (!assessmentPassed) remaining.push("اجتياز اختبار المراجعة");
      stationStatus.textContent = "اليوم غير مكتمل بعد. المتبقي: " + remaining.join("، ") + ".";
    } else {
      stationStatus.textContent = "أكملت جميع المحطات واجتزت الاختبار. يمكنك تسجيل إنجاز اليوم.";
    }
  }
  async function markStationCompleted(lesson, stationKind) {
    await activityWriteReady;
    const saved = await updateLearningActivity(lesson, stationKind, true);
    if (saved) {
      completedStations.add(stationKind);
      updateCompletionGate(lesson);
    } else {
      stationStatus.textContent = "تعذر حفظ إكمال هذه المحطة. تحقق من الاتصال ثم أعد المحاولة.";
    }
  }

  function buildDailyQuestions(lesson) {
    // No inferred or generic answer keys: only explicitly reviewed questions are assessed.
    return Array.isArray(lesson.reviewQuestions) ? lesson.reviewQuestions : [];
  }

  function renderStation(lesson) {
    if (!stationHost) return;
    const stations = buildStations(lesson);
    // Stable per-question option order: prevents answer-position patterns while
    // keeping the same order during re-renders and preserving answer-key matching.
    const shuffledOptions = (options, seed) => {
      const hash = value => {
        let result = 2166136261;
        for (let i = 0; i < value.length; i++) {
          result ^= value.charCodeAt(i);
          result = Math.imul(result, 16777619);
        }
        return result >>> 0;
      };
      return [...options].sort((a, b) =>
        hash(seed + "|" + a) - hash(seed + "|" + b) || a.localeCompare(b)
      );
    };
    if (stationMenuOpen) {
      stationHost.classList.add("station-fullscreen");
      stationHost.innerHTML = `
        <div class="station-fullscreen-top"><span>EA ENGLISH ACADEMY · TODAY'S JOURNEY</span><button type="button" id="station-exit" class="learning-secondary">إغلاق ✕</button></div>
        <div class="station-menu-intro"><span class="grammar-kicker">YOUR DAILY LEARNING JOURNEY</span><h3>اختر محطتك التعليمية</h3><p>تنقّل بحرية بين المحطات، ويمكنك العودة إلى أي محطة في أي وقت.</p></div>
        <div class="station-menu-grid">${stations.map((item,i)=>`
          <button type="button" class="station-menu-card" data-station-index="${i}">
            <span class="station-menu-icon">${item.icon}</span><strong dir="ltr">${item.name}</strong><span>${item.label}</span><small class="station-card-status">${completedStations.has(item.kind)?"مكتملة ✓":visitedStations.has(item.kind)?"بدأت · لم تكتمل":"لم تبدأ بعد"}</small><small>${item.time}</small>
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
    visitedStations.add(station.kind);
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
      const item=words[vocabIndex]||words[0]||{word:lesson.words,meaning:""};
      const examples={"name":["My name is Adam.","اسمي آدم."],"age":["I am twelve years old.","عمري اثنتا عشرة سنة."],"student":["I am a student at my school.","أنا طالب في مدرستي."],"live":["I live in Dammam with my family.","أعيش في الدمام مع عائلتي."],"enjoy":["I enjoy playing football after school.","أستمتع بلعب كرة القدم بعد المدرسة."],"favourite":["Science is my favourite subject.","العلوم مادتي المفضلة."],"experience":["I have experience in learning English.","لدي خبرة في تعلم الإنجليزية."],"improve":["I practise every day to improve my English.","أتدرب كل يوم لأطوّر لغتي الإنجليزية."],"recently":["I have recently started reading English stories.","بدأت مؤخرًا قراءة قصص باللغة الإنجليزية."],"since":["I have studied English since 2022.","أدرس الإنجليزية منذ عام 2022."],"already":["She has already finished her homework.","لقد أنهت واجبها بالفعل."],"yet":["I have not finished my project yet.","لم أنهِ مشروعي حتى الآن."],"from":["I am from Saudi Arabia.","أنا من المملكة العربية السعودية."],"book":["This is my English book.","هذا كتابي للغة الإنجليزية."],"pencil":["I write with a pencil.","أكتب بقلم رصاص."],"bag":["My school bag is blue.","حقيبتي المدرسية زرقاء."],"ruler":["I use a ruler to draw a straight line.","أستخدم المسطرة لرسم خط مستقيم."],"father":["My father drives me to school.","يوصلني أبي إلى المدرسة."],"mother":["My mother makes breakfast every morning.","تعد أمي الإفطار كل صباح."],"family":["I live with my family.","أعيش مع عائلتي."]};
      const example=(Array.isArray(lesson.vocabExamples)&&lesson.vocabExamples[vocabIndex])||examples[item.word.toLowerCase()]||[`I can use the word ${item.word} in a sentence.`,`أستطيع استخدام كلمة ${item.word} في جملة.`];
      const emojiByWord={father:"👨",dad:"👨",mother:"👩",mom:"👩",parent:"🧑‍🧑‍🧒",family:"👨‍👩‍👧‍👦",brother:"👦",sister:"👧",baby:"👶",man:"👨",woman:"👩",child:"🧒",car:"🚗",drive:"🚙",bus:"🚌",train:"🚆",plane:"✈️",bicycle:"🚲",book:"📚",pencil:"✏️",pen:"🖊️",bag:"🎒",ruler:"📏",school:"🏫",teacher:"👩‍🏫",student:"🧑‍🎓",classroom:"🏫",desk:"🪑",chair:"🪑",house:"🏠",home:"🏡",room:"🚪",door:"🚪",window:"🪟",water:"💧",food:"🍎",apple:"🍎",banana:"🍌",orange:"🍊",milk:"🥛",bread:"🍞",cat:"🐈",dog:"🐕",bird:"🐦",fish:"🐟",tree:"🌳",flower:"🌸",sun:"☀️",moon:"🌙",star:"⭐",football:"⚽",ball:"🏀",phone:"📱",computer:"💻",clock:"🕒",watch:"⌚",happy:"😊",sad:"😢",big:"🐘",small:"🐜",run:"🏃",read:"📖",write:"✍️",eat:"🍽️",sleep:"😴"};
      vocabItem=item;vocabExample=example;
      const choices=[item.meaning,...words.filter((w,k)=>k!==vocabIndex).slice(0,2).map(w=>w.meaning)].sort((x,y)=>x.localeCompare(y));
      const emoji=emojiByWord[item.word.toLowerCase()]||"🔤";
      const content=vocabStage===0
        ?`<div class="vocab-slide"><span class="vocab-count">المفردة ${vocabIndex+1} من ${Math.max(words.length,1)} · الشريحة 1 من 3</span><div class="vocab-picture vocab-picture-illustration"><img src="${emojiImageUrl(emoji)}" alt="رسم توضيحي للكلمة" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="vocab-picture-fallback" style="display:none">${emoji}</span></div><h2 class="vocab-word" dir="ltr">${escapeHtml(item.word)}</h2><div class="vocab-audio-actions"><button type="button" class="learning-listen" id="vocab-say-word">🔊 استمع إلى الكلمة</button><button type="button" class="learning-secondary" id="vocab-say-slow">🐢 نطق بطيء</button></div><p class="station-tip">استمع إلى الكلمة وكررها بصوتك.</p></div>`
        :vocabStage===1
        ?`<div class="vocab-slide"><span class="vocab-count">المفردة ${vocabIndex+1} من ${Math.max(words.length,1)} · الشريحة 2 من 3</span><h3>استمع وافهم الكلمة في سياق</h3><p class="learning-english vocab-context-sentence" dir="ltr">${escapeHtml(example[0])}</p><p class="vocab-meaning">${escapeHtml(example[1])}</p><div class="vocab-audio-actions"><button type="button" class="learning-listen" id="vocab-say-sentence-en">🔊 استمع إلى الجملة بالإنجليزية</button><button type="button" class="learning-secondary" id="vocab-say-sentence-ar">🔊 استمع إلى المعنى</button></div></div>`
        :`<div class="vocab-slide"><span class="vocab-count">المفردة ${vocabIndex+1} من ${Math.max(words.length,1)} · الشريحة 3 من 3</span><h3>تأكد من فهمك</h3><p>ما معنى <b dir="ltr">${escapeHtml(item.word)}</b>؟</p><div class="vocab-choice-list">${choices.map(choice=>`<button type="button" class="vocab-choice" data-choice="${escapeHtml(choice)}">${escapeHtml(choice)}</button>`).join("")}</div><p id="vocab-feedback" aria-live="polite"></p></div>`;
      body=`<div class="vocab-learning-card"><div class="vocab-slide-progress"><i style="width:${((vocabStage+1)/3)*100}%"></i></div>${content}<div class="vocab-slide-controls"><button type="button" id="vocab-slide-prev" class="learning-secondary" ${vocabStage===0?"disabled":""}>السابق</button><button type="button" id="station-word-next" class="learning-complete" ${vocabStage===2?"disabled":""}>التالي ←</button></div></div>`;
    } else if (station.kind === "grammar") {
      const sets={
        "Modals: obligation and advice":{title:"Modals: obligation, prohibition and advice",slides:[
          ["القاعدة أولًا","نستخدم <b dir='ltr'>must / have to</b> للإلزام، و<b dir='ltr'>mustn't</b> للمنع، و<b dir='ltr'>don't have to</b> لعدم الضرورة، و<b dir='ltr'>should</b> للنصيحة."],
          ["الإلزام: Must وHave to","<div class='grammar-example'><p dir='ltr'>Students must wear their ID cards.</p><small>يجب على الطلاب ارتداء بطاقاتهم.</small></div><div class='grammar-example'><p dir='ltr'>I have to finish my project.</p><small>يجب علي إنهاء مشروعي.</small></div>"],
          ["المنع وعدم الإلزام","<b dir='ltr'>mustn't</b> تعني ممنوع: <b dir='ltr'>You mustn't copy.</b><br><b dir='ltr'>don't have to</b> تعني ليس ضروريًا: <b dir='ltr'>You don't have to print it.</b>"],
          ["النصيحة: Should","نستخدم <b dir='ltr'>should + base verb</b> للنصيحة، ولا نضيف s بعد should.<div class='grammar-example'><p dir='ltr'>You should check your sources.</p><small>ينبغي أن تتحقق من مصادرك.</small></div>"],
          ["مثال محلول","<h3 dir='ltr'>It is optional. You ___ attend.</h3><p>الإجابة: <b dir='ltr'>don't have to</b>؛ لأن الحضور اختياري وليس ممنوعًا.</p>"]
        ],drills:[
          ["You ___ copy another student's work.",["mustn't","don't have to"],"mustn't","mustn't تعبر عن المنع."],
          ["It is optional. You ___ attend.",["don't have to","mustn't"],"don't have to","عدم الإلزام لا يعني المنع."],
          ["You ___ organise your study time.",["should","mustn't"],"should","should تقدم نصيحة."],
          ["Students ___ submit the project by Sunday.",["must","mustn't"],"must","must تعبر عن الإلزام."],
          ["Which sentence gives advice?",["You should check your answers.","You mustn't check your answers."],"You should check your answers.","should تستخدم للنصيحة."],
          ["After should, use ___.",["the base verb","verb + s"],"the base verb","لا نضيف s ولا to بعد should."]
        ]},
        "Articles and countability":{title:"Countable and uncountable nouns",slides:[
          ["القاعدة أولًا","الاسم المعدود يمكن عده وله مفرد وجمع: <b dir='ltr'>a book / two books</b>. الاسم غير المعدود لا نعده مباشرة عادة: <b dir='ltr'>information, advice, equipment</b>."],
          ["A وAn مع المعدود المفرد","نستخدم <b dir='ltr'>a/an</b> مع اسم مفرد معدود: <b dir='ltr'>a book</b> و<b dir='ltr'>an apple</b>. لا نستخدمهما مع information أو advice."],
          ["Some وMuch وMany","<b dir='ltr'>some</b> مع الجمع المعدود وغير المعدود، <b dir='ltr'>many</b> مع الجمع المعدود، و<b dir='ltr'>much</b> مع غير المعدود غالبًا في السؤال والنفي."],
          ["عبّر عن الكمية","مع غير المعدود نستخدم وحدة قياس: <b dir='ltr'>a piece of advice</b> و<b dir='ltr'>a piece of information</b>. ولا نقول عادة advices أو informations."],
          ["مثال محلول","<h3 dir='ltr'>I need ___ useful information.</h3><p>الإجابة: <b dir='ltr'>some</b>؛ لأن information اسم غير معدود.</p>"]
        ],drills:[
          ["Choose: ___ information",["some","an"],"some","information غير معدود."],
          ["Choose: ___ book",["a","much"],"a","book اسم مفرد معدود."],
          ["How ___ students are there?",["many","much"],"many","students جمع معدود."],
          ["How ___ water do you need?",["much","many"],"much","water غير معدود."],
          ["Choose the correct phrase.",["a piece of advice","an advice"],"a piece of advice","نستخدم piece of مع advice."],
          ["Choose the correct sentence.",["The equipment is ready.","The equipments are ready."],"The equipment is ready.","equipment غير معدود ويعامل كمفرد."]
        ]},
        "Linking ideas clearly":{title:"Linkers: contrast, reason and result",slides:[
          ["القاعدة أولًا","تربط أدوات الربط الأفكار وتوضح العلاقة بينها: سبب، نتيجة، أو تباين. اختر الأداة حسب معنى الجملتين."],
          ["التباين: Although وHowever","<b dir='ltr'>although</b> تدخل على جملة: <b dir='ltr'>Although it was late, we continued.</b> أما <b dir='ltr'>however</b> فتربط جملتين غالبًا بعد نقطة أو فاصلة منقوطة."],
          ["النتيجة: Therefore","نستخدم <b dir='ltr'>therefore</b> لتقديم نتيجة: <b dir='ltr'>It was raining; therefore, we stayed inside.</b>"],
          ["المقارنة: Whereas","نستخدم <b dir='ltr'>whereas</b> للمقارنة بين حقيقتين متباينتين: <b dir='ltr'>Ali likes reading, whereas Omar prefers sport.</b>"],
          ["مثال محلول","<h3 dir='ltr'>___ she was tired, she finished the task.</h3><p>الإجابة: <b dir='ltr'>Although</b>؛ لأن الجملة تعرض تباينًا.</p>"]
        ],drills:[
          ["___ it was late, we continued.",["Although","Therefore"],"Although","الجملة تعرض تباينًا."],
          ["It was raining; ___, we stayed inside.",["therefore","whereas"],"therefore","الجملة الثانية نتيجة للأولى."],
          ["Mona likes tea, ___ Sara prefers coffee.",["whereas","therefore"],"whereas","نقارن بين تفضيلين مختلفين."],
          ["Which linker introduces contrast?",["however","therefore"],"however","however تعني مع ذلك."],
          ["Choose the correct sentence.",["Although he was ill, he attended.","Although he was ill, but he attended."],"Although he was ill, he attended.","لا نجمع although وbut في التركيب نفسه."],
          ["The bus was late; ___, we missed the start.",["therefore","although"],"therefore","therefore تقدم النتيجة."]
        ]},
        "Numbers, time and days":{title:"Telling the time and using at",slides:[
          ["القاعدة أولًا","نستخدم <b dir='ltr'>o'clock</b> للساعة تمامًا، و<b dir='ltr'>half past</b> للنصف بعد الساعة. ونستخدم حرف الجر <b dir='ltr'>at</b> قبل وقت محدد."],
          ["الساعة تمامًا","<b dir='ltr'>4:00 = four o'clock</b>. مثال: <b dir='ltr'>My lesson starts at four o'clock.</b>"],
          ["النصف والربع","<b dir='ltr'>4:30 = half past four</b>، و<b dir='ltr'>4:15 = quarter past four</b>، و<b dir='ltr'>4:45 = quarter to five</b>."],
          ["أيام الأسبوع","تبدأ أسماء الأيام بحرف كبير: Monday, Tuesday, Friday. نستخدم <b dir='ltr'>on</b> مع اليوم: <b dir='ltr'>on Monday</b>، و<b dir='ltr'>at</b> مع الساعة."],
          ["مثال محلول","<h3 dir='ltr'>The class starts ___ 4:30.</h3><p>الإجابة: <b dir='ltr'>at</b>؛ لأنها ساعة محددة.</p>"]
        ],drills:[
          ["4:30 means ___.",["half past four","quarter past four"],"half past four","30 دقيقة بعد الرابعة تعني النصف."],
          ["I wake up ___ six o'clock.",["at","on"],"at","نستخدم at مع الساعة."],
          ["We have English ___ Monday.",["on","at"],"on","نستخدم on مع أيام الأسبوع."],
          ["5:15 means ___.",["quarter past five","quarter to five"],"quarter past five","15 دقيقة بعد الخامسة."],
          ["Which is written correctly?",["Wednesday","wednesday"],"Wednesday","أسماء الأيام تبدأ بحرف كبير."],
          ["7:45 means ___.",["quarter to eight","quarter past seven"],"quarter to eight","بقي ربع ساعة على الثامنة."]
        ]},
        "Likes and dislikes":{title:"Expressing likes and dislikes",slides:[
          ["القاعدة أولًا","للتعبير عن الإعجاب نستخدم <b dir='ltr'>like, love, enjoy</b>، ولعدم الإعجاب نستخدم <b dir='ltr'>don't like</b> أو <b dir='ltr'>dislike</b>."],
          ["الفعل بعد Like وLove","يمكن أن يأتي اسم أو فعل ينتهي بـ<b dir='ltr'>-ing</b>: <b dir='ltr'>I like football.</b> و<b dir='ltr'>I like reading.</b>"],
          ["Enjoy يتبعه -ing","بعد <b dir='ltr'>enjoy</b> نستخدم الفعل مع <b dir='ltr'>-ing</b>: <b dir='ltr'>I enjoy reading stories.</b> ولا نقول enjoy to read."],
          ["إضافة السبب باستخدام Because","نستخدم <b dir='ltr'>because</b> لذكر السبب: <b dir='ltr'>I like English because it is useful.</b>"],
          ["مثال محلول","<h3 dir='ltr'>She enjoys ___ stories.</h3><p>الإجابة: <b dir='ltr'>reading</b>؛ لأن enjoy يتبعها فعل ing.</p>"]
        ],drills:[
          ["I enjoy ___ books.",["reading","read"],"reading","enjoy يتبعها فعل ing."],
          ["She ___ playing tennis.",["likes","like"],"likes","She مفرد؛ نضيف s للفعل."],
          ["I like ___ football.",["playing","play"],"playing","بعد like يمكن استخدام فعل ing."],
          ["I study quietly ___ I can focus.",["because","whereas"],"because","because تقدم السبب."],
          ["Choose the negative sentence.",["I don't like noise.","I like noise."],"I don't like noise.","don't like تعبر عن عدم الإعجاب."],
          ["Which sentence is correct?",["He enjoys drawing.","He enjoy draw."],"He enjoys drawing.","مع He نضيف s إلى enjoys، وبعدها drawing."]
        ]},
        "Introducing yourself":{title:"Verb to be: am, is, are",slides:[
          ["ما الفعل؟","الفعل كلمة تعبّر عن فعل أو حدث أو حالة. أمثلة: <b dir='ltr'>eat</b> = يأكل، <b dir='ltr'>play</b> = يلعب، <b dir='ltr'>sleep</b> = ينام. وهناك أفعال تربط الاسم أو الضمير بمعلومة تصفه."],
          ["ما وظيفة الفعل Be؟","نستخدم <b dir='ltr'>be</b> للتعريف بالشخص وذكر صفته أو حالته أو مكانه. في المضارع يتغير شكله إلى <b dir='ltr'>am</b> و<b dir='ltr'>is</b> و<b dir='ltr'>are</b>. اختيار الفعل يعتمد على الفاعل."],
          ["متى نستخدم AM؟","نستخدم <b dir='ltr'>am</b> مع <b dir='ltr'>I</b> فقط، للتعريف بالنفس أو وصف الحالة أو المكان.<div class='grammar-example'><p dir='ltr'>I am a student.</p><small>أنا طالب.</small></div><div class='grammar-example'><p dir='ltr'>I am happy.</p><small>أنا سعيد.</small></div><div class='grammar-example'><p dir='ltr'>I am in Dammam.</p><small>أنا في الدمام.</small></div>"],
          ["متى نستخدم IS؟","نستخدم <b dir='ltr'>is</b> مع <b dir='ltr'>he</b> و<b dir='ltr'>she</b> و<b dir='ltr'>it</b>، وكذلك مع اسم شخص واحد أو شيء واحد.<div class='grammar-example'><p dir='ltr'>He is tall.</p><small>هو طويل.</small></div><div class='grammar-example'><p dir='ltr'>She is a teacher.</p><small>هي معلمة.</small></div><div class='grammar-example'><p dir='ltr'>The book is new.</p><small>الكتاب جديد.</small></div>"],
          ["متى نستخدم ARE؟","نستخدم <b dir='ltr'>are</b> مع <b dir='ltr'>you</b> و<b dir='ltr'>we</b> و<b dir='ltr'>they</b>، ومع الأسماء التي تدل على أكثر من واحد.<div class='grammar-example'><p dir='ltr'>You are kind.</p><small>أنت لطيف.</small></div><div class='grammar-example'><p dir='ltr'>We are friends.</p><small>نحن أصدقاء.</small></div><div class='grammar-example'><p dir='ltr'>The boys are happy.</p><small>الأولاد سعداء.</small></div>"],
          ["قارن وتذكّر","<div class='grammar-rule-grid'><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>I</span><span class='grammar-verb-tile' dir='ltr'>am</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>he</span><span class='grammar-verb-tile' dir='ltr'>is</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>she</span><span class='grammar-verb-tile' dir='ltr'>is</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>it</span><span class='grammar-verb-tile' dir='ltr'>is</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>you</span><span class='grammar-verb-tile' dir='ltr'>are</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>we</span><span class='grammar-verb-tile' dir='ltr'>are</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>they</span><span class='grammar-verb-tile' dir='ltr'>are</span></div></div><p>حدّد الفاعل أولًا، ثم اختر الفعل الذي يناسبه.</p>"],
          ["مثال محلول","<h3 dir='ltr'>My name ___ Amer.</h3><p>الإجابة: <b dir='ltr'>is</b>.</p><p>السبب: <b dir='ltr'>My name</b> مفرد؛ لذلك نستخدم <b dir='ltr'>is</b>.</p><div class='grammar-example'><p dir='ltr'>My name is Amer.</p><small>اسمي عامر.</small></div>","My name is Amer."]
        ],drills:[
          ["I ___ from Saudi Arabia.",["am","is","are"],"am","نستخدم am مع I فقط."],
          ["My sister ___ twelve years old.",["am","is","are"],"is","My sister اسم مفرد، ولذلك نستخدم is."],
          ["You ___ a good student.",["am","is","are"],"are","نستخدم are مع you."],
          ["The cats ___ hungry.",["am","is","are"],"are","Cats جمع، ولذلك نستخدم are."],
          ["Ahmed and I ___ friends.",["am","is","are"],"are","Ahmed and I تعني we؛ لذلك نستخدم are."],
          ["The classroom ___ clean.",["am","is","are"],"is","The classroom مفرد؛ لذلك نستخدم is."]
        ]},
        "Classroom objects and a/an":{title:"A or An: choosing the correct article",slides:[
          ["القاعدة أولًا: متى نستخدم A و AN؟","نستخدم <b dir='ltr'>a</b> أو <b dir='ltr'>an</b> قبل اسم مفرد معدود عندما نتحدث عنه بصورة عامة أو نذكره لأول مرة. الاختيار يعتمد على <b>الصوت الأول</b> في الكلمة التالية، وليس على الحرف المكتوب فقط."],
          ["متى نستخدم A؟","نستخدم <b dir='ltr'>a</b> قبل الكلمة التي تبدأ بصوت ساكن.<div class='grammar-example'><p dir='ltr'>a book</p><small>كتاب</small></div><div class='grammar-example'><p dir='ltr'>a pencil</p><small>قلم رصاص</small></div><div class='grammar-example'><p dir='ltr'>a ruler</p><small>مسطرة</small></div>"],
          ["متى نستخدم AN؟","نستخدم <b dir='ltr'>an</b> قبل الكلمة التي تبدأ بصوت متحرك، مثل أصوات a, e, i, o, u.<div class='grammar-example'><p dir='ltr'>an apple</p><small>تفاحة</small></div><div class='grammar-example'><p dir='ltr'>an eraser</p><small>ممحاة</small></div><div class='grammar-example'><p dir='ltr'>an orange</p><small>برتقالة</small></div>"],
          ["انتبه: العبرة بالصوت","نختار الأداة بحسب النطق لا شكل الحرف. نقول <b dir='ltr'>an hour</b> لأن h لا تُنطق في هذه الكلمة، ونقول <b dir='ltr'>a university</b> لأن بدايتها تُنطق بصوت يشبه (يـ)."],
          ["مثال محلول","<h3 dir='ltr'>I have ___ apple.</h3><p>الإجابة: <b dir='ltr'>an</b>.</p><p>السبب: كلمة <b dir='ltr'>apple</b> تبدأ بصوت متحرك.</p><div class='grammar-example'><p dir='ltr'>I have an apple.</p><small>لدي تفاحة.</small></div>"],
          ["تذكّر قبل الإجابة","<div class='grammar-rule-grid'><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>a</span><span class='grammar-verb-tile'>صوت ساكن</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>an</span><span class='grammar-verb-tile'>صوت متحرك</span></div></div><p>يأتي بعدهما اسم مفرد معدود، مثل <b dir='ltr'>a desk</b> و<b dir='ltr'>an egg</b>.</p>"]
        ],drills:[
          ["I have ___ book.",["a","an"],"a","كلمة book تبدأ بصوت ساكن؛ لذلك نستخدم a."],
          ["She eats ___ apple.",["a","an"],"an","كلمة apple تبدأ بصوت متحرك؛ لذلك نستخدم an."],
          ["This is ___ pencil.",["a","an"],"a","كلمة pencil تبدأ بصوت ساكن؛ لذلك نستخدم a."],
          ["He has ___ orange.",["a","an"],"an","كلمة orange تبدأ بصوت متحرك؛ لذلك نستخدم an."],
          ["It is ___ eraser.",["a","an"],"an","كلمة eraser تبدأ بصوت متحرك؛ لذلك نستخدم an."],
          ["She studies at ___ university.",["a","an"],"a","university تبدأ بصوت /y/ الساكن؛ لذلك نستخدم a."]
        ]},
        
        "Family and possessive adjectives":{title:"Possessive adjectives",slides:[["ما صفات الملكية؟","كلمات نستخدمها قبل الاسم لتوضيح صاحبه: my, your, his, her, our, their."],["احفظ كل ضمير مع صفته","I → my، you → your، he → his، she → her، we → our، they → their."],["أمثلة في جمل","<div class='grammar-example'><p dir='ltr'>This is my book.</p><small>هذا كتابي.</small></div><div class='grammar-example'><p dir='ltr'>Sara loves her family.</p><small>سارة تحب أسرتها.</small></div>"],["انتبه إلى موضعها","تأتي صفة الملكية قبل الاسم مباشرة: my brother. لا نقول the my brother أو a my brother."],["مثال محلول","<h3 dir='ltr'>Ali has a sister. ___ sister is ten.</h3><p>الإجابة: <b dir='ltr'>His</b>.</p><p>لأننا نتحدث عن أخت علي.</p>","His sister is ten."]],drills:[["I love ___ family.",["my","his"],"my","المتحدث يتحدث عن أسرته."],["Sara loves ___ mother.",["her","his"],"her","Sara مؤنث؛ نستخدم her."],["We live with ___ parents.",["our","their"],"our","We تقابلها our."],["The boys have ___ books.",["their","his"],"their","The boys جمع؛ نستخدم their."],["Ahmed is here. ___ father is a teacher.",["His","Her"],"His","Ahmed اسم مذكر."],["Choose the correct phrase.",["my brother","the my brother"],"my brother","لا نضع the قبل صفة الملكية."]]},
        "Daily routines and present simple":{title:"Present simple: daily routines",slides:[
          ["القاعدة أولًا: متى نستخدم المضارع البسيط؟","نستخدم <b dir='ltr'>Present Simple</b> للحديث عن العادات والروتين والحقائق المتكررة. كلمات مثل <b dir='ltr'>every day</b> و<b dir='ltr'>usually</b> و<b dir='ltr'>often</b> تساعدنا على معرفة أن الحديث عن عادة."],
          ["مع I وYou وWe وThey","نستخدم الفعل في صورته الأساسية دون إضافة <b dir='ltr'>s</b>: <div class='grammar-example'><p dir='ltr'>I wake up at six.</p><small>أستيقظ الساعة السادسة.</small></div><div class='grammar-example'><p dir='ltr'>They play after school.</p><small>هم يلعبون بعد المدرسة.</small></div>"],
          ["مع He وShe وIt","نضيف غالبًا <b dir='ltr'>s</b> إلى الفعل: <b dir='ltr'>He plays</b>. ونضيف <b dir='ltr'>es</b> مع أفعال مثل <b dir='ltr'>go → goes</b> و<b dir='ltr'>watch → watches</b>. وإذا انتهى الفعل بحرف ساكن ثم y نحولها إلى <b dir='ltr'>ies</b>: <b dir='ltr'>study → studies</b>."],
          ["النفي: Don't وDoesn't","نستخدم <b dir='ltr'>don't</b> مع I/you/we/they، و<b dir='ltr'>doesn't</b> مع he/she/it. بعدهما يعود الفعل إلى صورته الأساسية: <div class='grammar-example'><p dir='ltr'>I don't sleep late.</p><small>لا أنام متأخرًا.</small></div><div class='grammar-example'><p dir='ltr'>He doesn't play tennis.</p><small>هو لا يلعب التنس.</small></div>"],
          ["السؤال: Do وDoes","نبدأ السؤال بـ<b dir='ltr'>Do</b> مع I/you/we/they، وبـ<b dir='ltr'>Does</b> مع he/she/it. وبعد الفاعل نستخدم الفعل الأساسي: <div class='grammar-example'><p dir='ltr'>Do you study every day?</p><small>هل تدرس كل يوم؟</small></div><div class='grammar-example'><p dir='ltr'>Does she walk to school?</p><small>هل تذهب إلى المدرسة مشيًا؟</small></div>"],
          ["مثال محلول ثم تذكّر","<h3 dir='ltr'>Amer ___ breakfast before school.</h3><p>الإجابة: <b dir='ltr'>eats</b>.</p><p>السبب: <b dir='ltr'>Amer</b> شخص واحد (he)، لذلك نضيف <b dir='ltr'>s</b> إلى الفعل.</p><div class='grammar-rule-grid'><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>I / we / they</span><span class='grammar-verb-tile' dir='ltr'>eat</span></div><div class='grammar-rule-row'><span class='grammar-subject-tile' dir='ltr'>he / she</span><span class='grammar-verb-tile' dir='ltr'>eats</span></div></div>"]
        ],drills:[
          ["I ___ up at six every day.",["wake","wakes","waking"],"wake","مع I نستخدم الفعل الأساسي دون s."],
          ["My brother ___ to school by bus.",["go","goes","going"],"goes","My brother مفرد ويقابل he؛ لذلك نستخدم goes."],
          ["She ___ English after lunch.",["study","studies","studying"],"studies","ينتهي study بحرف ساكن ثم y؛ فنحوّل y إلى ies."],
          ["They ___ football after school.",["play","plays","playing"],"play","مع they نستخدم الفعل الأساسي."],
          ["He doesn't ___ late.",["sleep","sleeps","sleeping"],"sleep","بعد doesn't نستخدم الفعل الأساسي دون s."],
          ["___ Amer eat breakfast every day?",["Do","Does","Is"],"Does","نستخدم Does مع Amer لأنه مفرد، ثم يأتي الفعل الأساسي eat."]
        ]},
        "Past continuous and interruptions":{title:"Past continuous and interruptions",slides:[["متى نستخدم الماضي المستمر؟","نستخدمه لوصف حدث كان جاريًا في وقت محدد في الماضي، أو لتقديم خلفية لحدث آخر."],["صيغة الماضي المستمر","was / were + verb-ing. نستخدم was مع I وhe وshe وit، وwere مع you وwe وthey."],["النفي والسؤال","للنفي نضيف not بعد was/were: He was not sleeping. وللسؤال نقدم was/were: Were they waiting?"],["while و when","غالبًا تأتي while قبل الحدث المستمر، وwhen قبل الحدث القصير الذي وقع أثناءه: While I was walking, it started to rain."],["كيف نميز الحدثين؟","الماضي المستمر يصف ما كان جاريًا، والماضي البسيط يصف الحدث الذي وقع أو قاطع ذلك الاستمرار."],["مثال محلول","<h3 dir='ltr'>While Sara ___ (study), the lights went out.</h3><p>الإجابة: <b dir='ltr'>was studying</b>.</p><p>الدراسة حدث مستمر، وSara مفرد؛ لذلك نستخدم was + studying.</p>","While Sara was studying, the lights went out."]],drills:[["I ___ watching TV at 9 p.m.",["was","were"],"was","نستخدم was مع I."],["They ___ playing football.",["was","were"],"were","نستخدم were مع they."],["She was ___ dinner when I called.",["cook","cooking"],"cooking","بعد was نستخدم الفعل مع ing."],["While we were studying, the bell ___.",["rang","was ringing"],"rang","رن الجرس حدث قصير قطع المذاكرة المستمرة."],["___ I was walking, I saw my friend.",["While","When"],"While","while تقدم الحدث المستمر."],["He ___ sleeping when the phone rang.",["was","were"],"was","نستخدم was مع he."]]},
"Future forms and plans":{title:"Future forms: will, going to, and present continuous",slides:[
          ["القاعدة أولًا: كيف نتحدث عن المستقبل؟","لدينا ثلاث صيغ شائعة: <b dir='ltr'>will + base verb</b> للتوقع أو القرار اللحظي، و<b dir='ltr'>am/is/are going to + base verb</b> للنية أو الخطة والدليل الحالي، و<b dir='ltr'>am/is/are + verb-ing</b> لترتيب مستقبلي مؤكد."],
          ["متى نستخدم WILL؟","نستخدم <b dir='ltr'>will</b> للتوقع أو الرأي عن المستقبل، وللقرار الذي نتخذه لحظة الكلام. بعدها يأتي الفعل في صورته الأساسية دون to.<div class='grammar-example'><p dir='ltr'>I think our team will win.</p><small>أعتقد أن فريقنا سيفوز.</small></div><div class='grammar-example'><p dir='ltr'>The phone is ringing. I'll answer it.</p><small>الهاتف يرن. سأجيب.</small></div>"],
          ["متى نستخدم GOING TO؟","نستخدم <b dir='ltr'>am / is / are going to + base verb</b> للتعبير عن نية أو خطة قررناها مسبقًا، أو توقع تدعمه علامة واضحة الآن.<div class='grammar-example'><p dir='ltr'>We are going to study tonight.</p><small>نحن ننوي المذاكرة الليلة.</small></div><div class='grammar-example'><p dir='ltr'>Look at those clouds. It is going to rain.</p><small>انظر إلى تلك الغيوم؛ يبدو أنها ستمطر.</small></div>"],
          ["متى نستخدم المضارع المستمر للمستقبل؟","نستخدم <b dir='ltr'>am / is / are + verb-ing</b> عندما نتحدث عن ترتيب مستقبلي محدد، غالبًا تم الاتفاق عليه أو حُدد موعده.<div class='grammar-example'><p dir='ltr'>I'm meeting my teacher at 4 p.m.</p><small>سأقابل معلمي الساعة الرابعة؛ هذا موعد مرتب.</small></div>"],
          ["قارن بين الصيغ الثلاث","<div class='grammar-example'><p dir='ltr'>I think it will be useful.</p><small>توقع أو رأي.</small></div><div class='grammar-example'><p dir='ltr'>I'm going to learn coding.</p><small>نية أو خطة.</small></div><div class='grammar-example'><p dir='ltr'>I'm seeing the dentist tomorrow.</p><small>موعد مرتب.</small></div><p>انتبه إلى معنى الجملة والسياق، ولا تعتمد على كلمة زمنية وحدها.</p>"],
          ["مثال محلول","<h3 dir='ltr'>We have already booked the tickets. We ___ travel on Friday.</h3><p>الإجابة: <b dir='ltr'>are going to</b>.</p><p>السبب: حجز التذاكر يدل على خطة ونيّة سابقة.</p><div class='grammar-example'><p dir='ltr'>We are going to travel on Friday.</p><small>سنَسافر يوم الجمعة وفق خطة سابقة.</small></div>"]
        ],drills:[
          ["I think our school team ___ win the match.",["will","is going to","are"],"will","نستخدم will للتوقع أو الرأي الذي نعبّر عنه."],
          ["Look at the dark clouds! It ___ rain.",["will","is going to","are going"],"is going to","هناك دليل واضح الآن، وهو الغيوم الداكنة؛ لذلك نستخدم is going to."],
          ["We ___ our cousins at 6 p.m. tomorrow. The visit is arranged.",["are visiting","will visiting","visit"],"are visiting","الموعد مرتب ومحدد؛ نستخدم المضارع المستمر للمستقبل."],
          ["She has decided to learn French. She ___ take lessons.",["is going to","will to","are going to"],"is going to","هذا قرار ونية اتخذتهما مسبقًا؛ الصيغة is going to."],
          ["The doorbell is ringing. I ___ open the door.",["am going to","will","am opening"],"will","هذا قرار لحظي نتخذه الآن؛ نستخدم will."],
          ["They ___ the science fair next Thursday. Their presentation time is confirmed.",["are presenting","will presenting","is presenting"],"are presenting","وقت العرض مؤكد ومرتب؛ نستخدم are + verb-ing مع they."]
        ]},
        "Present perfect vs. past simple":{title:"Present perfect and past simple",slides:[
          ["لماذا نحتاج إلى زمنين؟","قد نتحدث عن تجربة حدثت في حياتنا دون ذكر وقتها، وقد نتحدث عن حدث وقع في وقت محدد وانتهى. نميّز بين الحالتين باستخدام <b dir='ltr'>present perfect</b> و<b dir='ltr'>past simple</b>."],
          ["Present perfect: الصيغة","يتكون من <b dir='ltr'>have / has + past participle (V3)</b>. نستخدم <b dir='ltr'>have</b> مع I وyou وwe وthey، و<b dir='ltr'>has</b> مع he وshe وit.<div class='grammar-example'><p dir='ltr'>I have finished.</p><small>لقد انتهيت.</small></div><div class='grammar-example'><p dir='ltr'>She has finished.</p><small>لقد انتهت.</small></div>"],
          ["متى نستخدم Present perfect؟","للتحدث عن تجربة أو نتيجة لها صلة بالحاضر، أو شيء بدأ في الماضي وما زال مستمرًا. لا نحدد معه عادةً وقتًا ماضيًا منتهيًا مثل yesterday أو in 2022.<div class='grammar-example'><p dir='ltr'>I have visited London.</p><small>سبق أن زرت لندن.</small></div><div class='grammar-example'><p dir='ltr'>She has lived here since 2021.</p><small>هي تعيش هنا منذ 2021 وما زالت.</small></div>"],
          ["Past simple: الصيغة","نستخدم التصريف الثاني <b dir='ltr'>V2</b>. الأفعال المنتظمة غالبًا نضيف لها <b dir='ltr'>-ed</b>، وغير المنتظمة لها أشكال خاصة مثل <b dir='ltr'>go → went</b> و<b dir='ltr'>see → saw</b>.<div class='grammar-example'><p dir='ltr'>I visited London.</p><small>زرت لندن.</small></div>"],
          ["متى نستخدم Past simple؟","لحدث وقع في الماضي وانتهى، خصوصًا عندما نحدد وقتًا مثل <b dir='ltr'>yesterday</b> أو <b dir='ltr'>last week</b> أو <b dir='ltr'>in 2022</b>.<div class='grammar-example'><p dir='ltr'>I visited London in 2022.</p><small>زرت لندن في عام 2022.</small></div>"],
          ["قارن بين الزمنين","<div class='grammar-example'><p dir='ltr'>I have read this book.</p><small>قرأت هذا الكتاب من قبل؛ التجربة مهمة الآن ولا نحدد وقتًا منتهيًا.</small></div><div class='grammar-example'><p dir='ltr'>I read this book last week.</p><small>قرأت هذا الكتاب الأسبوع الماضي؛ الوقت محدد ومنتهٍ.</small></div><p><b dir='ltr'>since / for / already / yet</b> شائعة مع present perfect، بينما yesterday وlast week وin 2022 تشير غالبًا إلى past simple.</p>"],
          ["مثال محلول","<h3 dir='ltr'>I ___ my English book yesterday.</h3><p>الإجابة: <b dir='ltr'>read</b> (past simple).</p><p>السبب: <b dir='ltr'>yesterday</b> تحدد وقتًا ماضيًا انتهى.</p><div class='grammar-example'><p dir='ltr'>I read my English book yesterday.</p><small>قرأت كتابي الإنجليزي أمس.</small></div>","I read my English book yesterday."]
        ],drills:[
          ["She ___ finished her homework.",["has","have"],"has","نستخدم has مع She."],
          ["We have ___ this film before.",["see","seen"],"seen","بعد have نستخدم التصريف الثالث V3؛ والتصريف الثالث من see هو seen."],
          ["They ___ to London in 2022.",["went","have gone"],"went","in 2022 وقت ماضٍ محدد ومنتهٍ."],
          ["I have lived here ___ 2021.",["since","yesterday"],"since","since تحدد نقطة بداية زمنية مستمرة حتى الآن."],
          ["He has not called me ___.",["yet","last week"],"yet","yet شائعة في النفي مع present perfect وتعني حتى الآن."],
          ["Which sentence describes a finished time?",["I have visited London.","I visited London last year."],"I visited London last year.","last year وقت ماضٍ محدد ومنتهٍ؛ نستخدم past simple."]
        ]}
      };
      const set=sets[lesson.title] || (Array.isArray(lesson.grammarSlides) && lesson.grammarSlides.length ? {title:lesson.title,slides:lesson.grammarSlides,drills:(Array.isArray(lesson.grammarQuestions)?lesson.grammarQuestions:[]).map(q=>[q.prompt,q.options,q.answer,q.explanation||lesson.grammar])} : (Array.isArray(lesson.grammarQuestions) && lesson.grammarQuestions.length ? {title:lesson.title,slides:[[lesson.title,`<p>${escapeHtml(lesson.grammar)}</p><p class="station-tip">اقرأ القاعدة، ثم أكمل التدريبات التطبيقية.</p>`]],drills:lesson.grammarQuestions.map(q=>[q.prompt,q.options,q.answer,q.explanation||lesson.grammar])} : null));
      if(set){const n=set.slides.length,di=grammarSlideIndex-n,isDrill=di>=0,d=isDrill?set.drills[di]:null,total=n+set.drills.length,slide=isDrill?null:set.slides[grammarSlideIndex];var grammarCorrectAnswer=isDrill?d[2]:null,grammarExplanation=isDrill?d[3]:"",grammarExampleToRead=slide?.[2]||"",grammarTotalSlides=total;
        body=`<div class="grammar-learning-card grammar-slide-card"><div class="grammar-slide-meta"><span>الشريحة ${grammarSlideIndex+1} من ${total}</span><span>${isDrill?"تدرب بنفسك":"افهم القاعدة"}</span></div><div class="grammar-slide-progress"><i style="width:${((grammarSlideIndex+1)/total)*100}%"></i></div><section class="grammar-slide-content">${isDrill?`<span class="grammar-kicker">تدريب ${di+1} من ${set.drills.length}</span><h3 dir="ltr">${escapeHtml(d[0])}</h3><div class="grammar-options">${d[1].map(o=>`<button type="button" class="grammar-option" data-answer="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join("")}</div><div id="grammar-feedback" aria-live="polite"></div>`:`<span class="grammar-kicker">${escapeHtml(set.title)}</span><h3>${escapeHtml(slide[0])}</h3><div class="grammar-slide-explanation">${slide[1]}</div>${slide[2]?`<button type="button" id="grammar-say-example" class="learning-listen">🔊 استمع إلى المثال</button>`:""}`}</section><div class="grammar-slide-controls"><button type="button" id="grammar-slide-prev" class="learning-secondary" ${grammarSlideIndex===0?"disabled":""}>السابق</button><button type="button" id="grammar-slide-next" class="learning-complete" ${isDrill?"disabled":""}>${grammarSlideIndex===total-1?"إنهاء القاعدة ✓":"التالي ←"}</button></div></div>`;
      }else{body=`<div class="grammar-learning-card"><p>${escapeHtml(lesson.grammar)}</p><p class="station-tip">لم تُجهز هذه القاعدة بعد بشرائح وأمثلة وتدريبات معتمدة؛ لذلك لن تُحتسب مكتملة.</p></div>`;var grammarCorrectAnswer=null,grammarExplanation="",grammarExampleToRead="",grammarTotalSlides=0;}
    } else if (station.kind === "reading") {
      const questions=Array.isArray(lesson.readingQuestions)?lesson.readingQuestions:[];
      if(readingIndex<0){
        body=`<div class="station-content comprehension-station"><div class="comprehension-passage"><span>اقرأ النص كاملًا</span><p class="learning-english station-reading" dir="ltr">${escapeHtml(lesson.reading||"")}</p></div><p class="station-tip">اقرأ النص بهدوء، ثم انتقل إلى أسئلة الفهم واحدًا بعد الآخر.</p><button type="button" id="reading-begin" class="learning-complete" ${questions.length?"":"disabled"}>ابدأ أسئلة الفهم ←</button>${questions.length?"":'<p class="station-tip">لا توجد أسئلة معتمدة لهذا النص بعد.</p>'}</div>`;
      }else if(readingIndex>=questions.length){
        body=`<div class="station-content comprehension-station"><h3 class="grammar-correct">أكملت الفهم القرائي ✓</h3><p>أجبت عن جميع أسئلة النص.</p><button type="button" id="reading-finish" class="learning-complete">العودة إلى المحطات</button></div>`;
      }else{
        const q=questions[readingIndex];
        body=`<div class="station-content comprehension-station"><div class="comprehension-passage"><span>النص المرجعي</span><p class="learning-english station-reading" dir="ltr">${escapeHtml(lesson.reading||"")}</p></div><div class="comprehension-questions"><div class="grammar-slide-meta"><span>سؤال ${readingIndex+1} من ${questions.length}</span><span>الفهم القرائي</span></div><h3>${escapeHtml(q.prompt)}</h3><div class="comprehension-choice-list">${shuffledOptions(q.options, lesson.title + "|reading|" + readingIndex).map(option=>`<button type="button" class="comprehension-choice" data-reading-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}</div><p id="reading-feedback" aria-live="polite"></p><button type="button" id="reading-question-next" class="learning-complete" hidden>السؤال التالي ←</button></div></div>`;
      }
    } else if (station.kind === "listening") {
      const questions=Array.isArray(lesson.listeningQuestions)?lesson.listeningQuestions:[];
      if(!listeningReady){
        body=`<div class="station-content listening-station"><div class="listening-instructions"><strong>🎧 استمع ثم أجب</strong><p>استمع إلى المقطع كاملًا. لن يظهر سؤال الفهم إلا بعد انتهاء الاستماع.</p></div><div class="vocab-audio-actions"><button type="button" id="station-listen" class="learning-listen">🔊 استمع بالسرعة الطبيعية</button><button type="button" id="station-listen-slow" class="learning-secondary">🐢 استمع ببطء</button></div><p class="station-tip">يمكنك إعادة الاستماع قبل الإجابة.</p></div>`;
      }else if(!questions.length){
        body=`<div class="station-content"><p class="station-tip">لا توجد أسئلة فهم سماعي معتمدة لهذا الدرس بعد؛ لن تُحتسب المحطة مكتملة.</p></div>`;
      }else if(listeningQuestionIndex>=questions.length){
        body=`<div class="station-content"><h3 class="grammar-correct">أكملت الفهم السماعي ✓</h3><p>استمعت إلى المقطع وأجبت عن جميع الأسئلة.</p><button type="button" id="listening-finish" class="learning-complete">العودة إلى المحطات</button><details class="listening-transcript"><summary>راجع نص الاستماع</summary><p class="learning-english" dir="ltr">${escapeHtml(lesson.listening||"")}</p></details></div>`;
      }else{
        const q=questions[listeningQuestionIndex];
        body=`<div class="station-content listening-station"><div class="listening-instructions"><strong>🎧 سؤال الفهم السماعي</strong><p>استمع إلى المقطع ثم أجب اعتمادًا على ما سمعت.</p><button type="button" id="station-listen-again" class="learning-secondary">🔊 أعد الاستماع</button></div><div class="comprehension-questions"><div class="grammar-slide-meta"><span>سؤال ${listeningQuestionIndex+1} من ${questions.length}</span><span>Listening</span></div><h3>${escapeHtml(q.prompt)}</h3><div class="comprehension-choice-list">${shuffledOptions(q.options, lesson.title + "|listening|" + listeningQuestionIndex).map(option=>`<button type="button" class="comprehension-choice" data-listening-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}</div><p id="listening-feedback" aria-live="polite"></p><button type="button" id="listening-question-next" class="learning-complete" hidden>السؤال التالي ←</button></div><details class="listening-transcript"><summary>أظهر النص بعد المحاولة</summary><p class="learning-english" dir="ltr">${escapeHtml(lesson.listening||"")}</p></details></div>`;
      }
    } else if (station.kind === "speaking") {
      const repeatLines = Array.isArray(lesson.speakingLines) ? lesson.speakingLines : [];
      const repeatContent = repeatLines.length
        ? `<div class="production-prompt">استمع إلى كل جملة، ثم كررها بصوت واضح. حاول تقليد النطق والإيقاع.</div><div class="pronunciation-lines">${repeatLines.map((line,i)=>`<div class="pronunciation-line"><p dir="ltr">${escapeHtml(line)}</p><button type="button" class="learning-listen" data-speak-line="${i}">🔊 استمع</button><label><input type="checkbox"> كررتها بصوتي</label></div>`).join("")}</div>`
        : `<p class="station-tip">لم تُعتمد جمل نطق خاصة بهذا الدرس بعد. نفّذ مهمة التحدث أعلاه، ولن نعرض جملًا عامة مكررة بدلًا منها.</p>`;
      body = `<div class="station-content production-station"><p>${escapeHtml(lesson.speak)}</p>${repeatContent}<p class="station-tip">هذا تدريب نطق وتكرار صوتي باستخدام صوت الجهاز. لا نسجل صوت الطالب ولا ندّعي تقييم نطقه آليًا.</p></div>`;
    } else if (station.kind === "writing") {
      let tasks=[];
      if(plan.level==="A1"&&lesson.title==="Introducing yourself")tasks=[{words:["name","My","is","Amer","."],answer:"My name is Amer.",translation:"اسمي عامر."},{words:["live","I","in","Dammam","."],answer:"I live in Dammam.",translation:"أنا أعيش في الدمام."},{words:["student","a","am","I","."],answer:"I am a student.",translation:"أنا طالب."}];
      else if(plan.level==="B1"&&lesson.title==="Present perfect vs. past simple")tasks=[{words:["have","I","a","new","method","tried","."],answer:"I have tried a new method.",translation:"تحدث عن تجربة دون تحديد وقت ماضٍ منتهٍ."},{words:["yesterday","started","I","a","new","routine","."],answer:"I started a new routine yesterday.",translation:"استخدم الماضي البسيط مع وقت ماضٍ محدد."},{words:["since","has","She","September","practised","."],answer:"She has practised since September.",translation:"استخدم since لنقطة بداية استمر أثرها حتى الآن."},{words:["yet","hasn't","She","reached","her","goal","."],answer:"She hasn't reached her goal yet.",translation:"اكتب جملة منفية باستخدام present perfect وyet."}];
      if(tasks.length){const task=tasks[writingTaskIndex];body=`<div class="station-content production-station writing-order-station"><span class="grammar-kicker">رتّب الكلمات · ${writingTaskIndex+1} من ${tasks.length}</span><p>${escapeHtml(task.translation)}</p><div class="writing-order-help">اضغط على الكلمة في الأعلى لتنزل إلى الإجابة. وللتراجع أو التعديل، اضغط على الكلمة في الأسفل فترجع إلى الأعلى.</div><div class="word-bank" id="writing-word-bank">${task.words.map((word,i)=>({word,i})).sort(()=>Math.random()-0.5).map(token=>`<button type="button" class="draggable-word" data-token-id="${token.i}" data-word="${escapeHtml(token.word)}">${escapeHtml(token.word)}</button>`).join("")}</div><div class="word-drop-zone" id="writing-drop-zone"><span>ستظهر الكلمات التي اخترتها هنا</span></div><p id="writing-order-feedback" aria-live="polite"></p><textarea id="station-writing-answer" hidden maxlength="5000"></textarea><button type="button" id="writing-next-task" class="learning-complete" hidden>${writingTaskIndex===tasks.length-1?"أنهيت التمرين ✓":"الجملة التالية ←"}</button><button type="button" id="station-save-writing" class="learning-secondary" disabled>حفظ عملي لولي الأمر</button><p id="station-writing-feedback" aria-live="polite"></p><p class="station-tip">يمكنك التراجع وتعديل ترتيبك في أي وقت قبل الانتقال للجملة التالية.</p></div>`;var writingTaskAnswer=task.answer,writingTaskCount=tasks.length;}
      else{body=`<div class="station-content production-station"><p>${escapeHtml(lesson.task)}</p><label for="station-writing-answer">مساحة الكتابة</label><textarea id="station-writing-answer" rows="6" maxlength="5000" placeholder="اكتب إجابتك هنا..."></textarea><button type="button" id="station-save-writing" class="learning-complete">حفظ كتابتي لولي الأمر</button><p id="station-writing-feedback" aria-live="polite"></p><p class="station-tip">أرسل إجابتك بعد إكمال المطلوب؛ سيظهر آخر عمل محفوظ في لوحة ولي الأمر.</p></div>`;var writingTaskAnswer=null,writingTaskCount=0;}
    } else if (station.kind === "quiz") {
      activeQuestions = Array.isArray(lesson.reviewQuestions) ? lesson.reviewQuestions : [];
      body = activeQuestions.length ? `<div class="station-quiz"><p>اختبار مراجعة مبني على محتوى هذا الدرس ومفاتيح إجابة معتمدة. تحتاج إلى 80% على الأقل لاجتيازه.</p>${activeQuestions.map((q,i)=>`
        <fieldset class="station-question"><legend>${i+1}. ${escapeHtml(q.prompt)}</legend>${shuffledOptions(q.options, lesson.title + "|review|" + i).map(option=>`<label><input type="radio" name="station-q-${i}" value="${escapeHtml(option)}"> ${escapeHtml(option)}</label>`).join("")}</fieldset>`).join("")}<button type="button" id="station-submit-quiz" class="learning-complete">تصحيح الاختبار</button><div id="station-quiz-result" class="station-quiz-result" aria-live="polite"></div></div>` : `<div class="station-content"><h3>اختبار المراجعة قيد الإعداد</h3><p>لم تُعتمد أسئلة هذا اليوم ومفاتيحها بعد. لن نضع اختبارًا تخمينيًا أو نسجل إتقانًا دون تحقق علمي.</p></div>`;
    } else {
      const customContent = lesson.stationContent?.[station.kind] || {};
      body = `<div class="station-content"><h3>${escapeHtml(station.label || station.name)}</h3><p>${escapeHtml(customContent.description || station.description || "هذه محطة إضافية قابلة للتخصيص. سيُضاف محتواها وأنشطتها بعد اعتماد أهدافها التعليمية.")}</p></div>`;
    }
    stationHost.classList.add("station-fullscreen");
    stationHost.innerHTML = `
      <div class="station-fullscreen-top"><span>EA ENGLISH ACADEMY · ${station.label}</span><button type="button" id="station-exit" class="learning-secondary">كل المحطات ☷</button></div>
      <div class="station-progress"><span>المحطة ${stationIndex+1} من ${stations.length}</span><strong>${station.name}</strong><small>${station.time}</small></div>
      <div class="station-track station-track-selectable">${stations.map((item,i)=>`<button type="button" data-jump-station="${i}" class="${i===stationIndex?'active':''}" aria-label="انتقل إلى ${item.name}">${item.icon}</button>`).join("")}</div>
      <h4 class="station-title">${station.label}</h4>
      ${body}
      <div class="station-navigation">
        <button type="button" id="station-back" class="learning-secondary">العودة إلى المحطات</button>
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
    const repeatLines = Array.isArray(lesson.speakingLines) ? lesson.speakingLines : [];
    stationHost.querySelectorAll("[data-speak-line]").forEach(button=>button.addEventListener("click",()=>{
      const line = repeatLines[Number(button.dataset.speakLine)];
      if (line) say(line,0.78,"en-US");
    }));
    const speakingChecks=stationHost.querySelectorAll(".pronunciation-line input[type=checkbox]");
    speakingChecks.forEach(()=>{});
    if(speakingChecks.length) speakingChecks.forEach(check=>check.addEventListener("change",()=>{
      if([...speakingChecks].every(item=>item.checked)) markStationCompleted(lesson,"speaking");
    }));
    const grammarSay=document.getElementById("grammar-say-example");if(grammarSay)grammarSay.addEventListener("click",()=>say(grammarExampleToRead||"",0.82,"en-US"));
    stationHost.querySelectorAll(".grammar-option").forEach(option=>option.addEventListener("click",()=>{const feedback=document.getElementById("grammar-feedback");if(!feedback||!grammarCorrectAnswer)return;if(option.dataset.answer===grammarCorrectAnswer){stationHost.querySelectorAll(".grammar-option").forEach(btn=>{btn.disabled=true;btn.classList.toggle("correct",btn===option);});feedback.innerHTML='<p class="grammar-correct">إجابة صحيحة! أحسنت.</p><p>'+escapeHtml(grammarExplanation)+'</p>';grammarAnswered=true;const n=document.getElementById("grammar-slide-next");if(n)n.disabled=false;if(grammarSlideIndex===(grammarTotalSlides||0)-1)markStationCompleted(lesson,"grammar");}else{feedback.innerHTML='<div class="grammar-error-reminder"><strong>راجع القاعدة ثم حاول مجددًا</strong>'+escapeHtml(grammarExplanation)+'</div>';option.classList.add("incorrect");}}));
    const gp=document.getElementById("grammar-slide-prev");if(gp)gp.addEventListener("click",()=>{grammarSlideIndex=Math.max(0,grammarSlideIndex-1);renderStation(lesson);});
    const gn=document.getElementById("grammar-slide-next");if(gn)gn.addEventListener("click",()=>{if(grammarSlideIndex<(grammarTotalSlides||0)-1&&(!document.querySelector(".grammar-option")||grammarAnswered)){grammarSlideIndex++;grammarAnswered=false;renderStation(lesson);}else if(grammarSlideIndex===(grammarTotalSlides||0)-1&&grammarAnswered){stationMenuOpen=true;renderStation(lesson);}});
    const sayWord=document.getElementById("vocab-say-word");if(sayWord)sayWord.addEventListener("click",()=>say(vocabItem.word,0.82));
    const saySlow=document.getElementById("vocab-say-slow");if(saySlow)saySlow.addEventListener("click",()=>say(vocabItem.word,0.58));
    const saySentenceEn=document.getElementById("vocab-say-sentence-en");if(saySentenceEn)saySentenceEn.addEventListener("click",()=>say(vocabExample[0],0.82,"en-US"));
    const saySentenceAr=document.getElementById("vocab-say-sentence-ar");if(saySentenceAr)saySentenceAr.addEventListener("click",()=>say(vocabExample[1],0.86,"ar-SA"));
    stationHost.querySelectorAll(".vocab-choice").forEach(choice=>choice.addEventListener("click",()=>{const correct=choice.dataset.choice===vocabItem.meaning,feedback=document.getElementById("vocab-feedback");if(correct){stationHost.querySelectorAll(".vocab-choice").forEach(btn=>{btn.disabled=true;btn.classList.toggle("correct",btn.dataset.choice===vocabItem.meaning);});feedback.textContent="ممتاز! تذكرت المعنى بشكل صحيح 🌟";feedback.className="vocab-correct";const n=document.getElementById("station-word-next");if(n)n.disabled=false;}else{choice.disabled=true;choice.classList.add("incorrect");feedback.textContent="ليست هذه المرة. حاول مرة أخرى.";feedback.className="vocab-try-again";}}));
    const vn=document.getElementById("station-word-next");if(vn)vn.addEventListener("click",()=>{if(vocabStage<2){vocabStage++;renderStation(lesson);}else if(document.querySelector(".vocab-choice.correct")){if(vocabIndex<words.length-1){vocabIndex++;vocabStage=0;renderStation(lesson);}else{markStationCompleted(lesson,"vocabulary");stationMenuOpen=true;renderStation(lesson);}}});
    const vp=document.getElementById("vocab-slide-prev");if(vp)vp.addEventListener("click",()=>{vocabStage=Math.max(0,vocabStage-1);renderStation(lesson);});
    const exitStation=document.getElementById("station-exit");
    if(exitStation) exitStation.addEventListener("click",()=>{stationMenuOpen=true;renderStation(lesson);});
    stationHost.querySelectorAll("[data-jump-station]").forEach(button=>button.addEventListener("click",()=>{
      stationIndex=Number(button.dataset.jumpStation);stationMenuOpen=false;renderStation(lesson);
    }));
    const readingBegin=document.getElementById("reading-begin");
    if(readingBegin)readingBegin.addEventListener("click",()=>{readingIndex=0;renderStation(lesson);});
    const readingFinish=document.getElementById("reading-finish");
    if(readingFinish)readingFinish.addEventListener("click",()=>{stationMenuOpen=true;renderStation(lesson);});
    stationHost.querySelectorAll("[data-reading-answer]").forEach(option=>option.addEventListener("click",()=>{
      const q=lesson.readingQuestions?.[readingIndex],feedback=document.getElementById("reading-feedback");if(!q||!feedback)return;
      if(option.dataset.readingAnswer===q.answer){stationHost.querySelectorAll("[data-reading-answer]").forEach(btn=>{btn.disabled=true;btn.classList.toggle("correct",btn===option);});feedback.textContent="إجابة صحيحة! أحسنت.";feedback.className="grammar-correct";const next=document.getElementById("reading-question-next");if(next)next.hidden=false;}
      else{option.disabled=true;option.classList.add("incorrect");feedback.textContent="ليست الإجابة الصحيحة. أعد قراءة النص وحاول خيارًا آخر.";feedback.className="grammar-try-again";}
    }));
    const readingQuestionNext=document.getElementById("reading-question-next");
    if(readingQuestionNext)readingQuestionNext.addEventListener("click",()=>{readingIndex++;if(readingIndex>=lesson.readingQuestions.length)markStationCompleted(lesson,"reading");renderStation(lesson);});
    const playListening=(rate)=>{if(!("speechSynthesis" in window)){alert("ميزة الصوت غير متاحة في هذا المتصفح.");return;}window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(lesson.listening||"");utterance.lang="en-US";utterance.rate=rate;utterance.onend=()=>{listeningReady=true;renderStation(lesson);};window.speechSynthesis.speak(utterance);};
    const listen=document.getElementById("station-listen");if(listen)listen.addEventListener("click",()=>playListening(0.88));
    const listenSlow=document.getElementById("station-listen-slow");if(listenSlow)listenSlow.addEventListener("click",()=>playListening(0.62));
    const listenAgain=document.getElementById("station-listen-again");if(listenAgain)listenAgain.addEventListener("click",()=>playListening(0.88));
    stationHost.querySelectorAll("[data-listening-answer]").forEach(option=>option.addEventListener("click",()=>{
      const q=lesson.listeningQuestions?.[listeningQuestionIndex],feedback=document.getElementById("listening-feedback");if(!q||!feedback)return;
      if(option.dataset.listeningAnswer===q.answer){stationHost.querySelectorAll("[data-listening-answer]").forEach(btn=>{btn.disabled=true;btn.classList.toggle("correct",btn===option);});feedback.textContent="إجابة صحيحة! فهمت ما سمعته.";feedback.className="grammar-correct";const next=document.getElementById("listening-question-next");if(next)next.hidden=false;}
      else{option.disabled=true;option.classList.add("incorrect");feedback.textContent="حاول مرة أخرى. أعد الاستماع إذا احتجت.";feedback.className="grammar-try-again";}
    }));
    const listeningQuestionNext=document.getElementById("listening-question-next");
    if(listeningQuestionNext)listeningQuestionNext.addEventListener("click",()=>{listeningQuestionIndex++;if(listeningQuestionIndex>=lesson.listeningQuestions.length)markStationCompleted(lesson,"listening");renderStation(lesson);});
    const listeningFinish=document.getElementById("listening-finish");
    if(listeningFinish)listeningFinish.addEventListener("click",()=>{stationMenuOpen=true;renderStation(lesson);});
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
        if (isWriting) await markStationCompleted(lesson,"writing");
      } catch (error) {
        console.error("Student work save failed:", error);
        feedback.textContent = "تعذر الحفظ. تحقق من اتصالك وصلاحيات قاعدة البيانات، ثم أعد المحاولة.";
        feedback.className = "production-error";
      } finally {
        saveButton.disabled = false;
        saveButton.textContent = isWriting ? "حفظ كتابتي لولي الأمر" : "حفظ ملاحظات التحدث";
      }
    }
    const writingBank=document.getElementById("writing-word-bank"),writingZone=document.getElementById("writing-drop-zone"),writingFeedback=document.getElementById("writing-order-feedback"),writingAnswerField=document.getElementById("station-writing-answer"),writingSave=document.getElementById("station-save-writing");
    let orderedWritingWords=[];
    function updateWritingOrder(){if(!writingBank||!writingZone)return;writingBank.querySelectorAll(".draggable-word").forEach(token=>token.hidden=orderedWritingWords.some(item=>item.id===token.dataset.tokenId));writingZone.innerHTML=orderedWritingWords.length?orderedWritingWords.map(item=>`<button type="button" class="ordered-word" data-return-token="${item.id}" dir="ltr">${escapeHtml(item.word)}</button>`).join(""):'<span>ستظهر الكلمات التي اخترتها هنا</span>';const sentence=orderedWritingWords.map(item=>item.word).join(" ").replace(/\s+([.,!?])/g,"$1"),correct=sentence===writingTaskAnswer;if(correct){writingCompletedSentences[writingTaskIndex]=sentence;if(writingAnswerField)writingAnswerField.value=writingCompletedSentences.filter(Boolean).join("\n");writingFeedback.textContent="أحسنت! رتبت الكلمات لتكوين جملة صحيحة. 🌟";writingFeedback.className="grammar-correct";const n=document.getElementById("writing-next-task");if(n)n.hidden=false;if(writingSave)writingSave.disabled=writingCompletedSentences.filter(Boolean).length!==(writingTaskCount||0);if(writingTaskIndex===(writingTaskCount||0)-1)markStationCompleted(lesson,"writing");}else{writingFeedback.textContent=orderedWritingWords.length?"يمكنك متابعة الترتيب أو الضغط على كلمة في الأسفل لإعادتها.":"";writingFeedback.className="grammar-try-again";const n=document.getElementById("writing-next-task");if(n)n.hidden=true;if(writingSave)writingSave.disabled=true;}writingZone.querySelectorAll("[data-return-token]").forEach(btn=>btn.addEventListener("click",()=>{orderedWritingWords=orderedWritingWords.filter(item=>item.id!==btn.dataset.returnToken);updateWritingOrder();}));}
    if(writingBank&&writingZone){writingBank.querySelectorAll(".draggable-word").forEach(token=>token.addEventListener("click",()=>{const id=token.dataset.tokenId;if(!orderedWritingWords.some(item=>item.id===id)){orderedWritingWords.push({id,word:token.dataset.word});updateWritingOrder();}}));updateWritingOrder();}
    const writingNextTask=document.getElementById("writing-next-task");
    if(writingNextTask)writingNextTask.addEventListener("click",()=>{
      if(writingTaskIndex<(writingTaskCount||0)-1){writingTaskIndex++;renderStation(lesson);}
      else {stationMenuOpen=true;renderStation(lesson);}
    });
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
      result.innerHTML=`<div class="quiz-score-panel"><strong>${score}<span> / ${activeQuestions.length}</span></strong><b>${percent}%</b><small>نتيجة الاختبار</small></div>`;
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
          result.insertAdjacentHTML("beforeend",'<p class="quiz-result-message quiz-result-retry">لم تصل بعد إلى 80%. حُفظت إجاباتك لتراجعها، ثم أعد المحاولة.</p>');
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
        markStationCompleted(lesson,"quiz");
        result.insertAdjacentHTML("beforeend",'<p class="quiz-result-message quiz-result-pass">أحسنت! اجتزت الاختبار وحُفظت محاولتك.</p>');
        updateCompletionGate(lesson);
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
    stationIndex = 0; stationMenuOpen = true; vocabIndex = 0; vocabStage = 0; vocabPassedIndices = new Set(); readingIndex = -1; listeningQuestionIndex = 0; listeningReady = false; grammarDrillIndex = 0; grammarSlideIndex = 0; grammarAnswered = false; writingTaskIndex = 0; writingCompletedSentences = []; completedStations = new Set(); visitedStations = new Set();
    const selectedLessonId = "day-" + String(currentIndex + 1).padStart(2, "0");
    assessmentPassed = currentIndex < completed || assessmentSummaries[selectedLessonId]?.passed === true;
    stationStatus.textContent = assessmentPassed ? "هذا اليوم مسجل ضمن إنجازاتك السابقة." : "أكمل المحطات ثم اجتز الاختبار بنسبة 80% على الأقل.";
    renderStation(lesson);
    getDoc(doc(activityCollection, selectedLessonId)).then(snapshot=>{
      if(currentIndex!==Number(selectedLessonId.slice(4))-1)return;
      const data=snapshot.exists()?snapshot.data():{};
      completedStations=new Set(data.stationCompleted||[]);
      visitedStations=new Set(data.stationVisits||[]);
      updateCompletionGate(lesson);
      if(stationMenuOpen)renderStation(lesson);
    }).catch(error=>console.warn("Station completion summary unavailable:",error));
    updateCompletionGate(lesson);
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
    updateCompletionGate(lesson);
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
    const resolvedLevel = String(profile.cefrLevel || account.planLevel || "").toUpperCase();
    const selectedPlanId = resolvedLevel === "B2" ? "ahmed" : (account.planId || account.studentId);

    // Show the authenticated student's home page as soon as the profile is ready.
    // Loading saved lesson progress must not keep the entire portal on its auth spinner.
    document.getElementById("student-greeting").textContent =
      "مرحبًا يا " + (profile.name || "طالبنا المبدع");

    document.getElementById("student-grade").textContent =
      profile.grade || "—";

    document.getElementById("student-level").textContent =
      profile.cefrLevel || account.planLevel || "لم يحدد بعد";

    document.getElementById("student-status").textContent =
      profile.placementTestStatus === "reviewed"
        ? "تم اعتماد مستواك — " + (profile.cefrLevel || resolvedLevel)
        : profile.placementTestStatus === "completed"
          ? "الاختبار مكتمل — بانتظار اعتماد المشرف"
          : "بانتظار تحديد المستوى";

    document.getElementById("student-next-step").textContent =
      profile.placementTestStatus === "reviewed" && resolvedLevel === "B2"
        ? "أهلًا بك في مسار B2. ابدأ درسك الأول وتقدم خطوة بخطوة."
        : profile.placementTestStatus === "completed"
          ? "أحسنت! اكتمل الاختبار التشخيصي. النتيجة بانتظار اعتماد المشرف."
          : "خطوتك التالية هي إكمال اختبار تحديد المستوى.";

    loginCard.hidden = true;
    homeCard.hidden = false;

    message.hidden = true;
    currentLoadedUid = user.uid;

    // Load the learning plan in the background after the portal is visible.
    // A slow/offline Firestore progress query can no longer trap the student on the loading screen.
    void renderLearningPlan(selectedPlanId, account.studentId, user.uid, account.parentUid)
      .catch(planError => {
        console.error("Learning plan could not be rendered:", planError);
        const planHost = document.getElementById("student-learning-plan");
        if (planHost) planHost.hidden = true;
      });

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
  window.__studentAuthResolved = false;

  let timedOut = false;
  const authWork = (async () => {
    if (user) {
      await loadStudentSpace(user);
      if (homeCard.hidden) loginCard.hidden = false;
    } else {
      currentLoadedUid = null;
      loginCard.hidden = false;
    }
  })();

  const timeoutWork = new Promise(resolve => {
    window.setTimeout(() => {
      timedOut = true;
      resolve();
    }, 12000);
  });

  try {
    await Promise.race([authWork, timeoutWork]);
    if (timedOut) {
      loginCard.hidden = false;
      homeCard.hidden = true;
      showMessage(
        "استغرق التحقق من حسابك وقتًا أطول من المعتاد. تحقق من الاتصال ثم أعد تحميل الصفحة. إذا تكررت المشكلة، أرسل هذه الرسالة للمشرف.",
        true
      );
    }
  } catch (error) {
    console.error("Student authentication initialization failed:", error);
    loginCard.hidden = false;
    homeCard.hidden = true;
    showMessage("تعذر تهيئة حساب الطالب. أعد تحميل الصفحة، وإذا تكررت المشكلة أرسل للمشرف صورة الشاشة.", true);
  } finally {
    loadingScreen.hidden = true;
    window.__studentAuthResolved = true;
  }
});
