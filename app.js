const notice = document.getElementById("portal-notice");

document.querySelectorAll("[data-panel]").forEach((card) => {
  card.addEventListener("click", () => {
    const portal = card.dataset.panel;
    notice.hidden = false;

    if (portal === "student") {
      notice.textContent = "بوابة الطالب قيد التجهيز. سنربطها بتسجيل الدخول واختبار تحديد المستوى في الخطوة التالية.";
    } else {
      notice.textContent = "بوابة ولي الأمر قيد التجهيز. سنفعّل تسجيل الدخول الآمن ولوحة متابعة الأبناء بعد إعداد صلاحيات قاعدة البيانات.";
    }

    notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
