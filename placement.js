import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, addDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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

let studentId = null;
let student = null;
const el = id => document.getElementById(id);
const intro = el("test-intro"), panel = el("question-panel"), result = el("result-panel");
let currentUser = null, index = 0, selected = null, answers = [], audioPlays = 0, startedAt = null;

const questions = [
  {skill:"grammar",level:"A1",prompt:"Choose the correct sentence.",options:["She go to school every day.","She goes to school every day.","She going to school every day.","She is go to school every day."],correct:1},
  {skill:"grammar",level:"A2",prompt:"We ______ dinner when the phone rang.",options:["have","had","were having","are having"],correct:2},
  {skill:"grammar",level:"B1",prompt:"If I ______ more time, I would join the school football team.",options:["have","had","will have","would have"],correct:1},
  {skill:"vocabulary",level:"A1",prompt:"The library is a quiet place. What does “quiet” mean?",options:["Full of noise","With little noise","Very crowded","Far away"],correct:1},
  {skill:"vocabulary",level:"A2",prompt:"Omar was exhausted after the long journey. He was ______.",options:["very tired","very excited","slightly hungry","quite early"],correct:0},
  {skill:"vocabulary",level:"B1",prompt:"The school decided to postpone the event. What does “postpone” mean?",options:["Cancel it forever","Move it to a later time","Make it shorter","Announce it publicly"],correct:1},
  {skill:"reading",level:"A1",prompt:"Read the short text, then answer the question.",passage:"Maya gets up at seven o’clock. She has breakfast with her family and walks to school. Her first lesson starts at eight.",options:["At seven o’clock","At eight o’clock","At nine o’clock","At six o’clock"],correct:0,question:"What time does Maya get up?"},
  {skill:"reading",level:"A2",prompt:"Read the short text, then answer the question.",passage:"Last Saturday, Sami planned to play basketball. However, it rained heavily, so he stayed at home and watched a documentary about space.",options:["He played basketball indoors.","He visited a friend.","He watched a programme about space.","He went to the cinema."],correct:2,question:"What did Sami do when the weather changed?"},
  {skill:"reading",level:"B1",prompt:"Read the short text, then answer the question.",passage:"Many students believe that studying for longer always leads to better results. However, research on learning suggests that short, focused sessions with regular breaks can improve attention and help learners remember information.",options:["Long study sessions are always best.","Breaks can support attention and memory.","Students should avoid difficult subjects.","Memory is unrelated to attention."],correct:1,question:"What is the main idea of the passage?"},
  {skill:"listening",level:"A1",prompt:"Listen to the conversation and answer the question.",audio:"https://www.oxfordonlineenglish.com/wp-content/uploads/2021/09/Ordering-at-a-Coffee-Shop-full.mp3",source:"https://www.oxfordonlineenglish.com/ordering-at-a-coffee-shop-listening-lesson-a1",question:"What drink does the customer order?",options:["A cup of tea","A latte","A glass of juice","A bottle of water"],correct:1},
  {skill:"listening",level:"A2",prompt:"Listen to the conversation and answer the question.",audio:"https://www.oxfordonlineenglish.com/wp-content/uploads/2021/03/Whats-Your-Name-full.mp3",source:"https://www.oxfordonlineenglish.com/whats-your-name",question:"What is the man’s name?",options:["Ben","Barry","Brian","Bob"],correct:0}
];


