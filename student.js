import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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
const loginCard = document.getElementById("student-login-card");
const homeCard = document.getElementById("student-home-card");
const form = document.getElementById("student-login-form");
const button = document.getElementById("student-login-button");
const message = document.getElementById("student-login-message");

function showMessage(text, error = false) {
  message.hidden = false;
  message.textContent = text;
  message.classList.toggle("error", error);
}


async function loadStudentSpace(user) {
  try {
    const accountSnap = await getDoc(doc(db, "studentAccounts", user.uid));

    if (!accountSnap.exists()) {
      showMessage("تعذر العثور على ربط حساب الطالب. الجلسة ما زالت محفوظة، يرجى مراجعة ولي الأمر.", true);
      return;
    }

    const account = accountSnap.data();

    if (!account.parentUid || !account.studentId) {
      showMessage("بيانات ربط الحساب غير مكتملة. الجلسة ما زالت محفوظة، يرجى مراجعة ولي الأمر.", true);
      return;
    }

    const profileSnap = await getDoc(
      doc(db, "parents", account.parentUid, "students", account.studentId)
    );

    if (!profileSnap.exists()) {
      showMessage("تعذر العثور على الملف التعليمي. الجلسة ما زالت محفوظة.", true);
      return;
    }

    const profile = profileSnap.data();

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

  } catch (error) {
    console.error("Student profile load failed:", error);
    showMessage("تعذر تحميل ملفك. لم يتم تسجيل خروجك. يرجى مراجعة ولي الأمر.", true);
  }
}
(user);
  } else {
    currentLoadedUid = null;
    homeCard.hidden = true;
    loginCard.hidden = false;
  }
});
