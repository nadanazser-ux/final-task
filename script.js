// =========================================
// ملف الجافاسكربت: script.js
// =========================================

// 1) الحصول على العناصر من الصفحة عن طريق الـ id
var welcomeBtn = document.getElementById("welcomeBtn");
var colorBtn = document.getElementById("colorBtn");
var welcomeMessage = document.getElementById("welcomeMessage");

// 2) قائمة بألوان هادئة للخلفية
var colors = ["#eaf2fb", "#e8f5e9", "#fff8e1", "#fce4ec", "#ede7f6", "#e0f2f1"];

// رقم اللون الحالي في القائمة (نبدأ من 0 وهو اللون الأول)
var colorIndex = 0;

// 3) زر الترحيب: عند الضغط تظهر الرسالة داخل الصفحة
welcomeBtn.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلاً وسهلاً بك في صفحتي البحثية عن لغة CSS 🌟";
    welcomeMessage.classList.add("show");
});

// 4) زر تغيير اللون: عند كل ضغطة ننتقل إلى اللون التالي
colorBtn.addEventListener("click", function () {
    colorIndex = colorIndex + 1;

    // إذا وصلنا لآخر لون نرجع للون الأول
    if (colorIndex >= colors.length) {
        colorIndex = 0;
    }

    document.body.style.backgroundColor = colors[colorIndex];
});
