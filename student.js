import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc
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

    message.hidden = true;
    currentLoadedUid = user.uid;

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

  if (user) {

    await loadStudentSpace(user);

    if (homeCard.hidden) {
      loginCard.hidden = false;
    }

  } else {

    currentLoadedUid = null;
    loginCard.hidden = false;

  }

  loadingScreen.hidden = true;

});
