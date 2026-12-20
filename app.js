import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc, getDocs, collection, setDoc, deleteDoc, deleteField, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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

const notice = document.getElementById("portal-notice");
const parentPanel = document.getElementById("parent-panel");
const parentForm = document.getElementById("parent-login-form");
const parentMessage = document.getElementById("parent-message");
const parentDashboard = document.getElementById("parent-dashboard");
const loginButton = document.getElementById("parent-login-button");
const studentsList = document.getElementById("students-list");
const familyTab = document.getElementById("family-tab");
const communityTab = document.getElementById("community-tab");
const familySection = document.getElementById("family-section");
const communitySection = document.getElementById("community-section");
const OWNER_PARENT_UID = "9QhtNcRsynQnHWTzi6hMbBLFp8f2";

function activateDashboardTab(tab) {
  const showFamily = tab === "family";
  familySection.hidden = !showFamily;
  communitySection.hidden = showFamily;
  familyTab.classList.toggle("active", showFamily);
  communityTab.classList.toggle("active", !showFamily);
  familyTab.setAttribute("aria-selected", String(showFamily));
  communityTab.setAttribute("aria-selected", String(!showFamily));
}
familyTab.addEventListener("click", () => activateDashboardTab("family"));
communityTab.addEventListener("click", () => activateDashboardTab("community"));
communityTab.addEventListener("click", () => {
  if (auth.currentUser?.uid === OWNER_PARENT_UID) loadTechnicalTestProfile();
});

async function loadTechnicalTestProfile() {
  const container = document.getElementById("technical-test-profile");
  const user = auth.currentUser;
  if (!container || !user) return;
  container.innerHTML = '<p class="student-loading">جارٍ تحميل الحساب التجريبي...</p>';
  try {
    const ref = doc(db, "parents", user.uid, "students", "techtest");
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) {
      container.innerHTML = '<p class="student-loading">لا يوجد ملف للحساب التقني مرتبط بولي الأمر الحالي.</p>';
      return;
    }
    const data = snapshot.data() || {};
    const score = Number.isFinite(data.placementScore) ? data.placementScore + "%" : "لم تُسجل نتيجة";
    const level = data.placementProvisionalLevel || "غير محدد";
    const status = data.placementTestStatus === "completed" ? "أكمل الاختبار التشخيصي" : "حساب تجريبي";
    container.innerHTML = `
      <article class="technical-test-card">
        <div class="technical-test-heading">
          <div class="student-avatar">ت</div>
          <div><span class="technical-test-label">حساب تجريبي</span><h4>${data.name || "اختبار تقني"}</h4><small>techtest</small></div>
        </div>
        <div class="technical-test-details">
          <span>الحالة: <strong>${status}</strong></span>
          <span>آخر نتيجة محفوظة: <strong>${score}</strong></span>
          <span>المؤشر المبدئي: <strong>${level}</strong> — غير معتمد</span>
        </div>
        <p class="technical-test-note">مخصص لاختبار وظائف الأكاديمية، ولا يدخل ضمن إحصائيات الأبناء أو المتعلمين الحقيقيين.</p>
      </article>`;
  } catch (error) {
    console.error("تعذر تحميل ملف الحساب التقني:", error);
    container.innerHTML = '<p class="student-loading">تعذر قراءة ملف الحساب التقني. لم يتم تغيير أي بيانات.</p>';
  }
}



const initialStudents = [
  { id: "mohammed", name: "محمد", grade: "ثالث متوسط", gradeCode: "G9" },
  { id: "amer", name: "عامر", grade: "أول متوسط", gradeCode: "G7" }
];

