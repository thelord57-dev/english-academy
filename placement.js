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

const el = id => document.getElementById(id);
const intro = el("test-intro"), panel = el("question-panel"), result = el("result-panel");
const skillNames = {grammar:"القواعد", vocabulary:"المفردات", reading:"القراءة", listening:"الاستماع"};
let studentId=null, student=null, currentUser=null, index=0, selected=null, answers=[], audioPlays=0, startedAt=null, speechUtterance=null;

const Q = (id,skill,level,prompt,options,correct,extra={}) => ({id,skill,level,prompt,options,correct,...extra});
const questions = [
Q("grammar-a1-01","grammar","A1","Choose the correct sentence.",["He are my friend.","He is my friend.","He am my friend.","He be my friend."],1),
Q("grammar-a1-02","grammar","A1","My sister ______ two cats.",["have","has","having","is have"],1),
Q("grammar-a1-03","grammar","A1","There ______ a book on the desk.",["are","am","is","be"],2),
Q("grammar-a1-04","grammar","A1","They ______ football every Friday.",["plays","playing","play","is play"],2),
Q("grammar-a2-01","grammar","A2","We ______ dinner when the phone rang.",["have","had","were having","are having"],2),
Q("grammar-a2-02","grammar","A2","I have lived in this city ______ 2020.",["for","since","during","from"],1),
Q("grammar-a2-03","grammar","A2","You ______ wear a seat belt in a car.",["must","might","would","could to"],0),
Q("grammar-a2-04","grammar","A2","This exercise is ______ than the last one.",["easy","easier","easiest","more easy"],1),
Q("grammar-b1-01","grammar","B1","If I ______ more time, I would join the school team.",["have","had","will have","would have"],1),
Q("grammar-b1-02","grammar","B1","By the time we arrived, the film ______.",["already starts","has already started","had already started","was already start"],2),
Q("grammar-b1-03","grammar","B1","The science project ______ by the students last week.",["completed","was completed","has completing","is complete"],1),
Q("grammar-b1-04","grammar","B1","She asked me where I ______ the day before.",["go","have gone","had been","will go"],2),
Q("grammar-b2-01","grammar","B2","Rarely ______ such a convincing explanation.",["I have heard","have I heard","I heard","did I have heard"],1),
Q("grammar-b2-02","grammar","B2","The manager recommended that the report ______ before Friday.",["is finished","was finished","be finished","will be finished"],2),
Q("grammar-b2-03","grammar","B2","______ the weather, the event will take place outdoors.",["Despite","Although","However","Whereas"],0),

Q("vocabulary-a1-01","vocabulary","A1","What is the opposite of “hot”?",["Warm","Cold","Dry","Bright"],1),
Q("vocabulary-a1-02","vocabulary","A1","A person who teaches students is a ______.",["driver","doctor","teacher","farmer"],2),
Q("vocabulary-a1-03","vocabulary","A1","If a room is “quiet”, it has ______.",["little noise","many people","bright colours","no windows"],0),
Q("vocabulary-a1-04","vocabulary","A1","Which word means the same as “begin”?",["Finish","Start","Close","Forget"],1),
Q("vocabulary-a2-01","vocabulary","A2","Omar was exhausted after the long journey. He was ______.",["very tired","very excited","slightly hungry","quite early"],0),
Q("vocabulary-a2-02","vocabulary","A2","The instructions were clear. “Clear” means ______.",["easy to understand","very difficult","not important","too long"],0),
Q("vocabulary-a2-03","vocabulary","A2","We need to ______ a table before going to the restaurant.",["borrow","book","repair","discover"],1),
Q("vocabulary-a2-04","vocabulary","A2","The museum is closed today, so we will visit it ______.",["yesterday","already","tomorrow","last week"],2),
Q("vocabulary-b1-01","vocabulary","B1","The school decided to postpone the event. “Postpone” means ______.",["cancel it forever","move it to a later time","make it shorter","announce it publicly"],1),
Q("vocabulary-b1-02","vocabulary","B1","Noura is reliable; she always keeps her promises. “Reliable” means ______.",["easy to forget","can be trusted","often late","unusually quiet"],1),
Q("vocabulary-b1-03","vocabulary","B1","To summarize an article is to ______.",["copy every sentence","translate every word","give its main points briefly","write a different story"],2),
Q("vocabulary-b1-04","vocabulary","B1","The new rule had a significant effect. “Significant” means ______.",["very small","important","temporary","unexpectedly funny"],1),
Q("vocabulary-b2-01","vocabulary","B2","The scientist’s claim was plausible. It was ______.",["impossible to understand","seemingly reasonable or believable","completely unrelated","proved beyond doubt"],1),
Q("vocabulary-b2-02","vocabulary","B2","The company tried to mitigate the risks. It tried to ______ them.",["increase","ignore","reduce","measure precisely"],2),
Q("vocabulary-b2-03","vocabulary","B2","His argument was coherent. It was ______.",["logical and well organised","emotionally aggressive","deliberately unclear","extremely brief"],0),

Q("reading-a1-01","reading","A1","Read the text and answer the question.",["At seven o’clock","At eight o’clock","At nine o’clock","At six o’clock"],0,{passage:"Maya gets up at seven o’clock. She has breakfast with her family and walks to school. Her first lesson starts at eight.",question:"What time does Maya get up?"}),
Q("reading-a1-02","reading","A1","Read the text and answer the question.",["On Monday","On Wednesday","On Friday","On Sunday"],2,{passage:"Ali has a swimming lesson every Friday afternoon. He takes his blue bag and walks to the sports centre with his brother.",question:"When does Ali have his swimming lesson?"}),
Q("reading-a2-01","reading","A2","Read the text and answer the question.",["She stopped piano lessons.","She joined the Thursday group.","The art club was cancelled.","She changed her school."],1,{passage:"Lina wanted to join the school art club. The meetings were on Tuesdays, but she had a piano lesson at that time. The club leader told her she could attend the Thursday group instead.",question:"How did Lina solve the problem?"}),
Q("reading-a2-02","reading","A2","Read the text and answer the question.",["Because the bus was early","Because he missed the bus","Because the road was closed","Because he forgot his bag"],1,{passage:"Khalid usually takes the 7:30 bus to school. This morning he arrived at the stop at 7:35 and saw the bus leaving. He called his father, who drove him to school.",question:"Why did Khalid need a different way to get to school?"}),
Q("reading-b1-01","reading","B1","Read the text and answer the question.",["Long study sessions are always best.","Breaks can support attention and memory.","Students should avoid difficult subjects.","Memory is unrelated to attention."],1,{passage:"Many students believe that studying for longer always leads to better results. However, research suggests that short, focused sessions with regular breaks can improve attention and help learners remember information.",question:"What is the main idea of the passage?"}),
Q("reading-b1-02","reading","B1","Read the text and answer the question.",["The programme succeeded because participation became easier.","The school removed all rubbish bins.","Students refused to use the new bins.","The programme lasted only one day."],0,{passage:"When the school introduced a recycling programme, participation was low at first. Students designed colourful signs and placed separate bins around the building. Within a month, more students began sorting their rubbish correctly.",question:"What helped increase participation?"}),
Q("reading-b1-03","reading","B1","Read the text and answer the question.",["Motivation is the only factor in learning.","Online learning should replace every classroom.","A regular schedule can help students manage online learning.","Students learn best without deadlines."],2,{passage:"Online learning gives students flexibility, but it also requires careful time management. Learners who set a regular study schedule are more likely to complete tasks on time than those who study only when they feel motivated.",question:"What does the writer suggest about online learning?"}),
Q("reading-b2-01","reading","B2","Read the text and answer the question.",["Technology always improves learning.","Digital tools are useful only for advanced students.","The value of technology depends on how it is used.","Schools should remove all traditional teaching."],2,{passage:"Digital tools can make learning more accessible, but their presence alone does not guarantee better outcomes. A platform is most effective when its features support clear learning goals, provide useful feedback and encourage students to think actively rather than simply consume information.",question:"Which statement best captures the writer’s argument?"}),
Q("reading-b2-02","reading","B2","Read the text and answer the question.",["The project failed because volunteers lacked interest.","The project became sustainable after local people took responsibility.","The council completed the project without residents.","The garden was designed mainly for tourists."],1,{passage:"At first, the community garden depended on a small group of volunteers. When responsibility was shared among residents and nearby schools, participation became more consistent. The organisers concluded that long-term projects are more resilient when ownership is distributed rather than concentrated in a few individuals.",question:"What can be inferred about the project’s long-term success?"}),

Q("reading-b2-03","reading","B2","Read the text and answer the question.",["The method eliminated all uncertainty.","The researchers avoided using a control group.","The findings should be interpreted with some caution.","The study proved that the treatment works for everyone."],2,{passage:"A small study reported promising results for a new study technique. However, the researchers noted that the participants came from a single school and were followed for only six weeks. They recommended a larger trial before drawing firm conclusions.",question:"Why do the researchers advise caution?"}),
Q("listening-a1-01","listening","A1","Listen and choose the correct answer.",["A cup of tea","A cheese sandwich","A glass of water","An orange juice"],1,{audioText:"Hello. Can I have a cheese sandwich, please? Certainly. Would you like a drink? Just a glass of water, thank you.",question:"What food does the customer order?"}),
Q("listening-a1-02","listening","A1","Listen and choose the correct answer.",["At half past six","At seven o’clock","At half past seven","At eight o’clock"],2,{audioText:"What time does your football practice start, Ben? It starts at half past seven this evening. Please arrive ten minutes early.",question:"What time does football practice start?"}),
Q("listening-a1-03","listening","A1","Listen and choose the correct answer.",["By bus","By train","On foot","By bicycle"],0,{audioText:"How do you go to school, Sara? I usually go by bus. My father takes me when it rains heavily.",question:"How does Sara usually go to school?"}),
Q("listening-a2-01","listening","A2","Listen and choose the correct answer.",["The science museum","The city library","The sports centre","The train station"],0,{audioText:"Are you free on Saturday, Adam? Yes. I thought we could visit the science museum. Good idea. It opens at ten, so let us meet outside at quarter to ten.",question:"Where will they meet?"}),
Q("listening-a2-02","listening","A2","Listen and choose the correct answer.",["Because she was ill","Because her bus was delayed","Because she forgot the date","Because the weather was hot"],1,{audioText:"I am sorry I missed the beginning of the lesson. The bus was delayed because of roadworks, and I waited nearly twenty minutes for the next one.",question:"Why was the speaker late?"}),
Q("listening-a2-03","listening","A2","Listen and choose the correct answer.",["Buy a new laptop","Ask the teacher for help","Finish the task at home","Work with another group"],2,{audioText:"Have you finished the project at school? Not yet. The computer room was closing, so I will take my notes home and finish the presentation tonight.",question:"What will the student do next?"}),
Q("listening-b1-01","listening","B1","Listen and choose the correct answer.",["It reduced the time available for homework.","It helped students feel more energetic and focused.","It made students dislike science.","It replaced all classroom lessons."],1,{audioText:"Our school introduced a short outdoor break after the second lesson. At first, some teachers worried that it would interrupt the timetable. However, students returned to class more energetic, and several teachers noticed that they concentrated better during the following lesson.",question:"What was one positive result of the outdoor break?"}),
Q("listening-b1-02","listening","B1","Listen and choose the correct answer.",["The train was cancelled.","The meeting place changed.","The speaker forgot the tickets.","The journey took less than an hour."],1,{audioText:"I have just checked the message from the organiser. The train is still running as planned, but the meeting point has changed. Instead of waiting at the main entrance, everyone should meet beside the information desk on platform two.",question:"What has changed?"}),
Q("listening-b2-01","listening","B2","Listen and choose the correct answer.",["The scheme should be judged only by its cost.","The scheme has no measurable benefits.","Its success depends on considering several outcomes.","It should be expanded immediately."],2,{audioText:"The council's cycling scheme has been criticised because the initial investment was substantial. Yet evaluating it solely on financial cost would be misleading. We should also consider reduced traffic, improved public health and whether residents in less central areas can access the routes. Only then can we decide whether the scheme represents good value.",question:"What is the speaker's main point?"}),
Q("listening-b2-02","listening","B2","Listen and choose the correct answer.",["It discourages independent thinking.","It works best when students explain and defend ideas.","It should be used only in science lessons.","It removes the need for teacher feedback."],1,{audioText:"Group discussion is sometimes treated as an informal activity, but it can be a rigorous learning method. Its value comes not simply from exchanging opinions, but from asking students to justify claims, respond to counterarguments and revise their thinking when evidence requires it.",question:"According to the speaker, what makes group discussion educationally valuable?"})
];

