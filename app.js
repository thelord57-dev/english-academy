import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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

function showNotice(message) {
  notice.hidden = false;
  notice.textContent = message;
  notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
      parentPanel.hidden = true;
      showNotice("بوابة الطالب قيد التجهيز. سنفعّل دخول الطلاب بعد تجهيز حسابات الأبناء واختبارات تحديد المستوى.");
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
    }
  } catch (error) {
    console.error("تعذر تحميل مساحة ولي الأمر:", error);
  }
});