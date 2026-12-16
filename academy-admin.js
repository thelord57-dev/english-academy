import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore, doc, collection, getDoc, getDocs, setDoc, updateDoc,
  serverTimestamp, Timestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAxakEPLGZ5o2wKFah41ApmATwg-KjZ22o",
  authDomain: "english-academy-ed4c4.firebaseapp.com",
  projectId: "english-academy-ed4c4",
  storageBucket: "english-academy-ed4c4.firebasestorage.app",
  messagingSenderId: "228042128296",
  appId: "1:228042128296:web:a49141ca380bb54e6bbb9d"
};
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const ADMIN_UID = "9QhtNcRsynQnHWTzi6hMbBLFp8f2";
const $ = id => document.getElementById(id);
const adminPanel = $("academy-admin-panel");
const parentPanel = $("parent-community-panel");
const invitePanel = $("invitation-accept-panel");
const params = new URLSearchParams(location.search);
const inviteToken = params.get("invite");

function message(id, text, error=false) {
  const el=$(id); if(!el) return;
  el.hidden=false; el.textContent=text; el.classList.toggle("error",error);
}
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function randomToken() {
  const bytes=new Uint8Array(32); crypto.getRandomValues(bytes);
  return Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
}
function invitationMessage(data, url) {
  return `السلام عليكم ورحمة الله وبركاته،
يسعدنا انضمام ${data.learnerName} إلى English Academy.
لإتمام ربط حسابكم بملف المتعلم، يرجى فتح الرابط التالي وتسجيل الدخول ثم الموافقة على الربط:
${url}
تنتهي صلاحية الرابط بعد 7 أيام.
مع خالص التحية،
إدارة English Academy`;
}

async function createLearner(event) {
  event.preventDefault();
  const form=event.currentTarget, button=$("create-learner-button");
  const data={
    learnerName:form.learnerName.value.trim(),
    grade:form.grade.value.trim(),
    guardianName:form.guardianName.value.trim(),
    guardianPhone:form.guardianPhone.value.trim()
  };
  if(!data.learnerName || !data.grade || !data.guardianName) return;
  button.disabled=true; button.textContent="جارٍ إنشاء الملف والدعوة...";
  $("invitation-result").hidden=true;
  try {
    const learnerRef=doc(collection(db,"learners"));
    const token=randomToken();
    const expiresAt=Timestamp.fromDate(new Date(Date.now()+7*24*60*60*1000));
    await setDoc(learnerRef,{
      name:data.learnerName, grade:data.grade, guardianName:data.guardianName,
      guardianPhone:data.guardianPhone, status:"active",
      createdBy:auth.currentUser.uid, createdAt:serverTimestamp()
    });
    await setDoc(doc(db,"invitations",token),{
      learnerId:learnerRef.id, learnerName:data.learnerName, grade:data.grade,
      guardianName:data.guardianName, guardianPhone:data.guardianPhone,
      status:"pending", createdBy:auth.currentUser.uid,
      createdAt:serverTimestamp(), expiresAt
    });
    const url=new URL("index.html",location.href); url.searchParams.set("invite",token);
    const text=invitationMessage(data,url.href);
    $("invitation-result").innerHTML=`
      <article class="technical-test-card">
        <h4>تم إنشاء ملف المتعلم والدعوة</h4>
        <p><strong>${safe(data.learnerName)}</strong> — ${safe(data.grade)}</p>
        <p><a href="${safe(url.href)}" target="_blank" rel="noopener">فتح رابط الدعوة</a></p>
        <textarea id="invitation-message-copy" rows="7" readonly style="width:100%">${safe(text)}</textarea>
        <button type="button" class="login-submit" id="copy-invitation-message">نسخ رسالة واتساب</button>
      </article>`;
    $("invitation-result").hidden=false;
    $("copy-invitation-message").addEventListener("click",async()=>{
      await navigator.clipboard.writeText(text);
      $("copy-invitation-message").textContent="تم نسخ الرسالة";
    });
    form.reset(); message("admin-status","تم إنشاء الملف وإعداد دعوة صالحة لمدة 7 أيام.");
    await loadAdminData();
  } catch(error) {
    console.error("Create learner/invitation failed:",error);
    message("admin-status","تعذر الإنشاء. قد تحتاج قواعد Firestore إلى تحديث قبل تفعيل هذه الوظيفة.",true);
  } finally { button.disabled=false; button.textContent="إنشاء الملف وتجهيز الدعوة"; }
}

async function loadAdminData() {
  try {
    const [learners,acceptances]=await Promise.all([
      getDocs(collection(db,"learners")),
      getDocs(collection(db,"invitationAcceptances"))
    ]);
    $("academy-learners").innerHTML=learners.empty
      ? "<p>لا يوجد متعلمون بعد.</p>"
      : learners.docs.map(s=>{const d=s.data();return `<article class="technical-test-card"><strong>${safe(d.name)}</strong><p>${safe(d.grade)} · ${safe(d.guardianName)}</p><small>معرّف الملف: ${safe(s.id)}</small></article>`;}).join("");
    const pending=acceptances.docs.filter(s=>s.data().status==="pending");
    $("invitation-acceptances").innerHTML=pending.length
      ? pending.map(s=>{const d=s.data();return `<article class="technical-test-card"><strong>طلب ربط: ${safe(d.learnerName || d.learnerId)}</strong><p>ولي الأمر: ${safe(d.parentEmail || d.parentUid)}</p><button type="button" class="login-submit" data-approve="${safe(s.id)}">اعتماد الربط</button></article>`;}).join("")
      : "<p>لا توجد طلبات معلقة حاليًا.</p>";
    $("invitation-acceptances").querySelectorAll("[data-approve]").forEach(b=>b.addEventListener("click",()=>approveAcceptance(b.dataset.approve,b)));
  } catch(error) {
    console.error("Admin data load failed:",error);
    message("admin-status","تعذر تحميل بيانات الإدارة. تحقق من قواعد Firestore.",true);
  }
}