function showNotice(message) {
  notice.hidden = false;
  notice.textContent = message;
  notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderParentAnalytics(records) {
  const completed = records.filter(item => item.data.placementTestStatus === "completed");
  const pendingReview = completed.filter(item => !item.data.cefrLevel);
  const scores = completed.map(item => item.data.placementScore).filter(value => Number.isFinite(value));
  const average = scores.length ? Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length) : null;
  const skillLabels = { grammar: "القواعد", vocabulary: "المفردات", reading: "القراءة", listening: "الاستماع" };
  const skillAverages = Object.entries(skillLabels).map(([key, label]) => {
    const values = completed.map(item => item.data.placementSkillScores?.[key]).filter(value => Number.isFinite(value));
    return { label, score: values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null, count: values.length };
  });
  const completion = records.length ? Math.round(completed.length / records.length * 100) : 0;
  const analytics = document.getElementById("parent-analytics");
  if (!analytics) return;
  analytics.innerHTML = `
    <section class="parent-analytics-panel" aria-labelledby="analytics-title">
      <div class="analytics-heading">
        <div><span class="eyebrow">LEARNING OVERVIEW</span><h4 id="analytics-title">المؤشرات والتحليلات التعليمية</h4></div>
        <span class="analytics-updated">ملخص الملفات الحالية</span>
      </div>
      <div class="analytics-metrics">
        <div class="analytics-metric"><span>إجمالي الأبناء</span><strong>${records.length}</strong><small>ملفات تعليمية</small></div>
        <div class="analytics-metric"><span>أكملوا التشخيص</span><strong>${completed.length} / ${records.length}</strong><small>نسبة الإنجاز ${completion}%</small></div>
        <div class="analytics-metric"><span>بانتظار المراجعة</span><strong>${pendingReview.length}</strong><small>لم يعتمد المستوى النهائي</small></div>
        <div class="analytics-metric"><span>متوسط النتيجة المسجلة</span><strong>${average === null ? "—" : average + "%"}</strong><small>${scores.length ? "من النتائج المحفوظة" : "لا توجد درجات محفوظة كافية"}</small></div>
      </div>
      <div class="analytics-skills">
        <div class="analytics-subheading"><strong>متوسط أداء المهارات</strong><span>يُحسب من الدرجات المسجلة فقط</span></div>
        <div class="analytics-skill-list">
          ${skillAverages.map(skill => `
            <div class="analytics-skill">
              <div><span>${skill.label}</span><strong>${skill.score === null ? "—" : skill.score + "%"}</strong></div>
              <div class="analytics-track"><i style="width:${skill.score === null ? 0 : skill.score}%"></i></div>
              <small>${skill.count ? "عدد النتائج المحتسبة: " + skill.count : "لا توجد بيانات محفوظة لهذه المهارة"}</small>
            </div>`).join("")}
        </div>
      </div>
      <p class="analytics-note">المؤشرات وصفية لمتابعة التقدم، ولا تمثل اعتمادًا نهائيًا لمستوى CEFR. لا تُحتسب البيانات غير المسجلة على أنها صفر.</p>
    </section>`;
}