function showLoadError(message){el("load-error").hidden=false;el("load-error").textContent=message;}
el("begin-test").disabled=true;
showLoadError("جارٍ التحقق من حساب الطالب...");
onAuthStateChanged(auth, async user => {
  el("begin-test").disabled=true;
  if(!user){showLoadError("سجّل الدخول من بوابة الطالب أولًا، ثم افتح الاختبار من مسارك التعليمي.");return;}
  try{
    const accountSnap=await getDoc(doc(db,"studentAccounts",user.uid));
    if(!accountSnap.exists()) throw new Error("student-account-missing");
    const account=accountSnap.data();
    if(!account.parentUid||!account.studentId) throw new Error("student-account-invalid");
    studentId=account.studentId;
    const profileSnap=await getDoc(doc(db,"parents",account.parentUid,"students",studentId));
    if(!profileSnap.exists()) throw new Error("student-profile-missing");
    const profile=profileSnap.data();
    student={name:profile.name||"الطالب",grade:profile.grade||"—",parentUid:account.parentUid};
    currentUser=user;
    el("student-welcome").textContent="الاختبار مخصص للطالب "+student.name+" — "+student.grade+". أجب بنفسك دون مساعدة.";
    el("load-error").hidden=true;
    el("begin-test").disabled=false;
  }catch(error){console.error("Student assessment access failed:",error);showLoadError("تعذر التحقق من ملف الطالب. تأكد من تسجيل الدخول وربط الحساب وصلاحيات Firestore.");}
});

