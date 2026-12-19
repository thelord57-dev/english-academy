import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore, doc, collection, getDoc, getDocs, setDoc, updateDoc, writeBatch,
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
// Use a secondary Firebase Auth instance so creating a parent account never signs out the administrator.
const parentCreatorApp = getApps().find(item => item.name === "parent-account-creator")
  || initializeApp(firebaseConfig, "parent-account-creator");
const parentCreatorAuth = getAuth(parentCreatorApp);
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
    guardianPhone:form.guardianPhone.value.trim(),
    guardianEmail:form.guardianEmail.value.trim().toLowerCase(),
    guardianPassword:form.guardianPassword.value
  };
  if(!data.learnerName || !data.grade || !data.guardianName || !data.guardianEmail || data.guardianPassword.length<6) {
    message("admin-status","أكمل بيانات المتعلم وولي الأمر، واجعل كلمة المرور 6 أحرف على الأقل.",true);
    return;
  }
  if(auth.currentUser?.uid!==ADMIN_UID) {
    message("admin-status","هذه العملية متاحة للمشرف فقط.",true);
    return;
  }
  button.disabled=true; button.textContent="جارٍ إنشاء الحساب وربطه...";
  $("invitation-result").hidden=true;
  let createdParentUid=null;
  try {
    // Account creation occurs in a separate Auth instance; the admin session stays intact.
    if(parentCreatorAuth.currentUser) await signOut(parentCreatorAuth);
    const credential=await createUserWithEmailAndPassword(
      parentCreatorAuth,data.guardianEmail,data.guardianPassword
    );
    createdParentUid=credential.user.uid;
    await signOut(parentCreatorAuth);

    const learnerRef=doc(collection(db,"learners"));
    const batch=writeBatch(db);
    batch.set(learnerRef,{
      name:data.learnerName, grade:data.grade, guardianName:data.guardianName,
      guardianPhone:data.guardianPhone, status:"active",
      createdBy:auth.currentUser.uid, createdAt:serverTimestamp()
    });
    batch.set(doc(db,"parentLearnerLinks",createdParentUid,"learners",learnerRef.id),{
      learnerId:learnerRef.id, status:"active", approvedBy:auth.currentUser.uid,
      approvedAt:serverTimestamp()
    });
    await batch.commit();

    const text=`السلام عليكم ورحمة الله وبركاته،
تم إنشاء حسابكم في English Academy وربطه بملف المتعلم ${data.learnerName}.

اسم المستخدم: ${data.guardianEmail}
كلمة المرور المؤقتة: ${data.guardianPassword}

رابط الدخول: ${new URL("index.html",location.href).href}

يرجى تسجيل الدخول وتغيير كلمة المرور بعد أول دخول.`;
    $("invitation-result").innerHTML=`
      <article class="technical-test-card">
        <h4>تم إنشاء حساب ولي الأمر وربطه بالمتعلم</h4>
        <p><strong>${safe(data.guardianName)}</strong></p>
        <p>المتعلم: ${safe(data.learnerName)} — ${safe(data.grade)}</p>
        <p>اسم المستخدم: <strong>${safe(data.guardianEmail)}</strong></p>
        <textarea id="invitation-message-copy" rows="8" readonly style="width:100%">${safe(text)}</textarea>
        <button type="button" class="login-submit" id="copy-invitation-message">نسخ بيانات الدخول لواتساب</button>
      </article>`;
    $("invitation-result").hidden=false;
    $("copy-invitation-message").addEventListener("click",async()=>{
      await navigator.clipboard.writeText(text);
      $("copy-invitation-message").textContent="تم نسخ الرسالة";
    });
    form.reset();
    message("admin-status","تم إنشاء الحساب وربطه مباشرة بالمتعلم. أرسل بيانات الدخول لولي الأمر.");
    await loadAdminData();
  } catch(error) {
    console.error("Create parent account and learner failed:",error);
    if(createdParentUid) {
      message("admin-status","أُنشئ حساب الدخول، لكن تعذر إكمال ربطه بالمتعلم. لا تعِد إنشاء الحساب؛ راجع سجل الأخطاء أو أرسل رسالة الخطأ للمطور.",true);
    } else {
      const detail=error.code==="auth/email-already-in-use" ? "هذا البريد مستخدم في حساب سابق."
        : error.code==="auth/invalid-email" ? "صيغة البريد الإلكتروني غير صحيحة."
        : error.code==="auth/weak-password" ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
        : "تعذر إنشاء الحساب. تحقق من تفعيل Email/Password في Firebase Authentication.";
      message("admin-status",detail,true);
    }
  } finally { button.disabled=false; button.textContent="إنشاء حساب ولي الأمر وربطه"; }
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
    const batch=writeBatch(db);
    batch.set(doc(db,"parentLearnerLinks",d.parentUid,"learners",d.learnerId),{
      learnerId:d.learnerId, status:"active", approvedBy:auth.currentUser.uid,
      approvedAt:serverTimestamp()
    });
    batch.update(ref,{status:"approved",approvedAt:serverTimestamp(),approvedBy:auth.currentUser.uid});
    if(d.invitationId) batch.update(doc(db,"invitations",d.invitationId),{status:"accepted",acceptedBy:d.parentUid,acceptedAt:serverTimestamp()});
    await batch.commit();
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
  const outerPanel=$("parent-panel"), dashboard=$("parent-dashboard");
  if(outerPanel) outerPanel.hidden=false;
  if(dashboard) dashboard.hidden=false;
  const communitySection=$("community-section"), familySection=$("family-section");
  if(communitySection) communitySection.hidden=false;
  if(familySection) familySection.hidden=true;
  try {
    const snap=await getDoc(doc(db,"invitations",inviteToken));
    if(!snap.exists()) throw new Error("الدعوة غير موجودة");
    const d=snap.data();
    if(d.status!=="pending" || !d.expiresAt || d.expiresAt.toDate()<new Date()) throw new Error("انتهت صلاحية الدعوة أو سبق استخدامها");
    $("invitation-summary").textContent=`الدعوة مخصصة لربط حسابك بالمتعلم ${d.learnerName} — ${d.grade}. بعد موافقتك سيصل الطلب للمشرف لاعتماده.`;
    $("accept-invitation-button").onclick=async()=>{
      const b=$("accept-invitation-button"); b.disabled=true; b.textContent="جارٍ إرسال الموافقة...";
      try{
        const requestRef=doc(db,"invitationAcceptances",inviteToken);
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

const inviteAuthForm=$("invitation-auth-form");
if(inviteAuthForm) inviteAuthForm.addEventListener("submit",async event=>{
  event.preventDefault();
  const email=inviteAuthForm.email.value.trim(), password=inviteAuthForm.password.value;
  const mode=$("invitation-auth-mode").value;
  const button=$("invitation-auth-button"); button.disabled=true;
  try {
    if(mode==="register") {
      const credential=await createUserWithEmailAndPassword(auth,email,password);
      await setDoc(doc(db,"parents",credential.user.uid),{
        email:credential.user.email||email, role:"parent", createdAt:serverTimestamp()
      });
    } else {
      await signInWithEmailAndPassword(auth,email,password);
    }
    const outerPanel=$("parent-panel"), dashboard=$("parent-dashboard");
    if(outerPanel) outerPanel.hidden=false;
    if(dashboard) dashboard.hidden=false;
    message("invitation-auth-status","تم تسجيل الدخول. جارٍ التحقق من الدعوة.");
  } catch(error) {
    const text=error.code==="auth/email-already-in-use" ? "هذا البريد مسجل مسبقًا؛ اختر تسجيل الدخول."
      : error.code==="auth/weak-password" ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
      : "تعذر إتمام العملية. تحقق من البريد وكلمة المرور.";
    message("invitation-auth-status",text,true);
  } finally { button.disabled=false; }
});
onAuthStateChanged(auth,async user=>{
  if(!user) {
    if(inviteToken && invitePanel) {
      invitePanel.hidden=false; adminPanel && (adminPanel.hidden=true); parentPanel && (parentPanel.hidden=true);
      const outerPanel=$("parent-panel"), dashboard=$("parent-dashboard"), communitySection=$("community-section"), familySection=$("family-section");
      if(outerPanel) outerPanel.hidden=false;
      if(dashboard) dashboard.hidden=false;
      if(communitySection) communitySection.hidden=false;
      if(familySection) familySection.hidden=true;
      const authPanel=$("invitation-auth-required"); if(authPanel) authPanel.hidden=false;
      const summary=$("invitation-summary"); if(summary) summary.textContent="سجّل الدخول أو أنشئ حساب ولي أمر أولًا، ثم راجع بيانات الدعوة.";
    }
    return;
  }
  const authPanel=$("invitation-auth-required"); if(authPanel) authPanel.hidden=true;
  const isAdmin=user.uid===ADMIN_UID;
  if(adminPanel) adminPanel.hidden=!isAdmin;
  if(parentPanel) parentPanel.hidden=isAdmin;
  if(isAdmin) await loadAdminData(); else await loadParentLinks(user);
  if(inviteToken) await loadInvitation(user);
});
$("new-learner-form")?.addEventListener("submit",createLearner);
