import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, deleteUser } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore, doc, collection, collectionGroup, getDoc, getDocs, setDoc, updateDoc, writeBatch,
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
// Separate secondary Auth sessions create parent and student accounts without signing out the administrator.
const parentCreatorApp = getApps().find(item => item.name === "parent-account-creator")
  || initializeApp(firebaseConfig, "parent-account-creator");
const parentCreatorAuth = getAuth(parentCreatorApp);
const studentCreatorApp = getApps().find(item => item.name === "student-account-creator")
  || initializeApp(firebaseConfig, "student-account-creator");
const studentCreatorAuth = getAuth(studentCreatorApp);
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
    guardianPassword:form.guardianPassword.value,
    studentUsername:form.studentUsername.value.trim().toLowerCase(),
    studentPassword:form.studentPassword.value,
    // No level is assigned until the placement test is reviewed.
  };
  if(!data.learnerName || !data.grade || !data.guardianName || !data.guardianEmail
    || data.guardianPassword.length<6 || !/^[a-z0-9._-]{3,32}$/.test(data.studentUsername)
    || data.studentPassword.length<6) {
    message("admin-status","أكمل بيانات الطالب وولي الأمر. اسم المستخدم للطالب من 3 إلى 32 حرفًا إنجليزيًا أو رقمًا، وكلمتا المرور 6 أحرف على الأقل.",true);
    return;
  }
  if(auth.currentUser?.uid!==ADMIN_UID) {
    message("admin-status","هذه العملية متاحة للمشرف فقط.",true);
    return;
  }
  button.disabled=true; button.textContent="جارٍ إنشاء حسابي الطالب وولي الأمر...";
  $("invitation-result").hidden=true;
  let createdParent=false, createdStudent=false, parentUid=null, studentUid=null, committed=false;
  try {
    // Clear only the two secondary sessions; the administrator remains signed in.
    if(parentCreatorAuth.currentUser) await signOut(parentCreatorAuth);
    if(studentCreatorAuth.currentUser) await signOut(studentCreatorAuth);

    const parentCredential=await createUserWithEmailAndPassword(
      parentCreatorAuth,data.guardianEmail,data.guardianPassword
    );
    createdParent=true; parentUid=parentCredential.user.uid;

    const studentInternalEmail=data.studentUsername+"@students.english-academy.invalid";
    const studentCredential=await createUserWithEmailAndPassword(
      studentCreatorAuth,studentInternalEmail,data.studentPassword
    );
    createdStudent=true; studentUid=studentCredential.user.uid;

    const learnerRef=doc(collection(db,"learners"));
    const parentRef=doc(db,"parents",parentUid);
    const studentProfileRef=doc(db,"parents",parentUid,"students",learnerRef.id);
    const batch=writeBatch(db);
    batch.set(learnerRef,{
      name:data.learnerName, grade:data.grade, guardianName:data.guardianName,
      guardianPhone:data.guardianPhone, studentUsername:data.studentUsername, planLevel:null,
      status:"active", createdBy:auth.currentUser.uid, createdAt:serverTimestamp()
    });
    batch.set(parentRef,{
      email:data.guardianEmail, name:data.guardianName, role:"parent", createdAt:serverTimestamp()
    });
    batch.set(studentProfileRef,{
      name:data.learnerName, grade:data.grade, gradeCode:data.grade,
      cefrLevel:null, assignedPlanLevel:null, placementTestStatus:"not_started",
      learningStatus:"ready_for_placement", createdAt:serverTimestamp()
    });
    batch.set(doc(db,"studentAccounts",studentUid),{
      parentUid, studentId:learnerRef.id, username:data.studentUsername,
      planId:null, planLevel:null, placementStatus:"not_started",
      status:"active", createdAt:serverTimestamp()
    });
    batch.set(doc(db,"parentLearnerLinks",parentUid,"learners",learnerRef.id),{
      learnerId:learnerRef.id, status:"active", approvedBy:auth.currentUser.uid,
      approvedAt:serverTimestamp()
    });
    await batch.commit();
    committed=true;

    const text=`السلام عليكم ورحمة الله وبركاته،
تم إنشاء حسابي English Academy وربطهما بنجاح.

بيانات الطالب: ${data.learnerName} — ${data.grade}\nالمستوى: غير محدد — بانتظار اختبار تحديد المستوى ومراجعة النتيجة
اسم مستخدم الطالب: ${data.studentUsername}
كلمة مرور الطالب: ${data.studentPassword}
رابط دخول الطالب: ${new URL("student.html",location.href).href}

بيانات ولي الأمر: ${data.guardianName}
البريد الإلكتروني: ${data.guardianEmail}
كلمة مرور ولي الأمر: ${data.guardianPassword}
رابط دخول ولي الأمر: ${new URL("index.html",location.href).href}

يرجى الاحتفاظ ببيانات الدخول وعدم مشاركتها مع الآخرين.`;
    $("invitation-result").innerHTML=`
      <article class="technical-test-card">
        <h4>تم إنشاء حساب الطالب وحساب ولي الأمر وربطهما</h4>
        <p><strong>${safe(data.learnerName)}</strong> — ${safe(data.grade)}</p>
        <p>دخول الطالب: <strong>${safe(data.studentUsername)}</strong></p>
        <p>دخول ولي الأمر: <strong>${safe(data.guardianEmail)}</strong></p>
        <p>لم يُحدد مستوى الطالب بعد؛ سيؤدي اختبار تحديد المستوى أولًا ثم تُعتمد خطته التعليمية بعد مراجعة النتيجة.</p>
        <textarea id="invitation-message-copy" rows="12" readonly style="width:100%">${safe(text)}</textarea>
        <button type="button" class="login-submit" id="copy-invitation-message">نسخ بيانات الحسابين</button>
      </article>`;
    $("invitation-result").hidden=false;
    $("copy-invitation-message").addEventListener("click",async()=>{
      await navigator.clipboard.writeText(text);
      $("copy-invitation-message").textContent="تم نسخ بيانات الحسابين";
    });
    form.reset();
    message("admin-status","تم إنشاء حساب الطالب وحساب ولي الأمر وربطهما بنجاح. انسخ بيانات الدخول وأرسل كل حساب لصاحبه.");
    await loadAdminData();
  } catch(error) {
    console.error("Create linked parent/student accounts failed:",error);
    if(!committed) {
      // Remove any newly created Auth users if the Firestore records could not be committed.
      const cleanup=[];
      if(createdStudent && studentCreatorAuth.currentUser?.uid===studentUid) cleanup.push(deleteUser(studentCreatorAuth.currentUser).catch(()=>null));
      if(createdParent && parentCreatorAuth.currentUser?.uid===parentUid) cleanup.push(deleteUser(parentCreatorAuth.currentUser).catch(()=>null));
      await Promise.all(cleanup);
    }
    const detail=error.code==="auth/email-already-in-use"
      ? (createdParent ? "اسم المستخدم الذي اخترته للطالب مستخدم مسبقًا." : "بريد ولي الأمر مستخدم مسبقًا. استخدم الحساب الموجود أو بريدًا آخر.")
      : error.code==="auth/invalid-email" ? "صيغة بريد ولي الأمر غير صحيحة."
      : error.code==="auth/weak-password" ? "إحدى كلمتي المرور أقصر من 6 أحرف."
      : error.code==="permission-denied" ? "تم إنشاء بيانات الدخول لكن رفضت قواعد Firestore حفظ الربط. أرسل هذه الرسالة للمشرف ولا تعِد المحاولة قبل مراجعة القواعد."
      : "تعذر إكمال إنشاء الحسابين. راجع رسالة الخطأ في سجل المتصفح قبل إعادة المحاولة.";
    message("admin-status",detail,true);
  } finally {
    if(parentCreatorAuth.currentUser) await signOut(parentCreatorAuth).catch(()=>{});
    if(studentCreatorAuth.currentUser) await signOut(studentCreatorAuth).catch(()=>{});
    button.disabled=false; button.textContent="إنشاء حساب الطالب وولي الأمر وربطهما";
  }
}