el("begin-test").addEventListener("click",()=>{
  if(!currentUser||!student||!studentId)return;
  startedAt=Date.now();intro.hidden=true;panel.hidden=false;renderQuestion();
});

function renderQuestion(){
  const q=questions[index];selected=null;audioPlays=0;
  el("skill-label").textContent=q.skill.toUpperCase();
  el("skill-title").textContent=skillNames[q.skill];
  el("question-count").textContent="السؤال "+(index+1)+" من "+questions.length;
  el("progress-fill").style.width=(index/questions.length*100)+"%";
  el("question-level").textContent="مستوى المهمة: "+q.level;
  el("question-prompt").textContent=q.question||q.prompt;
  el("reading-passage").hidden=!q.passage;
  el("reading-passage").textContent=q.passage||"";
  el("audio-wrap").hidden=!q.audioText;
  el("answer-options").replaceChildren();
  q.options.forEach((option,i)=>{
    const button=document.createElement("button");
    button.type="button";button.className="answer-option";
    const letter=document.createElement("span");letter.className="option-letter";letter.textContent=String.fromCharCode(65+i);
    const label=document.createElement("span");label.textContent=option;
    button.append(letter,label);
    button.addEventListener("click",()=>{
      selected=i;
      el("answer-options").querySelectorAll(".answer-option").forEach((node,j)=>node.classList.toggle("selected",j===i));
      el("next-question").disabled=false;
    });
    el("answer-options").appendChild(button);
  });
  el("next-question").textContent=index===questions.length-1?"إنهاء الاختبار":"تأكيد الإجابة والمتابعة";
  el("next-question").disabled=true;
  if("speechSynthesis" in window) window.speechSynthesis.cancel();
  speechUtterance=null;
  el("audio-status").textContent="يمكنك الاستماع مرتين. لن يظهر النص المكتوب.";
  el("plays-left").textContent="مرتان كحد أقصى";
}
el("play-audio").addEventListener("click",()=>{
  if(audioPlays>=2){el("audio-status").textContent="استخدمت مرات الاستماع المتاحة.";return;}
  if(!("speechSynthesis" in window)){el("audio-status").textContent="ميزة الصوت غير مدعومة في هذا المتصفح. جرّب Chrome محدّثًا.";return;}
  const q=questions[index];
  window.speechSynthesis.cancel();
  speechUtterance=new SpeechSynthesisUtterance(q.audioText);
  speechUtterance.lang="en-US";
  speechUtterance.rate=q.level==="A1"?0.82:q.level==="A2"?0.9:0.96;
  speechUtterance.pitch=1;
  speechUtterance.onstart=()=>{el("audio-status").textContent="يُشغّل التسجيل. استمع جيدًا.";};
  speechUtterance.onend=()=>{el("audio-status").textContent="انتهى التسجيل. يمكنك إعادة الاستماع إذا بقيت محاولة.";};
  speechUtterance.onerror=()=>{el("audio-status").textContent="تعذر تشغيل الصوت. تحقق من إعدادات الصوت والمتصفح.";};
  audioPlays++;
  el("plays-left").textContent="المتبقي: "+(2-audioPlays);
  window.speechSynthesis.speak(speechUtterance);
});
el("next-question").addEventListener("click",async()=>{
  if(selected===null)return;
  const q=questions[index];
  answers.push({questionId:q.id,skill:q.skill,level:q.level,answer:selected,correct:selected===q.correct});
  if(index<questions.length-1){index++;renderQuestion();return;}
  await finishTest();
});