questions.push(
  {skill:"grammar",level:"A2",prompt:"My brother usually ______ his homework after dinner.",options:["do","does","doing","is do"],correct:1},
  {skill:"grammar",level:"B1",prompt:"By the time we arrived, the film ______.",options:["already starts","has already started","had already started","was already start"],correct:2},
  {skill:"grammar",level:"B1",prompt:"The science project ______ by the students last week.",options:["completed","was completed","has completing","is complete"],correct:1},
  {skill:"vocabulary",level:"A2",prompt:"The instructions were clear, so everyone knew exactly what to do. What does “clear” mean here?",options:["Easy to understand","Very difficult","Not important","Too long"],correct:0},
  {skill:"vocabulary",level:"B1",prompt:"Noura is reliable; she always keeps her promises. What does “reliable” mean?",options:["Easy to forget","Can be trusted","Often late","Unusually quiet"],correct:1},
  {skill:"vocabulary",level:"B1",prompt:"The teacher asked us to summarize the article. What should we do?",options:["Copy every sentence","Translate every word","Give the main points briefly","Write a different story"],correct:2},
  {skill:"reading",level:"A2",prompt:"Read the short text, then answer the question.",passage:"Lina wanted to join the school art club. The meetings were on Tuesdays, but she had a piano lesson at that time. She spoke to the club leader, who told her that she could attend the Thursday group instead.",options:["She stopped taking piano lessons.","She joined the Thursday group.","The art club was cancelled.","She changed her school."],correct:1,question:"How did Lina solve the problem?"},
  {skill:"reading",level:"B1",prompt:"Read the short text, then answer the question.",passage:"When the school introduced a recycling programme, participation was low at first. The students then designed colourful signs and placed separate bins around the building. Within a month, more students began sorting their rubbish correctly.",options:["The programme succeeded because students made it easier to participate.","The school removed all the rubbish bins.","Students refused to use the new bins.","The programme lasted only one day."],correct:0,question:"What helped increase participation in the programme?"},
  {skill:"reading",level:"B1",prompt:"Read the short text, then answer the question.",passage:"Online learning gives students flexibility, but it also requires careful time management. Learners who set a regular study schedule are more likely to complete tasks on time than those who study only when they feel motivated.",options:["Motivation is the only factor in successful learning.","Online learning should replace every classroom.","A regular schedule can help students manage online learning.","Students learn best without deadlines."],correct:2,question:"What does the writer suggest about online learning?"}
);

const skillNames = {grammar:"القواعد",vocabulary:"المفردات",reading:"القراءة",listening:"الاستماع"};
function showLoadError(message){el("load-error").hidden=false;el("load-error").textContent=message;}
el("begin-test").disabled = true;
showLoadError("جارٍ التحقق من حساب الطالب...");
onAuthStateChanged(auth, async user => {
  el("begin-test").disabled = true;
  if (!user) {
    showLoadError("سجّل الدخول من بوابة الطالب أولًا، ثم افتح الاختبار من مسارك التعليمي.");
    return;
  }
  try {
    const accountSnap = await getDoc(doc(db, "studentAccounts", user.uid));
    if (!accountSnap.exists()) throw new Error("student-account-missing");
    const account = accountSnap.data();
    if (!account.parentUid || !account.studentId) throw new Error("student-account-invalid");
    studentId = account.studentId;
    const profileSnap = await getDoc(doc(db, "parents", account.parentUid, "students", studentId));
    if (!profileSnap.exists()) throw new Error("student-profile-missing");
    const profile = profileSnap.data();
    student = { name: profile.name || "الطالب", grade: profile.grade || "—", parentUid: account.parentUid };
    currentUser = user;
    el("student-welcome").textContent = "الاختبار مخصص للطالب " + student.name + " — " + student.grade + ". أجب بنفسك دون مساعدة.";
    el("load-error").hidden = true;
    el("begin-test").disabled = false;
  } catch (error) {
    console.error("Student assessment access failed:", error);
    showLoadError("تعذر التحقق من ملف الطالب. تأكد من تسجيل الدخول وربط الحساب وصلاحيات Firestore.");
  }
});

el("begin-test").addEventListener("click",()=>{
  if(!currentUser || !student || !studentId) return;
  startedAt=Date.now(); intro.hidden=true; panel.hidden=false; renderQuestion();
});

