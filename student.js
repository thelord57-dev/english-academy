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
      await signOut(auth);
      showMessage("تم التحقق من الحساب، لكن لم يُربط بعد بملف الطالب. أكمل ربط الحساب من إعدادات ولي الأمر أولًا.", true);
      return;
    }
    const account = accountSnap.data();
    if (!account.parentUid || !account.studentId) {
      await signOut(auth);
      showMessage("بيانات ربط الحساب غير مكتملة. يرجى مراجعة ولي الأمر.", true);
      return;
    }
    const profileSnap = await getDoc(doc(db, "parents", account.parentUid, "students", account.studentId));
    if (!profileSnap.exists()) {
      await signOut(auth);
      showMessage("لم نعثر على الملف التعليمي المرتبط بهذا الحساب. يرجى مراجعة ولي الأمر.", true);
      return;
    }
    const profile = profileSnap.data();
    document.getElementById("student-greeting").textContent = "مرحبًا يا " + (profile.name || "طالبنا المبدع");
    document.getElementById("student-grade").textContent = profile.grade || "—";
    document.getElementById("student-level").textContent = profile.cefrLevel || "لم يحدد بعد";
    document.getElementById("student-status").textContent = profile.placementTestStatus === "completed" ? "الاختبار مكتمل — بانتظار المراجعة" : "بانتظار تحديد المستوى";
    document.getElementById("student-next-step").textContent = profile.placementTestStatus === "completed"
      ? "أحسنت! اكتمل الاختبار التشخيصي. ستُراجع النتيجة قبل اعتماد مستواك وبناء مسارك التعليمي."
      : "خطوتك التالية هي إكمال اختبار تحديد المستوى.";
    loginCard.hidden = true;
    homeCard.hidden = false;
  } catch (error) {
    console.error("Student profile load failed:", error);
    showMessage("تعذر تحميل ملفك. قد تكون صلاحيات قاعدة البيانات لم تُحدّث بعد. أبلغ ولي الأمر.", true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = form.username.value.trim().toLowerCase();
  const password = form.password.value;
  if (!/^[a-z0-9._-]{3,32}$/.test(username)) {
    showMessage("استخدم اسم مستخدم من 3 إلى 32 حرفًا إنجليزيًا أو رقمًا.", true);
    return;
  }
  button.disabled = true;
  button.textContent = "جارٍ التحقق...";
  message.hidden = true;
  try {
    // The internal Firebase email is an alias; students only enter their username.
    const internalEmail = username + "@students.english-academy.invalid";
    const credential = await signInWithEmailAndPassword(auth, internalEmail, password);
    await loadStudentSpace(credential.user);
  } catch (error) {
    console.error("Student sign-in failed:", error);
    let text = "اسم المستخدم أو كلمة المرور غير صحيحة.";
    if (error.code === "auth/too-many-requests") text = "محاولات كثيرة. انتظر قليلًا ثم حاول مجددًا.";
    if (error.code === "auth/network-request-failed") text = "تعذر الاتصال بالإنترنت. حاول مجددًا.";
    showMessage(text, true);
  } finally {
    button.disabled = false;
    button.textContent = "دخول إلى الأكاديمية";
  }
});

document.getElementById("student-logout").addEventListener("click", async () => {
  await signOut(auth);
  homeCard.hidden = true;
  loginCard.hidden = false;
  form.reset();
  message.hidden = true;
});

let currentLoadedUid = null;

onAuthStateChanged(auth, async (user) => {
  if (user) {
    if (currentLoadedUid === user.uid) return;
    currentLoadedUid = user.uid;
    await loadStudentSpace(user);
  } else {
    currentLoadedUid = null;
    homeCard.hidden = true;
    loginCard.hidden = false;
  }
});