async function approveAcceptance(id,button) {
  button.disabled=true; button.textContent="جارٍ الاعتماد...";
  try {
    const ref=doc(db,"invitationAcceptances",id), snap=await getDoc(ref);
    if(!snap.exists() || snap.data().status!=="pending") throw new Error("طلب غير متاح");
    const d=snap.data();
    await setDoc(doc(db,"parentLearnerLinks",d.parentUid,"learners",d.learnerId),{
      learnerId:d.learnerId, status:"active", approvedBy:auth.currentUser.uid,
      approvedAt:serverTimestamp()
    });
    await updateDoc(ref,{status:"approved",approvedAt:serverTimestamp(),approvedBy:auth.currentUser.uid});
    if(d.invitationId) await updateDoc(doc(db,"invitations",d.invitationId),{status:"accepted",acceptedBy:d.parentUid,acceptedAt:serverTimestamp()});
    message("admin-status","تم اعتماد الربط بنجاح.");
    await loadAdminData();
  } catch(error) {
    console.error("Approve link failed:",error);
    message("admin-status","تعذر اعتماد الطلب. لم نغيّر بيانات المتعلم؛ راجع قواعد Firestore.",true);
    button.disabled=false; button.textContent="إعادة المحاولة";
  }
}

async function loadParentLinks(user) {
  try {
    const links=await getDocs(collection(db,"parentLearnerLinks",user.uid,"learners"));
    if(links.empty){$("linked-learners").innerHTML="<p>لا توجد ملفات متعلمين مرتبطة بحسابك حتى الآن.</p>";return;}
    const cards=[];
    for(const link of links.docs){
      if(link.data().status!=="active") continue;
      const snap=await getDoc(doc(db,"learners",link.id));
      if(snap.exists()){const d=snap.data();cards.push(`<article class="technical-test-card"><strong>${safe(d.name)}</strong><p>${safe(d.grade)}</p></article>`);}
    }
    $("linked-learners").innerHTML=cards.join("") || "<p>لا توجد روابط نشطة.</p>";
  } catch(error){console.error(error);$("linked-learners").textContent="تعذر تحميل المتعلمين المرتبطين. تحقق من صلاحيات Firestore.";}
}

async function loadInvitation(user) {
  if(!inviteToken || !user || !invitePanel) return;
  invitePanel.hidden=false; adminPanel && (adminPanel.hidden=true); parentPanel && (parentPanel.hidden=true);
  try {
    const snap=await getDoc(doc(db,"invitations",inviteToken));
    if(!snap.exists()) throw new Error("الدعوة غير موجودة");
    const d=snap.data();
    if(d.status!=="pending" || !d.expiresAt || d.expiresAt.toDate()<new Date()) throw new Error("انتهت صلاحية الدعوة أو سبق استخدامها");
    $("invitation-summary").textContent=`الدعوة مخصصة لربط حسابك بالمتعلم ${d.learnerName} — ${d.grade}. بعد موافقتك سيصل الطلب للمشرف لاعتماده.`;
    $("accept-invitation-button").onclick=async()=>{
      const b=$("accept-invitation-button"); b.disabled=true; b.textContent="جارٍ إرسال الموافقة...";
      try{
        const requestRef=doc(collection(db,"invitationAcceptances"));
        await setDoc(requestRef,{
          invitationId:inviteToken, learnerId:d.learnerId, learnerName:d.learnerName,
          parentUid:user.uid, parentEmail:user.email||"", status:"pending", createdAt:serverTimestamp()
        });
        message("invitation-accept-status","وصلت موافقتك إلى المشرف، وسيتم تفعيل الربط بعد اعتماده.");
        b.textContent="تم إرسال الموافقة";
      }catch(error){console.error(error);message("invitation-accept-status","تعذر إرسال الموافقة. تحقق من قواعد Firestore.",true);b.disabled=false;b.textContent="أوافق على ربط حسابي بهذا المتعلم";}
    };
  }catch(error){console.error(error);$("invitation-summary").textContent=error.message||"تعذر التحقق من الدعوة."; $("accept-invitation-button").hidden=true;}
}

onAuthStateChanged(auth,async user=>{
  if(!user) return;
  const isAdmin=user.uid===ADMIN_UID;
  if(adminPanel) adminPanel.hidden=!isAdmin;
  if(parentPanel) parentPanel.hidden=isAdmin;
  if(isAdmin) await loadAdminData(); else await loadParentLinks(user);
  if(inviteToken) await loadInvitation(user);
});
$("new-learner-form")?.addEventListener("submit",createLearner);
