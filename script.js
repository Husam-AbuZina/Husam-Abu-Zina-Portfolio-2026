const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".topbar nav");
const rows = document.querySelectorAll(".experience-row");
const year = document.querySelector("#year");
const languageToggle = document.querySelector(".language-toggle");
const languageIcon = languageToggle.querySelector(".language-icon");
const languageLabel = languageToggle.querySelector(".language-label");

const arabic = {
  "Work": "الأعمال", "Experience": "الخبرات", "About": "نبذة عني", "Contact": "تواصل معي",
  "Software Engineer · Product Builder · Technical Founder": "مهندس برمجيات · مطوّر منتجات · مؤسس تقني",
  "I turn complex ideas into": "أحوّل الأفكار المعقّدة إلى", "clear digital products.": "منتجات رقمية واضحة.",
  "Web, mobile, backend systems, and immersive VR—designed with strong UI/UX judgment and built for real users.": "أطوّر حلول الويب وتطبيقات الهاتف والأنظمة الخلفية وتجارب الواقع الافتراضي الغامرة، بتصميم مدروس وتجربة استخدام قوية، لتخدم مستخدمين حقيقيين.",
  "See selected work": "شاهد أعمالي المختارة", "Work with me": "لنعمل معًا",
  "Available for remote roles and freelance work": "متاح للعمل عن بُعد والمشاريع المستقلة",
  "Hebron, Palestine": "الخليل، فلسطين", "3+ Years": "+3 سنوات", "Web · Mobile · VR": "ويب · تطبيقات · واقع افتراضي",
  "Selected work": "أعمال مختارة",
  "Projects that combine engineering, product thinking, and meaningful outcomes.": "مشاريع تجمع بين الهندسة والتفكير في المنتج وتحقيق أثر حقيقي.",
  "VR · Healthcare": "واقع افتراضي · رعاية صحية",
  "VR road-safety and therapy training for children with autism, Down syndrome, and developmental disorders.": "تدريب علاجي وتوعوي بالسلامة المرورية عبر الواقع الافتراضي للأطفال ذوي التوحّد ومتلازمة داون والاضطرابات النمائية.",
  "Mobile · SaaS": "تطبيقات · برمجيات خدمية",
  "A mobile and dashboard ecosystem with roles, session management, uploads, analytics, and backend APIs.": "منظومة متكاملة تضم تطبيقًا ولوحة تحكم، مع إدارة الصلاحيات والجلسات والملفات والتحليلات وواجهات برمجة خلفية.",
  "AI · Assistive Tech": "ذكاء اصطناعي · تقنيات مساعدة",
  "An assistive navigation system using GPS, AI, and sensors to support visually impaired users.": "نظام ملاحة مساعد يوظّف تحديد المواقع والذكاء الاصطناعي والمستشعرات لدعم ذوي الإعاقة البصرية.",
  "Kids · Mobile Game": "أطفال · لعبة هاتف",
  "An educational mobile game for children built through a remote multidisciplinary team.": "لعبة تعليمية للأطفال على الهاتف، طوّرها فريق متعدد التخصصات يعمل عن بُعد.",
  "Game Design": "تصميم الألعاب", "Leadership": "القيادة", "Mobile": "تطبيقات الهاتف",
  "Every role added a different layer: engineering, leadership, teaching, operations, or customer understanding.": "أضافت كل تجربة بُعدًا مختلفًا إلى مسيرتي: الهندسة أو القيادة أو التدريس أو العمليات أو فهم العملاء.",
  "Jun 2026 — Present": "يونيو 2026 — الآن", "Quality Control Specialist": "أخصائي ضبط جودة",
  "Precision, reporting, and production quality.": "الدقة وإعداد التقارير وضمان جودة الإنتاج.",
  "Conducted hourly inspections across production sections, measured product diameter and thickness using precision calipers, and documented defects, test results, and production-quality reports.": "أجريت فحوصات دورية كل ساعة في أقسام الإنتاج، وقست أقطار المنتجات وسماكتها باستخدام أدوات قياس دقيقة، ووثّقت العيوب ونتائج الاختبارات وتقارير جودة الإنتاج.",
  "Quality Control": "ضبط الجودة", "Reporting": "إعداد التقارير", "Operations": "العمليات",
  "Jun 2024 — Present": "يونيو 2024 — الآن", "Game Developer & Team Lead": "مطوّر ألعاب وقائد فريق",
  "Muffaker · Remote": "Muffaker · عن بُعد", "Educational mobile game for children.": "لعبة تعليمية للأطفال على الهاتف.",
  "Developed an educational mobile game for children, coordinated a remote team, removed development blockers, and supported timely delivery across disciplines.": "طوّرت لعبة تعليمية للأطفال على الهاتف، ونسّقت عمل فريق عن بُعد، وعالجت عوائق التطوير، وساعدت مختلف التخصصات على الالتزام بمواعيد التسليم.",
  "Game Development": "تطوير الألعاب", "Remote Work": "العمل عن بُعد", "Present": "الآن",
  "Freelance Software Engineer": "مهندس برمجيات مستقل", "Client Projects · BlankMobil": "مشاريع عملاء · BlankMobil",
  "Product delivery from frontend to deployment.": "تسليم المنتج من الواجهة الأمامية حتى النشر.",
  "Delivered mobile applications, React dashboards, backend APIs, deployment infrastructure, production fixes, and direct client support.": "أنجزت تطبيقات هاتف ولوحات تحكم بـ React وواجهات برمجة خلفية وبنية تحتية للنشر، إلى جانب إصلاح مشكلات بيئة الإنتاج وتقديم الدعم المباشر للعملاء.",
  "Deployment": "النشر", "Feb 2025 — Jan 2026": "فبراير 2025 — يناير 2026",
  "Sales & Customer Support": "المبيعات ودعم العملاء", "iQuick · Apple Store Partner": "iQuick · شريك متجر Apple",
  "Technical support and customer communication.": "الدعم التقني والتواصل مع العملاء.",
  "Handled customer-reported issues, explained Apple products clearly, escalated critical cases, and maintained calm communication under pressure.": "تعاملت مع المشكلات التي أبلغ عنها العملاء، وشرحت منتجات Apple بوضوح، وصعّدت الحالات الحرجة، وحافظت على تواصل هادئ تحت الضغط.",
  "Support": "الدعم", "Sales": "المبيعات", "Communication": "التواصل",
  "Aug 2024 — Sep 2025": "أغسطس 2024 — سبتمبر 2025", "Part-Time Lecturer": "محاضر بدوام جزئي",
  "Palestine Polytechnic University": "جامعة بوليتكنك فلسطين", "Complex topics explained with clarity.": "تبسيط الموضوعات المعقّدة وشرحها بوضوح.",
  "Delivered lectures in C++, Python, Docker, and Software Engineering. Designed learning materials, assignments, and exams for university students.": "قدّمت محاضرات في C++ وPython وDocker وهندسة البرمجيات، وأعددت مواد تعليمية وواجبات وامتحانات لطلبة الجامعة.",
  "Teaching": "التدريس", "Nov 2024 — Jan 2025": "نوفمبر 2024 — يناير 2025",
  "Graphic Designer & Operations Coordinator": "مصمم جرافيك ومنسق عمليات", "ZMZM Plastic Industries": "مصانع زمزم للبلاستيك",
  "Visual consistency meets daily operations.": "اتساق بصري يواكب متطلبات العمليات اليومية.",
  "Created branded visual materials, monitored production workflows, coordinated between workers and management, and handled customer communication.": "صمّمت مواد بصرية متسقة مع الهوية، وتابعت سير الإنتاج، ونسّقت بين العمّال والإدارة، وتولّيت التواصل مع العملاء.",
  "Graphic Design": "التصميم الجرافيكي", "Coordination": "التنسيق", "2023 — 2024": "2023 — 2024",
  "Co-Founder & Software Engineer": "شريك مؤسس ومهندس برمجيات",
  "Assistive technology using AI, GPS, and sensors.": "تقنية مساعدة توظّف الذكاء الاصطناعي وتحديد المواقع والمستشعرات.",
  "Built and integrated an assistive navigation system, coordinated system components, improved reliability, and contributed to a patent registration and first-place award.": "طوّرت ودمجت نظام ملاحة مساعدًا، ونسّقت مكوّنات النظام، وحسّنت موثوقيته، وأسهمت في تسجيل براءة اختراع والفوز بالمركز الأول.",
  "Sensors": "المستشعرات", "Unity VR Developer": "مطوّر واقع افتراضي باستخدام Unity",
  "VR therapy and road-safety training.": "تدريب علاجي وتوعوي بالسلامة المرورية عبر الواقع الافتراضي.",
  "Built immersive road-crossing scenarios, monitored system behavior, resolved runtime issues, and contributed to real-user pilot testing with 92% positive feedback.": "طوّرت سيناريوهات غامرة لعبور الطريق، وراقبت أداء النظام، وعالجت مشكلات التشغيل، وأسهمت في اختبارات تجريبية مع مستخدمين حقيقيين حققت رضا بنسبة 92٪.",
  "Feb 2023 — May 2023": "فبراير 2023 — مايو 2023", "Frontend Developer": "مطوّر واجهات أمامية",
  "React interfaces, debugging, and optimization.": "واجهات React ومعالجة الأخطاء وتحسين الأداء.",
  "Developed reusable React interface components, supported debugging, and improved frontend performance and user experience.": "طوّرت مكوّنات واجهة قابلة لإعادة الاستخدام باستخدام React، وأسهمت في معالجة الأخطاء وتحسين أداء الواجهة وتجربة المستخدم.",
  "Frontend": "واجهات أمامية", "Debugging": "معالجة الأخطاء", "May 2020 — Aug 2020": "مايو 2020 — أغسطس 2020",
  "Backend Node.js Intern": "متدرب تطوير أنظمة خلفية بـ Node.js", "Backend services, APIs, and AWS foundations.": "خدمات خلفية وواجهات برمجة وأساسيات AWS.",
  "Built backend services with Node.js and Express, implemented REST APIs, and worked with AWS services in a structured internship environment.": "طوّرت خدمات خلفية باستخدام Node.js وExpress، ونفّذت واجهات REST، وعملت مع خدمات AWS ضمن برنامج تدريب منظّم.",
  "About me": "نبذة عني",
  "I combine software engineering with strong communication, leadership, and UI judgment.": "أجمع بين هندسة البرمجيات ومهارات التواصل والقيادة والحسّ المتقدم في تصميم الواجهات.",
  "I am a Palestinian software engineer and technical founder based in Hebron. I work across web, mobile, backend systems, and immersive VR.": "أنا مهندس برمجيات فلسطيني ومؤسس تقني من مدينة الخليل. أعمل في تطوير الويب وتطبيقات الهاتف والأنظمة الخلفية وتجارب الواقع الافتراضي الغامرة.",
  "My strongest value is not one isolated technology—it is my ability to understand the problem, coordinate people, make product decisions, and carry the work into a usable release.": "لا تكمن أبرز نقاط قوتي في تقنية واحدة، بل في قدرتي على فهم المشكلة، وتنسيق عمل الفريق، واتخاذ قرارات المنتج، وتحويل العمل إلى إصدار عملي قابل للاستخدام.",
  "Computer Science GPA": "المعدل في علوم الحاسوب", "Typing WPM": "كلمة في الدقيقة بالكتابة",
  "Fluent languages": "لغتان بطلاقة", "Product domains": "مجالات للمنتجات",
  "Let’s create something useful.": "لنصنع شيئًا ذا قيمة.",
  "Have a role, client project, or product challenge?": "لديك فرصة عمل أو مشروع أو تحدٍ في منتجك؟"
};