async function loadAdminData() {
  try {
    const [learners,acceptances]=await Promise.all([
      getDocs(collection(db,"learners")),
      getDocs(collection(db,"invitationAcceptances"))
    ]);
    $("academy-learners").innerHTML=learners.empty
      ? "<p>لا يوجد متعلمون بعد.</p>"
      : learners.docs.map(s=>{const d=s.data();return `<article class="technical-test-card"><strong>${safe(d.name)}</strong><p>${safe(d.grade)} · ${safe(d.guardianName)}</p><p>المستوى: ${safe(d.planLevel || "بانتظار تحديد المستوى")}</p><p>اسم مستخدم الطالب: ${safe(d.studentUsername || "غير مسجل")}</p><small>معرّف الملف: ${safe(s.id)}</small></article>`;}).join("");
    const pending=acceptances.docs.filter(s=>s.data().status==="pending");
    $("invitation-acceptances").innerHTML=pending.length
      ? pending.map(s=>{const d=s.data();return `<article class="technical-test-card"><strong>طلب ربط: ${safe(d.learnerName || d.learnerId)}</strong><p>ولي الأمر: ${safe(d.parentEmail || d.parentUid)}</p><button type="button" class="login-submit" data-approve="${safe(s.id)}">اعتماد الربط</button></article>`;}).join("")
      : "<p>لا توجد طلبات معلقة حاليًا.</p>";
    $("invitation-acceptances").querySelectorAll("[data-approve]").forEach(b=>b.addEventListener("click",()=>approveAcceptance(b.dataset.approve,b)));
    await loadPlacementReviews();
  } catch(error) {
    console.error("Admin data load failed:",error);
    message("admin-status","تعذر تحميل بيانات الإدارة. تحقق من قواعد Firestore.",true);
  }
}