async function loadStudentProfiles(user) {
  studentsList.innerHTML = '<p class="student-loading">جارٍ تجهيز ملفات الأبناء...</p>';
  try {
    const parentRef = doc(db, "parents", user.uid);
    for (const student of initialStudents) {
      const studentRef = doc(db, "parents", user.uid, "students", student.id);
      const snapshot = await getDoc(studentRef);
      if (!snapshot.exists()) {
        await setDoc(studentRef, {
          name: student.name,
          grade: student.grade,
          gradeCode: student.gradeCode,
          cefrLevel: null,
          placementTestStatus: "not_started",
          learningStatus: "ready_for_placement",
          createdAt: serverTimestamp()
        });
      }
    }
    const cards = [];
    const studentRecords = [];
    for (const student of initialStudents) {
      const studentRef = doc(db, "parents", user.uid, "students", student.id);
      const snapshot = await getDoc(studentRef);
      const data = snapshot.data() || student;
      let completedLessons = null;
      let masteryLessons = null;
      let masteryAverage = null;
      let recentWork = [];
      let activityDays = 0;
      let startedLessons = 0;
      let activityDataAvailable = false;
      let activityToday = false;
      let lastActiveAt = null;
      const activeCalendarDays = new Set();
      const stationDayCounts = {vocabulary:0,grammar:0,reading:0,listening:0,speaking:0,writing:0,quiz:0};
      try {
        try {
          const activitySnapshot = await getDocs(
            collection(db, "parents", user.uid, "students", student.id, "learningPlanVersions", "foundation-v2", "activity")
          );
          activityDataAvailable = true;
          startedLessons = activitySnapshot.size;
          const now = new Date();
          const todayKey = [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
          activitySnapshot.docs.forEach(activityDoc => {
            const activity = activityDoc.data();
            const activeDate = activity.lastActiveAt?.toDate?.();
            if (activeDate) {
              if (!lastActiveAt || activeDate > lastActiveAt) lastActiveAt = activeDate;
              const activeKey = [activeDate.getFullYear(),String(activeDate.getMonth()+1).padStart(2,"0"),String(activeDate.getDate()).padStart(2,"0")].join("-");
              activeCalendarDays.add(activeKey);
              if (activeKey === todayKey) activityToday = true;
            }
            (activity.stationCompleted || []).forEach(kind => {
              if (Object.prototype.hasOwnProperty.call(stationDayCounts,kind)) stationDayCounts[kind] += 1;
            });
          });
          activityDays = activeCalendarDays.size;
        } catch (activityError) {
          console.warn("Daily attendance is not readable yet; publish the activity rules:", activityError);
        }
        const progressSnapshot = await getDocs(
          collection(db, "parents", user.uid, "students", student.id, "learningPlanVersions", "foundation-v2", "progress")
        );
        completedLessons = progressSnapshot.docs.filter(item =>
          item.data().status === "completed"
        ).length;
        const assessmentSnapshot = await getDocs(
          collection(db, "parents", user.uid, "students", student.id, "learningPlanVersions", "foundation-v2", "assessments")
        );
        const assessments = assessmentSnapshot.docs.map(item => item.data()).filter(item => item.passed === true);
        masteryLessons = assessments.length;
        masteryAverage = assessments.length
          ? Math.round(assessments.reduce((sum,item)=>sum+(item.percentage||0),0)/assessments.length)
          : null;
        const workSnapshot = await getDocs(
          collection(db, "parents", user.uid, "students", student.id, "learningPlanVersions", "foundation-v2", "work")
        );
        recentWork = workSnapshot.docs.map(item => item.data()).sort((a,b) =>
          (b.submittedAt?.toMillis?.() || 0) - (a.submittedAt?.toMillis?.() || 0)
        ).slice(0, 4);
      } catch (progressError) {
        // لا نعطّل لوحة ولي الأمر إذا لم تُنشر صلاحيات التقدم الجديدة بعد.
        console.warn("Daily progress is not readable yet:", progressError);
      }
      const progressPercent = completedLessons === null
        ? null
        : Math.round(completedLessons / 28 * 100);
      studentRecords.push({ student, data, completedLessons });

      const safeText = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      }[char]));
      const workSummary = recentWork.length
        ? '<section class="parent-student-work"><h6>أحدث أعمال الطالب</h6>' + recentWork.map(item =>
            '<details class="parent-work-item"><summary>' +
            (item.type === "writing" ? "✍️ كتابة" : "🎙️ تأمل التحدث") + ' — ' + safeText(item.lessonTitle) +
            '</summary><p><strong>المهمة:</strong> ' + safeText(item.prompt) +
            '</p><p class="parent-work-response">' + safeText(item.response) + '</p></details>'
          ).join("") + '</section>'
        : '<p class="parent-work-empty">لم تُحفظ أعمال كتابية أو تأملات تحدث بعد.</p>';
      const skillLabels = {grammar:"القواعد",vocabulary:"المفردات",reading:"القراءة",listening:"الاستماع"};
      const skillScores = data.placementSkillScores || {};
      const hasPlacementResult = ["completed","reviewed"].includes(data.placementTestStatus);
      const skillSummary = hasPlacementResult
        ? `<div class="parent-result-details">
            <div class="parent-result-overall"><span>النتيجة التشخيصية</span><strong>${Number.isFinite(data.placementScore) ? data.placementScore + "%" : "—"}</strong></div>
            <p>المؤشر المبدئي: <strong>${data.placementProvisionalLevel || "قيد المراجعة"}</strong> <span>— مستوى مقترح</span></p>
            <div class="parent-skill-grid">${Object.entries(skillLabels).map(([key,label]) => `<div><span>${label}</span><strong>${Number.isFinite(skillScores[key]) ? skillScores[key] + "%" : "—"}</strong></div>`).join("")}</div>
            <small>المستوى النهائي: ${data.placementTestStatus === "reviewed" ? (data.cefrLevel || "—") + " — معتمد" : "بانتظار اعتماد المشرف"}</small>
          </div>`
        : "";
      cards.push(`
        <article class="student-card-item">
          <div class="student-card-top">
            <div class="student-avatar">${student.name.slice(0,1)}</div>
            <div><h5>${student.name}</h5><div class="student-grade">${data.grade || student.grade}</div></div>
          </div>
          <div class="student-status"><strong>الحالة التعليمية:</strong> ${data.placementTestStatus === "reviewed" ? "تمت مراجعة اختبار تحديد المستوى واعتماد المستوى" : data.placementTestStatus === "completed" ? "أكمل اختبار تحديد المستوى — بانتظار اعتماد المشرف" : "بانتظار اختبار تحديد المستوى"}<br><strong>المستوى المعتمد:</strong> ${data.cefrLevel || "لم يُحدد بعد"}</div>
          <div class="parent-learning-progress">
            <div><strong>إنجاز المنهج اليومي</strong><span>${completedLessons === null ? "بانتظار تفعيل المزامنة" : completedLessons + " / 28 يومًا · " + progressPercent + "%"}</span></div>
            <div class="analytics-track"><i style="width:${progressPercent === null ? 0 : progressPercent}%"></i></div>
          </div>
          <div class="parent-learning-progress">
            <div><strong>اختبارات إتقان الدروس</strong><span>${masteryLessons === null ? "بانتظار تفعيل المزامنة" : masteryLessons + " درسًا مجتازًا" + (masteryAverage === null ? "" : " · متوسط " + masteryAverage + "%")}</span></div>
          </div>
          <section class="parent-activity-panel">
            <h6>الحضور والنشاط التعليمي</h6>
            <div class="parent-activity-metrics">
              <div><span>بدأ نشاطًا اليوم؟</span><strong class="${activityToday ? "activity-present" : "activity-absent"}">${activityToday ? "نعم" : activityDataAvailable ? "لا" : "—"}</strong></div>
              <div><span>أيام التعلم المسجلة</span><strong>${activityDataAvailable ? activityDays : "—"}</strong></div>
              <div><span>آخر نشاط مسجل</span><strong>${lastActiveAt ? lastActiveAt.toLocaleString("ar-SA",{dateStyle:"medium",timeStyle:"short"}) : activityDataAvailable ? "لا يوجد" : "بانتظار تفعيل التسجيل"}</strong></div>
            </div>
            <p>الدروس المكتملة: <strong>${completedLessons === null ? "—" : completedLessons + " من 28"}</strong> · الدروس التي بدأها: <strong>${activityDataAvailable ? startedLessons : "—"}</strong></p>
            <div class="parent-station-coverage">
              ${Object.entries({vocabulary:"المفردات",grammar:"القواعد",reading:"القراءة",listening:"الاستماع",speaking:"النطق",writing:"الكتابة",quiz:"المراجعة"}).map(([key,label])=>{const pct=startedLessons?Math.round(stationDayCounts[key]/startedLessons*100):0;return `<span>${label}: <b>${activityDataAvailable ? stationDayCounts[key] + " من " + startedLessons + " · " + pct + "%" : "—"}</b></span>`;}).join("")}
            </div>
            <small>النسب هنا تقيس إنجاز أنشطة المحطة في الدروس التي بدأها الطالب، وليست درجة إتقان نهائية. يُسجّل الحضور عند بدء نشاط تعليمي داخل الدرس، وليس بمجرد فتح صفحة تسجيل الدخول.</small>
          </section>
          ${skillSummary}
          ${workSummary}
        </article>`);
    }
    studentsList.innerHTML = cards.join("");
    renderParentAnalytics(studentRecords);

  } catch (error) {
    console.error("تعذر تحميل ملفات الأبناء:", error);
    studentsList.innerHTML = '<p class="student-loading">تعذر تحميل الملفات. تحقق من اتصال قاعدة البيانات وصلاحياتها.</p>';
  }
}