const arabicAttributes = {
  "Toggle menu": "فتح أو إغلاق القائمة", "Core skills": "المهارات الأساسية", "Social profiles": "حسابات التواصل الاجتماعي",
  "GitHub profile": "حساب GitHub", "LinkedIn profile": "حساب LinkedIn",
  "Portrait of Husam Abuzina": "صورة حسام أبو زينة", "NeuroRoads logo": "شعار NeuroRoads",
  "BlankMobil logo": "شعار BlankMobil", "BlindSight logo": "شعار BlindSight", "Muffaker logo": "شعار Muffaker",
  "Royal Factory logo": "شعار Royal Factory", "iQuick logo": "شعار iQuick",
  "Palestine Polytechnic University logo": "شعار جامعة بوليتكنك فلسطين", "ZMZM logo": "شعار ZMZM",
  "525K Global Solutions logo": "شعار 525K Global Solutions", "Gaza Sky Geeks logo": "شعار Gaza Sky Geeks",
  "Expand Royal Factory experience": "عرض تفاصيل الخبرة في Royal Factory", "Expand Muffaker experience": "عرض تفاصيل الخبرة في Muffaker",
  "Expand freelance experience": "عرض تفاصيل العمل المستقل", "Expand iQuick experience": "عرض تفاصيل الخبرة في iQuick",
  "Expand PPU experience": "عرض تفاصيل الخبرة في جامعة بوليتكنك فلسطين", "Expand ZMZM experience": "عرض تفاصيل الخبرة في ZMZM",
  "Expand BlindSight experience": "عرض تفاصيل الخبرة في BlindSight", "Expand NeuroRoads experience": "عرض تفاصيل الخبرة في NeuroRoads",
  "Expand 525K experience": "عرض تفاصيل الخبرة في 525K", "Expand GSG experience": "عرض تفاصيل الخبرة في Gaza Sky Geeks"
};