async function loadPlacementReviews() {
  const host=$("placement-review-list");
  if(!host) return;
  host.innerHTML='<p class="student-loading">جارٍ تحميل نتائج تحديد المستوى...</p>';
  try {
    const attempts=await getDocs(collectionGroup(db,"placementAttempts"));
    const pending=attempts.docs.filter(s=>s.data().status==="submitted_for_review");
    if(!pending.length){host.innerHTML="<p>لا توجد نتائج تنتظر الاعتماد حاليًا.</p>";return;}
    const cards=[];
    for(const attempt of pending){
      const parts=attempt.ref.path.split("/");
      if(parts.length!==6 || parts[0]!=="parents" || parts[2]!=="students") continue;
      const parentUid=parts[1], studentId=parts[3];
      const profileSnap=await getDoc(doc(db,"parents",parentUid,"students",studentId));
      const profile=profileSnap.exists()?profileSnap.data():{};
      const d=attempt.data(), skills=d.skillScores||{};
      const labels={grammar:"القواعد",vocabulary:"المفردات",reading:"القراءة",listening:"الاستماع"};
      const skillHtml=Object.entries(labels).map(([key,label])=>`<span>${label}: <strong>${Number.isFinite(skills[key])?skills[key]+"%":"—"}</strong></span>`).join("");
      const date=d.completedAt?.toDate?.()?.toLocaleString("ar-SA")||"—";
      cards.push(`<article class="technical-test-card">
        <h4>${safe(profile.name||"متعلم")}</h4><p>${safe(profile.grade||"")}</p>
        <p>النتيجة: <strong>${Number.isFinite(d.overallScore)?d.overallScore+"%":"—"}</strong> · المستوى المقترح: <strong>${safe(d.provisionalLevel||"—")}</strong></p>
        <div class="parent-skill-grid">${skillHtml}</div><small>تاريخ الاختبار: ${safe(date)}</small>
        <p>حالة النتيجة: بانتظار اعتماد المشرف</p>
        <button type="button" class="login-submit" data-approve-placement="B2" data-parent="${safe(parentUid)}" data-student="${safe(studentId)}" data-attempt="${safe(attempt.id)}">اعتماد B2 وبدء المسار</button>
      </article>`);
    }
    host.innerHTML=cards.join("")||"<p>لا توجد نتائج معلقة قابلة للعرض.</p>";
    host.querySelectorAll("[data-approve-placement]").forEach(button=>button.addEventListener("click",()=>approvePlacementLevel(button)));
  } catch(error) {
    console.error("Placement review load failed:",error);
    host.innerHTML='<p class="error">تعذر تحميل النتائج. تأكد من نشر قواعد Firestore المحدّثة.</p>';
  }
}

async function approvePlacementLevel(button) {
  if(auth.currentUser?.uid!==ADMIN_UID){message("admin-status","اعتماد المستوى متاح للمشرف فقط.",true);return;}
  const parentUid=button.dataset.parent, studentId=button.dataset.student, attemptId=button.dataset.attempt;
  if(!parentUid||!studentId||!attemptId) return;
  button.disabled=true;button.textContent="جارٍ اعتماد B2...";
  try{
    const profileRef=doc(db,"parents",parentUid,"students",studentId);
    const attemptRef=doc(profileRef,"placementAttempts",attemptId);
    const [profileSnap,attemptSnap]=await Promise.all([getDoc(profileRef),getDoc(attemptRef)]);
    if(!profileSnap.exists()||!attemptSnap.exists())throw new Error("ملف الطالب أو محاولة الاختبار غير موجودة.");
    if(attemptSnap.data().status!=="submitted_for_review")throw new Error("المحاولة ليست بانتظار المراجعة.");
    const batch=writeBatch(db);
    batch.update(profileRef,{
      cefrLevel:"B2",assignedPlanLevel:"B2",
      placementTestStatus:"reviewed",learningStatus:"active",
      placementReviewedLevel:"B2",placementReviewedAt:serverTimestamp(),
      placementReviewedBy:auth.currentUser.uid
    });
    batch.update(attemptRef,{
      status:"reviewed",reviewedLevel:"B2",
      reviewedAt:serverTimestamp(),reviewedBy:auth.currentUser.uid
    });
    await batch.commit();
    message("admin-status","تم اعتماد مستوى B2 بنجاح. سيظهر مسار أحمد عند تحديث صفحة الطالب.");
    await loadAdminData();
  }catch(error){
    console.error("Placement approval failed:",error);
    message("admin-status",error.code==="permission-denied"
      ?"رفضت قواعد Firestore عملية الاعتماد. انشر ملف firestore.rules المحدّث ثم أعد المحاولة."
      :"تعذر اعتماد المستوى: "+(error.message||"خطأ غير معروف"),true);
    button.disabled=false;button.textContent="إعادة محاولة اعتماد B2";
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