function calculateProvisionalLevel(){
  const levels=["A1","A2","B1","B2"];
  const skillList=["grammar","vocabulary","reading","listening"];
  let achieved="A1";
  const evidence={};
  for(const level of levels){
    const bySkill={};
    let allSkillsMeet=true;
    let totalCorrect=0,totalItems=0;
    for(const skill of skillList){
      const items=answers.filter(a=>a.skill===skill&&a.level===level);
      const correct=items.filter(a=>a.correct).length;
      const rate=items.length?correct/items.length:0;
      bySkill[skill]={correct,total:items.length,rate};
      totalCorrect+=correct;totalItems+=items.length;
      if(!items.length||rate<0.5) allSkillsMeet=false;
    }
    const overall=totalItems?totalCorrect/totalItems:0;
    evidence[level]={bySkill,overall};
    if(allSkillsMeet&&overall>=0.6) achieved=level;
  }
  return {level:achieved,evidence};
}

async function finishTest(){
  panel.hidden=true;result.hidden=false;
  const correct=answers.filter(a=>a.correct).length;
  const percentage=Math.round(correct/50*100);
  const assessment=calculateProvisionalLevel();
  const provisional=assessment.level;
  el("result-summary").textContent="أحسنت يا "+student.name+"، أكملت جميع أسئلة الاختبار التشخيصي الخمسين.";
  el("result-level").replaceChildren();
  const heading=document.createElement("span");heading.textContent="المؤشر التشخيصي المبدئي — غير معتمد";
  const level=document.createElement("strong");level.textContent=provisional;
  const score=document.createElement("small");score.textContent=percentage+"% من إجمالي الإجابات الصحيحة";
  el("result-level").append(heading,level,score);
  const scores={};
  el("skill-results").replaceChildren();
  for(const skill of ["grammar","vocabulary","reading","listening"]){
    const subset=answers.filter(a=>a.skill===skill);
    const scoreValue=Math.round(subset.filter(a=>a.correct).length/subset.length*100);
    scores[skill]=scoreValue;
    const row=document.createElement("div");row.className="skill-result";
    const name=document.createElement("span");name.textContent=skillNames[skill];
    const value=document.createElement("strong");value.textContent=scoreValue+"%";
    const track=document.createElement("div");const bar=document.createElement("i");bar.style.width=scoreValue+"%";track.appendChild(bar);
    row.append(name,value,track);el("skill-results").appendChild(row);
  }
  const note=el("result-note");
  if(note) note.textContent="المستوى مؤشر داخلي مبدئي يستند إلى أداء متدرج في المهارات الأربع. لا يمثل شهادة CEFR رسمية، ويظل بانتظار مراجعة ولي الأمر.";
  let savedAttemptId=null;
  let saveStage="create_attempt";
  try{
    const studentRef=doc(db,"parents",student.parentUid,"students",studentId);
    const attemptRef=await addDoc(collection(studentRef,"placementAttempts"),{
      assessmentVersion:"diagnostic-v3-50",
      answers:answers.map(a=>({questionId:a.questionId,skill:a.skill,level:a.level,answer:a.answer,correct:a.correct})),
      overallScore:percentage,
      skillScores:scores,
      provisionalLevel:provisional,
      startedAt:new Date(startedAt),
      completedAt:serverTimestamp(),
      durationSeconds:Math.round((Date.now()-startedAt)/1000),
      status:"submitted_for_review"
    });
    savedAttemptId=attemptRef.id;
    saveStage="update_student_profile";
    await updateDoc(studentRef,{
      placementTestStatus:"completed",
      learningStatus:"awaiting_level_review",
      placementResultId:attemptRef.id,
      placementScore:percentage,
      placementSkillScores:scores,
      placementProvisionalLevel:provisional,
      placementUpdatedAt:serverTimestamp()
    });
    el("result-summary").textContent+=" تم حفظ المحاولة بنجاح في ملفك، وستُراجع النتيجة قبل اعتماد المستوى.";
  }catch(error){
    console.error("Saving placement attempt failed:",{stage:saveStage,attemptId:savedAttemptId,code:error?.code,message:error?.message,error});
    const code=error?.code||"unknown";
    const detail=error?.message||String(error);
    if(savedAttemptId){
      el("result-summary").textContent+=" حُفظت محاولة الاختبار، لكن تعذر تحديث ملخص ملف الطالب. رقم المحاولة: "+savedAttemptId+" — رمز الخطأ: "+code+".";
    }else{
      el("result-summary").textContent+=" لم تُحفظ المحاولة في قاعدة البيانات. مرحلة الحفظ: "+saveStage+" — رمز الخطأ: "+code+" — "+detail;
    }
  }
}

// Guard against accidental question-bank edits that would silently change the agreed assessment blueprint.
const expected={grammar:15,vocabulary:15,reading:10,listening:10};
for(const [skill,count] of Object.entries(expected)){
  if(questions.filter(q=>q.skill===skill).length!==count) throw new Error("Invalid assessment blueprint: "+skill);
}
if(questions.length!==50) throw new Error("Placement assessment must contain exactly 50 questions.");