async function updateStudentPlacementReset(studentRef) {
  const { updateDoc } = await import("https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js");
  await updateDoc(studentRef, {
    placementTestStatus: "not_started",
    cefrLevel: null,
    placementResultId: deleteField(),
    placementScore: deleteField(),
    placementUpdatedAt: deleteField(),
    learningStatus: "ready_for_placement"
  });
}

async function configureParentDashboard(user) {
  const isOwner = user.uid === OWNER_PARENT_UID;
  familyTab.hidden = !isOwner;
  familySection.hidden = !isOwner;
  communityTab.hidden = false;
  const technicalProfile = document.getElementById("technical-test-profile");
  if (technicalProfile) technicalProfile.hidden = !isOwner;

  if (isOwner) {
    activateDashboardTab("family");
    await loadStudentProfiles(user);
  } else {
    activateDashboardTab("community");
    const heading = document.querySelector("#community-section .community-intro p");
    if (heading) heading.textContent = "هنا تظهر ملفات المتعلمين الذين ربط المشرف حسابك بهم بعد موافقتك.";
  }
}

function showParentMessage(message, isError = false) {
  parentMessage.hidden = false;
  parentMessage.textContent = message;
  parentMessage.classList.toggle("error", isError);
}

document.querySelectorAll("[data-panel]").forEach((card) => {
  card.addEventListener("click", () => {
    const portal = card.dataset.panel;
    notice.hidden = true;

    if (portal === "student") {
      window.location.href = "student.html";
      return;
    }

    parentPanel.hidden = false;
    parentPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("parent-email").focus();
  });
});

