import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, deleteField, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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

const initialStudents = [
  { id: "mohammed", name: "محمد", grade: "ثالث متوسط", gradeCode: "G9" },
  { id: "amer", name: "عامر", grade: "أول متوسط", gradeCode: "G7" }
];

function showNotice(message) {
  notice.hidden = false;
  notice.textContent = message;
  notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
    for (const student of initialStudents) {
      const studentRef = doc(db, "parents", user.uid, "students", student.id);
      const snapshot = await getDoc(studentRef);
      const data = snapshot.data() || student;
      const skillLabels = {grammar:"القواعد",vocabulary:"المفردات",reading:"القراءة",listening:"الاستماع"};
      const skillScores = data.placementSkillScores || {};
      const skillSummary = data.placementTestStatus === "completed"
        ? `<div class="parent-result-details">
            <div class="parent-result-overall"><span>النتيجة التشخيصية</span><strong>${Number.isFinite(data.placementScore) ? data.placementScore + "%" : "—"}</strong></div>
            <p>المؤشر المبدئي: <strong>${data.placementProvisionalLevel || "قيد المراجعة"}</strong> <span>— غير معتمد</span></p>
            <div class="parent-skill-grid">${Object.entries(skillLabels).map(([key,label]) => `<div><span>${label}</span><strong>${Number.isFinite(skillScores[key]) ? skillScores[key] + "%" : "—"}</strong></div>`).join("")}</div>
            <small>المستوى النهائي: ${data.cefrLevel || "بانتظار مراجعة ولي الأمر"}</small>
          </div>`
        : "";
      cards.push(`
        <article class="student-card-item">
          <div class="student-card-top">
            <div class="student-avatar">${student.name.slice(0,1)}</div>
            <div><h5>${student.name}</h5><div class="student-grade">${data.grade || student.grade}</div></div>
          </div>
          <div class="student-status"><strong>الحالة التعليمية:</strong> ${data.placementTestStatus === "completed" ? "أكمل اختبار تحديد المستوى" : "بانتظار اختبار تحديد المستوى"}<br><strong>المستوى المعتمد:</strong> ${data.cefrLevel || "لم يُحدد بعد"}</div>
          ${skillSummary}
          ${data.placementTestStatus !== "completed" ? `<a class="start-test-link" href="student.html">الانتقال إلى بوابة الطالب ←</a>` : ""}
          ${data.placementTestStatus === "completed" ? `<button class="reset-test-button" type="button" data-reset-student="${student.id}">مسح نتيجة الاختبار التجريبي</button>` : ""}
        </article>`);
    }
    studentsList.innerHTML = cards.join("");
    studentsList.querySelectorAll("[data-reset-student]").forEach(button => {
      button.addEventListener("click", async () => {
        const studentId = button.dataset.resetStudent;
        const profile = initialStudents.find(item => item.id === studentId);
        if (!profile || !confirm("سيتم حذف نتيجة الاختبار التجريبي المحفوظة وإعادة حالة الطالب إلى بانتظار الاختبار. هل تريد المتابعة؟")) return;
        button.disabled = true;
        button.textContent = "جارٍ مسح النتيجة...";
        try {
          const studentRef = doc(db, "parents", user.uid, "students", studentId);
          const studentSnapshot = await getDoc(studentRef);
          const studentData = studentSnapshot.data() || {};
          if (studentData.placementResultId) {
            await deleteDoc(doc(studentRef, "placementAttempts", studentData.placementResultId));
          }
          await updateStudentPlacementReset(studentRef);
          await loadStudentProfiles(user);
        } catch (error) {
          console.error("تعذر مسح نتيجة الاختبار:", error);
          button.disabled = false;
          button.textContent = "تعذر المسح — حاول مجددًا";
          alert("لم نتمكن من مسح النتيجة. تحقق من صلاحيات Firestore واتصال الإنترنت.");
        }
      });
    });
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
    await loadStudentProfiles(user);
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
      await loadStudentProfiles(user);
    }
  } catch (error) {
    console.error("تعذر تحميل مساحة ولي الأمر:", error);
  }
});