const originalText = new Map();
const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode(node) {
    if (!node.nodeValue.trim() || node.parentElement.closest("script, style")) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  }
});

while (walker.nextNode()) {
  const node = walker.currentNode;
  originalText.set(node, node.nodeValue);
  textNodes.push(node);
}

const translatableAttributes = [...document.querySelectorAll("[aria-label], img[alt]")].map(element => ({
  element, ariaLabel: element.getAttribute("aria-label"), alt: element.getAttribute("alt")
}));

function replaceText(node, translation) {
  const original = originalText.get(node);
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  node.nodeValue = `${leading}${translation}${trailing}`;
}

function setLanguage(language) {
  const isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";

  textNodes.forEach(node => {
    const englishText = originalText.get(node).trim();
    replaceText(node, isArabic && arabic[englishText] ? arabic[englishText] : englishText);
  });

  translatableAttributes.forEach(({ element, ariaLabel, alt }) => {
    if (ariaLabel) element.setAttribute("aria-label", isArabic ? (arabicAttributes[ariaLabel] || ariaLabel) : ariaLabel);
    if (alt) element.setAttribute("alt", isArabic ? (arabicAttributes[alt] || alt) : alt);
  });

  languageIcon.textContent = isArabic ? "EN" : "ع";
  languageLabel.textContent = isArabic ? "English" : "العربية";
  languageToggle.setAttribute("aria-label", isArabic ? "Switch to English" : "Switch to Arabic");
  languageToggle.setAttribute("aria-pressed", String(isArabic));
  document.title = isArabic ? "حسام أبو زينة — الملف الشخصي" : "Husam Abuzina — Portfolio";
  document.querySelector('meta[name="description"]').content = isArabic
    ? "حسام أبو زينة — مهندس برمجيات ومؤسس تقني ومطوّر منتجات."
    : "Husam Abuzina — Software Engineer, Technical Founder, and Product Builder.";
  localStorage.setItem("portfolio-language", language);
}

year.textContent = new Date().getFullYear();
languageToggle.addEventListener("click", () => setLanguage(document.documentElement.lang === "ar" ? "en" : "ar"));

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

rows.forEach(row => {
  const button = row.querySelector(".expand-btn");
  const toggle = () => {
    const isOpen = row.classList.contains("open");
    rows.forEach(item => item.classList.remove("open"));
    if (!isOpen) row.classList.add("open");
  };
  button.addEventListener("click", event => { event.stopPropagation(); toggle(); });
  row.addEventListener("click", () => { if (window.matchMedia("(hover: none)").matches) toggle(); });
  row.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); }
  });
});

const savedLanguage = localStorage.getItem("portfolio-language");
const preferredLanguage = navigator.language.toLowerCase().startsWith("ar") ? "ar" : "en";
setLanguage(savedLanguage || preferredLanguage);