function renderQuestion(){
  const q=questions[index]; selected=null; audioPlays=0;
  el("skill-label").textContent=q.skill.toUpperCase();
  el("skill-title").textContent=skillNames[q.skill];
  el("question-count").textContent="السؤال "+(index+1)+" من "+questions.length;
  el("progress-fill").style.width=((index)/questions.length*100)+"%";
  el("question-level").textContent="مؤشر الصعوبة: "+q.level;
  el("question-prompt").textContent=q.question || q.prompt;
  el("reading-passage").hidden=!q.passage;
  el("reading-passage").textContent=q.passage || "";
  el("audio-wrap").hidden=!q.audio;
  el("answer-options").innerHTML="";
  q.options.forEach((option,i)=>{
    const button=document.createElement("button");
    button.type="button"; button.className="answer-option";
    button.innerHTML='<span class="option-letter">'+String.fromCharCode(65+i)+'</span><span></span>';
    button.querySelector("span:last-child").textContent=option;
    button.addEventListener("click",()=>{
      selected=i;
      document.querySelectorAll(".answer-option").forEach((node,j)=>node.classList.toggle("selected",j===i));
      el("next-question").disabled=false;
    });
    el("answer-options").appendChild(button);
  });
  el("next-question").textContent=index===questions.length-1?"إنهاء الاختبار":"تأكيد الإجابة والمتابعة";
  el("next-question").disabled=true;
  el("listening-audio").pause(); el("listening-audio").currentTime=0;
  el("listening-audio").src=q.audio||"";
  const sourceLink=el("audio-source");
  sourceLink.hidden=!q.source;
  if(q.source){sourceLink.href=q.source;sourceLink.textContent="المصدر الصوتي: Oxford Online English";}
  el("audio-status").textContent="يمكنك الاستماع مرتين قبل الإجابة.";
  el("plays-left").textContent="مرتان كحد أقصى";
}
el("play-audio").addEventListener("click",async()=>{
  const audio=el("listening-audio");
  if(audioPlays>=2){el("audio-status").textContent="استخدمت مرات الاستماع المتاحة.";return;}
  try{audioPlays++; await audio.play();el("plays-left").textContent="المتبقي: "+(2-audioPlays);el("audio-status").textContent="استمع جيدًا ثم اختر إجابتك.";}
  catch(error){el("audio-status").textContent="تعذر تشغيل التسجيل. تحقق من الاتصال ثم أعد المحاولة.";}
});
el("listening-audio").addEventListener("ended",()=>{el("audio-status").textContent="انتهى التسجيل. يمكنك إعادة الاستماع إذا بقيت محاولة.";});
el("next-question").addEventListener("click",async()=>{
  if(selected===null)return;
  const q=questions[index];
  answers.push({questionId:"q"+(index+1),skill:q.skill,level:q.level,answer:selected,correct:selected===q.correct});
  if(index<questions.length-1){index++;renderQuestion();return;}
  await finishTest();
});

function levelFromScore(score){
  if(score>=70)return "B1";
  if(score>=45)return "A2";
  return "A1";
}
async function finishTest(){
  panel.hidden=true; result.hidden=false;
  el("result-summary").textContent="أحسنت يا "+student.name+"، أكملت الاختبار التشخيصي.";
  const correct=answers.filter(a=>a.correct).length;
  const percentage=Math.round(correct/answers.length*100);
  const provisional=levelFromScore(percentage);
  el("result-level").innerHTML='<span>مؤشر أداء مبدئي غير معتمد</span><strong>'+provisional+'</strong><small>'+percentage+'% — لا يُعتمد مستوى CEFR تلقائيًا</small>';
  const skills=["grammar","vocabulary","reading","listening"];
  const scores={};
  el("skill-results").innerHTML=skills.map(skill=>{
    const subset=answers.filter(a=>a.skill===skill);
    const score=subset.length?Math.round(subset.filter(a=>a.correct).length/subset.length*100):0;
    scores[skill]=score;
    return '<div class="skill-result"><span>'+skillNames[skill]+'</span><strong>'+score+'%</strong><div><i style="width:'+score+'%"></i></div></div>';
  }).join("");
  try{
    const studentRef=doc(db,"parents",student.parentUid,"students",studentId);
    const attemptRef = await addDoc(collection(studentRef,"placementAttempts"),{
      assessmentVersion:"diagnostic-v2",
      answers:answers.map(a=>({
        questionId:a.questionId,
        skill:a.skill,
        level:a.level,
        answer:a.answer,
        correct:a.correct
      })),
      overallScore:percentage,
      skillScores:scores,
      provisionalLevel:provisional,
      startedAt:new Date(startedAt),
      completedAt:serverTimestamp(),
      durationSeconds:Math.round((Date.now()-startedAt)/1000),
      status:"submitted_for_review"
    });
    await updateDoc(studentRef,{
      placementTestStatus:"completed",
      learningStatus:"awaiting_level_review",
      placementResultId:attemptRef.id,
      placementScore:percentage,
      placementSkillScores:scores,
      placementProvisionalLevel:provisional,
      placementUpdatedAt:serverTimestamp()
    });
    el("result-summary").textContent+=" تم حفظ إجاباتك، وستُراجع النتيجة قبل اعتماد المستوى في ملفك.";
  }catch(error){
    console.error(error);
    el("result-summary").textContent+=" تعذر حفظ الإجابات في قاعدة البيانات؛ أبلغ ولي الأمر."
  }
}
