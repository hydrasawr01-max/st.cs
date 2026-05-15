function showDetails(lang) {
    const title = document.getElementById('lang-title');
    const desc = document.getElementById('lang-desc');
    const box = document.getElementById('details-box');

    const info = {
        'java': {
            title: "تحدي الجافا (Backend Master)",
            desc: "المسابقة تشمل كتابة خوارزميات معقدة، التعامل مع المصفوفات ثنائية الأبعاد (2D Arrays)، وحل مشكلات البرمجة الكائنية (OOP).",
            color: "#e67e22"
        },
        'javascript': {
            title: "تحدي الويب (Frontend Ninja)",
            desc: "عليك بناء واجهة تفاعلية باستخدام JavaScript الخام، مع التركيز على الـ DOM والتعامل مع الـ APIs والأنيميشن الاحترافي.",
            color: "#f1c40f"
        },
        'python': {
            title: "تحدي البيانات (Data Wizard)",
            desc: "استخدم بايثون لتحليل البيانات وبناء نماذج ذكاء اصطناعي بسيطة في أقل وقت ممكن.",
            color: "#3498db"
        },
        'cpp': {
            title: "تحدي الأداء (System Guru)",
            desc: "اختبر سرعتك في حل المسائل الرياضية المعقدة وإدارة الذاكرة باستخدام لغة ++C القوية.",
            color: "#9b59b6"
        }
    };

    // إضافة تأثير انيميشن خفيف عند التغيير
    box.style.opacity = 0;
    
    setTimeout(() => {
        title.innerText = info[lang].title;
        desc.innerText = info[lang].desc;
        box.style.borderLeftColor = info[lang].color;
        box.style.opacity = 1;
    }, 200);
}