document.getElementById("close-parent").addEventListener("click", () => {
  parentPanel.hidden = true;
});

parentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = parentForm.email.value.trim();
  const password = parentForm.password.value;

  loginButton.disabled = true;
  loginButton.textContent = "جارٍ التحقق...";
  parentMessage.hidden = true;

  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const user = credential.user;
    const parentRef = doc(db, "parents", user.uid);
    const parentSnapshot = await getDoc(parentRef);

    if (!parentSnapshot.exists()) {
      await setDoc(parentRef, {
        email: user.email || email,
        role: "parent",
        createdAt: serverTimestamp()
      });
    }

    parentForm.hidden = true;
    parentDashboard.hidden = false;
    showParentMessage("تم تسجيل الدخول وربط مساحة ولي الأمر بنجاح.");
    await configureParentDashboard(user);
  } catch (error) {
    let message = "تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور ثم حاول مجددًا.";
    if (error.code === "auth/too-many-requests") {
      message = "تمت محاولات كثيرة. انتظر قليلًا ثم حاول مجددًا.";
    } else if (error.code === "auth/network-request-failed") {
      message = "تعذر الاتصال. تحقق من الإنترنت وحاول مجددًا.";
    }
    showParentMessage(message, true);
  } finally {
    loginButton.disabled = false;
    loginButton.textContent = "تسجيل الدخول";
  }
});

document.getElementById("parent-logout").addEventListener("click", async () => {
  await signOut(auth);
  parentDashboard.hidden = true;
  parentForm.hidden = false;
  parentForm.reset();
  parentMessage.hidden = true;
  parentPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  // Keep an existing authenticated session visible as the parent portal.
  try {
    const parentRef = doc(db, "parents", user.uid);
    const parentSnapshot = await getDoc(parentRef);
    if (parentSnapshot.exists()) {
      parentForm.hidden = true;
      parentDashboard.hidden = false;
      parentPanel.hidden = false;
      showParentMessage("أنت مسجل الدخول بالفعل.");
      await configureParentDashboard(user);
    }
  } catch (error) {
    console.error("تعذر تحميل مساحة ولي الأمر:", error);
  }
});