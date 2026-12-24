/* =========================
   ELEMENTS
========================= */

const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const backToTop = document.getElementById("backToTop");

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("section");

const revealElements = document.querySelectorAll(".reveal");

const year = document.getElementById("year");

/* =========================
   MOBILE MENU
========================= */
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
}

/* Close menu after clicking a link */

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

/* =========================
   DARK / LIGHT MODE
========================= */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");

  themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    localStorage.setItem("theme", isLight ? "light" : "dark");

    if (isLight) {
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  });
}

/* =========================
   THROTTLED SCROLL HELPER
   (one run per animation frame, passive listener)
========================= */
function onScrollRaf(fn) {
  let queued = false;
  window.addEventListener(
    "scroll",
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        fn();
      });
    },
    { passive: true },
  );
}

/* =========================
   ACTIVE NAV LINK
========================= */

onScrollRaf(() => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* =========================
   BACK TO TOP
========================= */

onScrollRaf(() => {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
}

/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }
    });
  },

  {
    threshold: 0.12,
  },
);

revealElements.forEach((element) => {
  observer.observe(element);
});

/* =========================
   FOOTER YEAR
========================= */

if (year) {
  year.textContent = new Date().getFullYear();
}
/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",

      block: "start",
    });
  });
});

/* =========================
   PROJECT DETAILS
========================= */

const projectData = {

  "marketing-campaigns": {
    image: "src/pj2 p1.png",
    images: [
      "src/pj2 p2.png",
      "src/pj2 p3.png",
      "src/pj2 p4.png",
      "src/pj2 p5.png",
      "src/pj2 p6.png",
      "src/pj2 p7.png",
    ],
    tags: ["Power BI", "Marketing Analytics"],
    github:
      "https://github.com/Abdullabbas/Abdullah_Projects/tree/main/Market%20Analysis%20Digitera%20Training%20Final%20Project",
    showGithub: true,

    en: {
      title: "Marketing Campaigns Analysis",

      description:
        "An interactive dashboard analyzing 800 marketing campaigns across 6 channels, uncovering top-performing channels and proposing a data-driven budget reallocation for next year.",

      goal: "Analyze past campaign performance to find what is working and what is not, and turn that into a clear budget recommendation for next year.",

      process: [
        "Built DAX measures for ROAS, CTR, CPC, CVR, CPA, and AOV.",
        "Compared channel performance by spend share vs revenue share.",
        "Analyzed campaign types and audiences to find the strongest combinations.",
        "Studied monthly trends across 2024 and 2025.",
        "Investigated campaign-level outliers to test whether they were real.",
        "Designed a 7-page Power BI dashboard, one page per key question.",
      ],

      insights: [
        "Email outperforms every paid channel by a wide margin, since it carries no media cost.",
        "LinkedIn takes the largest share of spend but returns the smallest share of revenue.",
        "Retargeting delivers the strongest return; Awareness the weakest despite the largest budget.",
        "The best-performing campaigns cluster at low spend, suggesting limited room to scale as-is.",
        "Proposed shifting budget from LinkedIn and Google Ads into TikTok and Email.",
      ],
    },

    ar: {
      title: "تحليل حملات التسويق",

      description:
        "لوحة تحكم تفاعلية لتحليل 800 حملة تسويقية عبر 6 قنوات، تكشف أفضل القنوات أداءً وتقترح إعادة توزيع الميزانية للعام القادم.",

      goal: "تحليل أداء الحملات السابقة لمعرفة ما ينجح وما لا ينجح، وتحويل ذلك إلى توصية واضحة لميزانية العام القادم.",

      process: [
        "بناء مقاييس DAX لـ ROAS و CTR و CPC و CVR و CPA و AOV.",
        "مقارنة أداء القنوات من خلال نسبة الإنفاق مقابل نسبة الإيراد.",
        "تحليل أنواع الحملات والجماهير لإيجاد أقوى التوليفات.",
        "دراسة الاتجاهات الشهرية عبر عامي 2024 و2025.",
        "فحص القيم الشاذة على مستوى الحملة لاختبار مدى واقعيتها.",
        "تصميم لوحة تحكم من 7 صفحات في Power BI، كل صفحة تجيب عن سؤال رئيسي.",
      ],

      insights: [
        "قناة البريد الإلكتروني تتفوق بفارق كبير على كل القنوات المدفوعة، لأنها بلا تكلفة إعلانية.",
        "LinkedIn تأخذ أكبر نسبة من الميزانية لكنها ترجع أقل نسبة من الإيراد.",
        "حملات الـ Retargeting تحقق أفضل عائد؛ وحملات الـ Awareness الأضعف رغم أكبر ميزانية.",
        "أفضل الحملات أداءً تتركز عند إنفاق منخفض، ما يشير لمساحة محدودة للتوسع بنفس الكفاءة.",
        "التوصية: تحويل جزء من ميزانية LinkedIn وGoogle Ads إلى TikTok والبريد الإلكتروني.",
      ],
    },
  },

  "hr-analysis": {
    image: "src/p3 1.png",
    images: ["src/p3 1.png", "src/p3 2.png", "src/p3 3.png", "src/p3 4.png"],
    tags: ["Power BI", "HR Analytics"],
    github:
      "https://github.com/Abdullabbas/Abdullah_Projects/tree/main/HR%20Analysis%20Dashboard%20DEPI%20Project",
    showGithub: true,

    en: {
      title: "HR Analysis Dashboard",

      description:
        "An interactive 4-page dashboard analyzing 6,500 employees, covering workforce, attrition, engagement and satisfaction, performance, attendance, and learning.",

      goal: "Give HR a clear view of the workforce, where and why people leave, how employees feel, and whether performance, attendance, and training are aligned.",

      process: [
        "Built a star-schema data model with a central HR fact table and dimension tables for date, department, job role, location, education, and employment status.",
        "Created DAX measures for headcount, attrition rate, average tenure, satisfaction scores, recommendation rate, attendance rate, and training completion rate.",
        "Designed a 4-page Power BI dashboard, one page per key HR question.",
        "Added slicers for department, year, region, tenure band, job level, and employment type.",
        "Added hover tooltips with key insights on every page.",
      ],

      insights: [
        "The company has 6,500 employees; 5,744 are active and 756 have left, an attrition rate of 11.63%.",
        "Engineering is the largest department (1,345 employees), followed by Sales (1,020).",
        "95.24% of exits are voluntary, so most attrition is a retention problem, not a performance one.",
        "Career Growth (198), Compensation (139), and Workload (138) are the top exit reasons; December has the most exits (89).",
        "Satisfaction is nearly identical across all departments (about 3.53), and 70.47% of employees would recommend the company.",
        "Attendance is strong at 96.06%, while training completion is lower at 77.49%.",
      ],
    },

    ar: {
      title: "تحليل الموارد البشرية",

      description:
        "لوحة تحكم تفاعلية من 4 صفحات لتحليل 6,500 موظف، تغطي القوى العاملة ومعدل ترك العمل والرضا الوظيفي والأداء والحضور والتدريب.",

      goal: "منح فريق الموارد البشرية رؤية واضحة عن القوى العاملة، وأين ولماذا يغادر الموظفون، وكيف يشعرون، وهل الأداء والحضور والتدريب متوافقة.",

      process: [
        "بناء نموذج بيانات نجمي بجدول حقائق مركزي للموارد البشرية وجداول أبعاد للتاريخ والقسم والوظيفة والموقع والتعليم وحالة التوظيف.",
        "إنشاء مقاييس DAX لعدد الموظفين ومعدل ترك العمل ومتوسط مدة الخدمة ودرجات الرضا ونسبة التوصية ونسبة الحضور ونسبة إكمال التدريب.",
        "تصميم لوحة تحكم من 4 صفحات في Power BI، كل صفحة تجيب عن سؤال رئيسي.",
        "إضافة فلاتر للقسم والسنة والمنطقة وفئة مدة الخدمة والمستوى الوظيفي ونوع التوظيف.",
        "إضافة نوافذ منبثقة عند التمرير تعرض أهم الرؤى في كل صفحة.",
      ],

      insights: [
        "يبلغ عدد الموظفين 6,500؛ منهم 5,744 على رأس العمل و756 غادروا، بمعدل ترك عمل 11.63%.",
        "قسم الهندسة هو الأكبر (1,345 موظف) يليه المبيعات (1,020).",
        "95.24% من حالات الخروج اختيارية، أي أن المشكلة في الاحتفاظ بالموظفين وليست في الأداء.",
        "فرص النمو الوظيفي (198) والتعويضات (139) وضغط العمل (138) أهم أسباب المغادرة؛ وشهر ديسمبر الأعلى خروجًا (89).",
        "الرضا الوظيفي متقارب جدًا بين كل الأقسام (حوالي 3.53)، و70.47% من الموظفين يوصون بالشركة.",
        "نسبة الحضور قوية (96.06%) بينما نسبة إكمال التدريب أقل (77.49%).",
      ],
    },
  },
  "bean-cafe": {
    image: "src/P4.png",
    tags: ["Tableau", "Sales Analytics"],
    github: "#",
    showGithub: false,
    live: "https://public.tableau.com/app/profile/abdullah.ahmed6826/viz/TablaeuDashboardAssignment/BeanCafeDashboard",
    showLive: true,

    en: {
      title: "Bean Cafe Sales Dashboard",

      description:
        "An interactive Tableau dashboard analyzing Bean Cafe sales across 3 branches, covering total revenue, total orders, the daily sales trend, and category, item, and branch performance.",

      goal: "Give the cafe a single, clear view of how much it sells, what sells best, and which branches drive the most revenue.",

      process: [
        "Connected and prepared the cafe sales data in Tableau.",
        "Built KPI sheets for total revenue and total orders.",
        "Created a line chart showing the daily sales trend from Oct 5 to Oct 11.",
        "Built a categories summary table with orders, unit price, and revenue for each item.",
        "Built a branches summary table comparing Alexandria, Cairo, and Giza.",
        "Combined all sheets into one dashboard.",
      ],

      insights: [
        "The cafe generated 8,315 EGP in revenue from 40 orders, an average of about 208 EGP per order.",
        "Alexandria is the top branch with 3,695 EGP (44% of revenue), followed by Giza (2,660) and Cairo (1,960).",
        "Latte (1,760) and Cheesecake (1,750) are the top items by revenue, almost tied.",
        "Drinks bring in the most revenue (4,040 EGP), followed by Desserts (3,190) and Bakery (1,085).",
        "Sales peaked on Oct 5 (1,735) and then settled between about 970 and 1,280 per day.",
      ],
    },

    ar: {
      title: "لوحة تحكم مبيعات Bean Cafe",

      description:
        "لوحة تحكم تفاعلية في Tableau لتحليل مبيعات مقهى Bean Cafe عبر 3 فروع، تغطي إجمالي الإيرادات والطلبات والاتجاه اليومي للمبيعات وأداء الفئات والأصناف والفروع.",

      goal: "منح المقهى رؤية واحدة واضحة عن حجم المبيعات، وأكثر الأصناف مبيعًا، والفروع الأعلى إيرادًا.",

      process: [
        "ربط بيانات مبيعات المقهى وتجهيزها في Tableau.",
        "بناء مؤشرات أداء لإجمالي الإيرادات وإجمالي الطلبات.",
        "إنشاء رسم خطي يوضح اتجاه المبيعات اليومي من 5 إلى 11 أكتوبر.",
        "بناء جدول ملخص الفئات يعرض الطلبات وسعر الوحدة والإيرادات لكل صنف.",
        "بناء جدول ملخص الفروع للمقارنة بين الإسكندرية والقاهرة والجيزة.",
        "دمج كل الأوراق في لوحة تحكم واحدة.",
      ],

      insights: [
        "حقق المقهى 8,315 جنيه إيرادات من 40 طلبًا، بمتوسط حوالي 208 جنيه للطلب.",
        "فرع الإسكندرية الأعلى بإيرادات 3,695 جنيه (44% من الإجمالي)، يليه الجيزة (2,660) ثم القاهرة (1,960).",
        "اللاتيه (1,760) والتشيز كيك (1,750) أعلى الأصناف إيرادًا بفارق بسيط.",
        "المشروبات الأعلى إيرادًا (4,040 جنيه)، تليها الحلويات (3,190) ثم المخبوزات (1,085).",
        "بلغت المبيعات ذروتها يوم 5 أكتوبر (1,735) ثم استقرت بين 970 و1,280 تقريبًا يوميًا.",
      ],
    },
  },
  "cafe-excel": {
    image: "src/p6.png",
    tags: ["Excel", "Sales & Customer Analysis"],
    github: "https://github.com/Abdullabbas/Abdullah_Projects/tree/main/Cafe%20Sales%20%26%20Customer%20Performance%20-%20Excel%20Dashboard",
    showGithub: true,

    en: {
      title: "Cafe Sales & Customer Performance Dashboard",

      description:
        "An interactive Excel dashboard analyzing cafe sales performance and customer behavior, built as a team project in the GDG on Campus CIC Data Analysis Track.",

      goal: "Show how the cafe's products, categories, branches, and customers perform, and which of them drive revenue, to support data-driven decisions.",

      process: [
        "Organized the cafe sales and customer data in Excel.",
        "Built pivot tables and charts for revenue, orders, categories, branches, and customers.",
        "Added slicers for age group, branch, city, month, customer type, and category.",
        "Designed a one-page dashboard with KPI cards on top, developed together with the team.",
      ],

      insights: [
        "The cafe made $28,370 from 192 orders, with an average order value of $147.76 across 18 customers.",
        "Drinks bring in the most revenue (46%), followed by Bakery (29%). Cappuccino ($3,850) and Latte ($3,520) are the top products by revenue.",
        "Croissant is the most ordered product (29 orders), followed by Latte (27) and Cappuccino (24).",
        "Alexandria is the top branch ($10,405), then Cairo ($9,220) and Giza ($8,745). Cairo is the only branch where Bakery ($3,810) sells more than Drinks ($3,715).",
        "Orders grew from 38 in August to 72 in November, nearly double the other months.",
        "Customers are loyal: the top customer placed 16 orders, and the top five each placed 11 to 16.",
      ],
    },

    ar: {
      title: "لوحة أداء مبيعات وعملاء الكافيه",

      description:
        "لوحة Excel تفاعلية لتحليل أداء مبيعات الكافيه وسلوك العملاء، تم إعدادها كمشروع جماعي ضمن مسار تحليل البيانات في GDG on Campus CIC.",

      goal: "توضيح أداء منتجات الكافيه وفئاته وفروعه وعملائه، وأيها يحقق أكبر إيراد، لدعم القرارات المبنية على البيانات.",

      process: [
        "تنظيم بيانات مبيعات الكافيه والعملاء في Excel.",
        "بناء جداول محورية ورسوم بيانية للإيرادات والطلبات والفئات والفروع والعملاء.",
        "إضافة فلاتر للفئة العمرية والفرع والمدينة والشهر ونوع العميل والفئة.",
        "تصميم لوحة من صفحة واحدة بمؤشرات رئيسية في الأعلى، بالتعاون مع الفريق.",
      ],

      insights: [
        "حقق الكافيه إيرادًا قدره 28,370 دولارًا من 192 طلبًا، بمتوسط قيمة طلب 147.76 دولارًا و18 عميلًا.",
        "المشروبات الأعلى إيرادًا (46%) يليها المخبوزات (29%). والكابتشينو (3,850 دولارًا) واللاتيه (3,520 دولارًا) أعلى المنتجات إيرادًا.",
        "الكرواسون أكثر المنتجات طلبًا (29 طلبًا) يليه اللاتيه (27) والكابتشينو (24).",
        "الإسكندرية أعلى الفروع (10,405 دولارات) ثم القاهرة (9,220) والجيزة (8,745). والقاهرة هي الفرع الوحيد الذي تتفوق فيه المخبوزات (3,810 دولارات) على المشروبات (3,715).",
        "ارتفع عدد الطلبات من 38 في أغسطس إلى 72 في نوفمبر، أي تقريبًا ضعف باقي الشهور.",
        "العملاء أوفياء: أفضل عميل قدّم 16 طلبًا، وأفضل خمسة عملاء قدّم كل منهم من 11 إلى 16 طلبًا.",
      ],
    },
  },
  "hr-depi": {
    image: "src/p5 1.png",
    images: ["src/p5 1.png", "src/p5 2.png", "src/p5 3.png"],
    tags: ["Power BI", "HR Analytics"],
    github: "https://github.com/Abdullabbas/Abdullah_Projects/tree/main/DEPI%20Graduation%20Project%20-%20HR%20Dashboard",
    showGithub: true,

    en: {
      title: "HR Analytics Dashboard",

      description:
        "A graduation project for the Digital Egypt Pioneers Initiative (DEPI): an interactive Power BI dashboard on 10,500 employees, covering workforce size and pay, diversity, and attrition.",

      goal: "Give HR leaders a clear view of who works in the company, how people are paid, and where and how much attrition happens, to support data-driven decisions.",

      process: [
        "Prepared and cleaned the HR data with Power Query.",
        "Built a data model that connects the employee, department, and date data.",
        "Wrote DAX measures for headcount, salary, tenure, performance score, attrition rate, and retention rate.",
        "Designed interactive pages for workforce, demographics, and attrition, with filters for month, year, city, job title, and department.",
      ],

      insights: [
        "The company has 10,500 employees, of whom 8,941 are active. The average salary is 18,270 EGP, the average tenure is 5.0 years, and the average performance score is 3.33.",
        "Departments are evenly sized: Sales (1,539) and Marketing (1,534) are the largest, and Customer Success (1,452) is the smallest.",
        "Hiring peaked at 1,100 in 2017 and was lowest in 2019 (1,007).",
        "The workforce is balanced: 49.8% female, a gender pay gap of only 0.1%, and an average age of 42.4.",
        "The attrition rate is 9.981% (1,048 leavers), so retention is 90.019%. Attrition was lowest in 2021 (8.5%) and rose to 11.1% in 2022.",
        "Marketing has the most leavers (170), followed by Sales (161) and Customer Success (157). High performers leave slightly more often than average (10.5%).",
      ],
    },

    ar: {
      title: "لوحة تحليلات الموارد البشرية",

      description:
        "مشروع تخرج لمبادرة رواد مصر الرقمية (DEPI): لوحة Power BI تفاعلية لتحليل 10,500 موظف، تغطي حجم القوى العاملة والرواتب والتنوع ومعدل ترك العمل.",

      goal: "منح قادة الموارد البشرية رؤية واضحة عمّن يعمل في الشركة، وكيف تُدفع الرواتب، وأين وكم يحدث ترك العمل، لدعم القرارات المبنية على البيانات.",

      process: [
        "تجهيز وتنظيف بيانات الموارد البشرية باستخدام Power Query.",
        "بناء نموذج بيانات يربط بيانات الموظفين والأقسام والتواريخ.",
        "كتابة مقاييس DAX لعدد الموظفين والرواتب ومدة الخدمة ودرجة الأداء ومعدل ترك العمل ومعدل الاحتفاظ.",
        "تصميم صفحات تفاعلية للقوى العاملة والتركيبة السكانية وترك العمل، مع فلاتر للشهر والسنة والمدينة والمسمى الوظيفي والقسم.",
      ],

      insights: [
        "تضم الشركة 10,500 موظف، منهم 8,941 على رأس العمل. متوسط الراتب 18,270 جنيهًا، ومتوسط مدة الخدمة 5.0 سنوات، ومتوسط درجة الأداء 3.33.",
        "الأقسام متقاربة الحجم: المبيعات (1,539) والتسويق (1,534) الأكبر، ونجاح العملاء (1,452) الأصغر.",
        "بلغ التوظيف ذروته عند 1,100 في 2017، وكان الأقل في 2019 (1,007).",
        "القوى العاملة متوازنة: 49.8% إناث، وفجوة أجور بين الجنسين 0.1% فقط، ومتوسط العمر 42.4.",
        "معدل ترك العمل 9.981% (1,048 موظف غادروا)، أي أن معدل الاحتفاظ 90.019%. كان الأقل في 2021 (8.5%) ثم ارتفع إلى 11.1% في 2022.",
        "التسويق الأعلى في عدد المغادرين (170) يليه المبيعات (161) ونجاح العملاء (157). ويغادر أصحاب الأداء العالي بنسبة أعلى قليلًا من المتوسط (10.5%).",
      ],
    },
  },

  "healthcare-appointments": {
    image: "src/p7.svg",
    tags: ["Excel", "Healthcare Analytics"],
    github: "https://github.com/Abdullabbas/Abdullah_Projects/tree/main/Healthcare%20Appointments%20Dashboard%20-%20Excel",
    showGithub: true,
    en: {
      title: "Healthcare Appointments Dashboard",
      description: "An interactive Excel dashboard analyzing 720 healthcare appointments from January to August 2026, covering appointment outcomes, clinic and specialty performance, doctor revenue, patient demographics, and booking patterns.",
      goal: "Provide a clear view of appointment activity, service outcomes, and revenue performance to help healthcare teams identify operational patterns and areas that may need attention.",
      process: [
        "Organized appointment records with supporting dimensions for clinics, doctors, patients, dates, and appointment status.",
        "Calculated key performance indicators using Excel formulas including COUNTIFS, SUMIFS, and IFERROR.",
        "Analyzed monthly appointment and revenue trends, appointment status, clinic and specialty performance, and doctor revenue.",
        "Compared visit types, insurance providers, patient demographics, weekday activity, and booking lead-time outcomes.",
        "Designed an Excel dashboard with KPI cards and 11 visualizations.",
      ],
      insights: [
        "The dashboard covers 720 appointments from January to August 2026, including 592 completed appointments.",
        "The completion rate is 82.22%, while cancellations account for 9.44% and no-shows account for 8.33%.",
        "Total billed revenue is EGP 503,725, with average revenue of EGP 850.89 per completed appointment.",
        "The dataset contains 178 unique patients; average appointment duration is 27.92 minutes and average booking lead time is 9.97 days.",
      ],
    },
    ar: {
      title: "لوحة تحليل مواعيد الرعاية الصحية",
      description: "لوحة Excel تفاعلية لتحليل 720 موعدًا طبيًا خلال الفترة من يناير إلى أغسطس 2026، وتغطي نتائج المواعيد وأداء العيادات والتخصصات وإيرادات الأطباء وخصائص المرضى وأنماط الحجز.",
      goal: "تقديم رؤية واضحة لحركة المواعيد ونتائج الخدمات والأداء المالي، لمساعدة فرق الرعاية الصحية على اكتشاف الأنماط التشغيلية والجوانب التي قد تحتاج إلى تحسين.",
      process: [
        "تنظيم سجلات المواعيد وربطها بجداول أبعاد للعيادات والأطباء والمرضى والتاريخ وحالة الموعد.",
        "حساب مؤشرات الأداء الرئيسية باستخدام دوال Excel مثل COUNTIFS وSUMIFS وIFERROR.",
        "تحليل اتجاهات المواعيد والإيرادات الشهرية، وحالات المواعيد، وأداء العيادات والتخصصات وإيرادات الأطباء.",
        "مقارنة أنواع الزيارات ومقدمي التأمين وخصائص المرضى ونشاط أيام الأسبوع ونتائج فترات الحجز المسبق.",
        "تصميم لوحة Excel تضم بطاقات مؤشرات أداء و11 تصورًا بيانيًا.",
      ],
      insights: [
        "تغطي اللوحة 720 موعدًا خلال الفترة من يناير إلى أغسطس 2026، منها 592 موعدًا مكتملًا.",
        "بلغ معدل إكمال المواعيد 82.22%، بينما بلغت نسبة الإلغاء 9.44% وعدم الحضور 8.33%.",
        "بلغ إجمالي الإيرادات المسجلة 503,725 جنيهًا، بمتوسط 850.89 جنيهًا لكل موعد مكتمل.",
        "تضم البيانات 178 مريضًا فريدًا؛ ومتوسط مدة الموعد 27.92 دقيقة، ومتوسط الفترة بين الحجز والموعد 9.97 أيام.",
      ],
    },
  },
};

function getCurrentLang() {
  return window.currentLang === "ar" ? "ar" : "en";
}

/* =========================
   MODAL ELEMENTS
========================= */

const projectModal = document.getElementById("projectModal");

const modalClose = document.getElementById("modalClose");

const modalOverlay = document.getElementById("modalOverlay");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalTags = document.getElementById("modalTags");

const modalGoal = document.getElementById("modalGoal");

const modalProcess = document.getElementById("modalProcess");

const modalInsights = document.getElementById("modalInsights");

const modalGithub = document.getElementById("modalGithub");

const modalLive = document.getElementById("modalLive");

/* =========================
   OPEN PROJECT
========================= */

let activeProjectId = null;

let galleryIndex = 0;

function renderGallery(images, altText) {
  galleryIndex = 0;
  const modalImage = document.getElementById("modalImage");

  modalImage.innerHTML = `
    <div class="modal-gallery">
      <img src="${images[0]}" alt="${altText}" class="modal-gallery-img" />
      <button
        type="button"
        class="modal-gallery-arrow modal-gallery-prev"
        aria-label="Previous image"
      >
        <i class="fa-solid fa-chevron-left"></i>
      </button>
      <button
        type="button"
        class="modal-gallery-arrow modal-gallery-next"
        aria-label="Next image"
      >
        <i class="fa-solid fa-chevron-right"></i>
      </button>
      <div class="modal-gallery-counter">1 / ${images.length}</div>
    </div>
  `;

  const imgEl = modalImage.querySelector(".modal-gallery-img");
  const counterEl = modalImage.querySelector(".modal-gallery-counter");
  const prevBtn = modalImage.querySelector(".modal-gallery-prev");
  const nextBtn = modalImage.querySelector(".modal-gallery-next");

  function updateGallery() {
    imgEl.src = images[galleryIndex];
    counterEl.textContent = `${galleryIndex + 1} / ${images.length}`;
  }

  prevBtn.addEventListener("click", () => {
    galleryIndex = (galleryIndex - 1 + images.length) % images.length;
    updateGallery();
  });

  nextBtn.addEventListener("click", () => {
    galleryIndex = (galleryIndex + 1) % images.length;
    updateGallery();
  });
}

function renderProjectModal(projectId) {
  const project = projectData[projectId];

  if (!project) return;

  const lang = getCurrentLang();
  const localized = project[lang] || project.en;

  /* Title */

  modalTitle.textContent = localized.title;

  /* Description */

  modalDescription.textContent = localized.description;

  const modalImage = document.getElementById("modalImage");

  if (project.images && project.images.length > 1) {
    renderGallery(project.images, localized.title);
  } else {
    modalImage.innerHTML = `<img src="${project.image}" alt="${localized.title}">`;
  }

  /* Tags */

  modalTags.innerHTML = "";

  project.tags.forEach((tag) => {
    const span = document.createElement("span");

    span.textContent = tag;

    modalTags.appendChild(span);
  });

  /* Goal */

  modalGoal.textContent = localized.goal;

  /* Process */

  modalProcess.innerHTML = "";

  localized.process.forEach((item) => {
    const li = document.createElement("li");

    li.textContent = item;

    modalProcess.appendChild(li);
  });

  /* Insights */

  modalInsights.innerHTML = "";

  localized.insights.forEach((item) => {
    const li = document.createElement("li");

    li.textContent = item;

    modalInsights.appendChild(li);
  });

  /* Links */

  if (project.showGithub) {
    modalGithub.style.display = "inline-flex";
    modalGithub.href = project.github;
  } else {
    modalGithub.style.display = "none";
  }

  if (project.showLive) {
    modalLive.style.display = "inline-flex";
    modalLive.href = project.live;
  } else {
    modalLive.style.display = "none";
  }
}

const projectButtons = document.querySelectorAll(".project-details-btn");

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const projectId = button.dataset.project;

    if (!projectData[projectId]) return;

    activeProjectId = projectId;

    renderProjectModal(projectId);

    /* Open */

    projectModal.classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

/* Re-render the open modal in the new language when the user switches EN/AR */

document.addEventListener("languagechange", () => {
  if (activeProjectId && projectModal.classList.contains("active")) {
    renderProjectModal(activeProjectId);
  }
});

/* =========================
   CLOSE MODAL
========================= */

function closeProjectModal() {
  projectModal.classList.remove("active");

  document.body.style.overflow = "";
}
if (modalClose) {
  modalClose.addEventListener("click", closeProjectModal);
}
if (modalOverlay) {
  modalOverlay.addEventListener("click", closeProjectModal);
}

/* ESC KEY */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectModal.classList.contains("active")) {
    closeProjectModal();
  }
});

/* =========================
   PROFILE MODAL
========================= */

const profileTrigger = document.getElementById("profileTrigger");

const profileModal = document.getElementById("profileModal");

const profileModalClose = document.getElementById("profileModalClose");

const profileModalOverlay = document.getElementById("profileModalOverlay");

const profileCloseBtn = document.getElementById("profileCloseBtn");

const profileProjectsBtn = document.getElementById("profileProjectsBtn");

/* =========================
   OPEN PROFILE
========================= */
if (profileTrigger) {
  profileTrigger.addEventListener("click", (event) => {
    event.preventDefault();

    profileModal.classList.add("active");

    document.body.style.overflow = "hidden";
  });
}

/* =========================
   CLOSE PROFILE
========================= */

function closeProfileModal() {
  profileModal.classList.remove("active");

  document.body.style.overflow = "";
}

if (profileModalClose) {
  profileModalClose.addEventListener("click", closeProfileModal);
}

if (profileModalOverlay) {
  profileModalOverlay.addEventListener("click", closeProfileModal);
}

if (profileCloseBtn) {
  profileCloseBtn.addEventListener("click", closeProfileModal);
}
/* =========================
   VIEW PROJECTS
========================= */
if (profileProjectsBtn) {
  profileProjectsBtn.addEventListener("click", () => {
    closeProfileModal();
  });
}

/* =========================
   ESC KEY
========================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && profileModal.classList.contains("active")) {
    closeProfileModal();
  }
});
/* =========================
   LANGUAGE TOGGLE
========================= */

let currentLang = localStorage.getItem("language") || "en";
window.currentLang = currentLang;

function setLanguage(language) {
  currentLang = language;
  window.currentLang = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  if (languageToggle) {
    languageToggle.querySelector("span:first-child").textContent =
      language === "en" ? "AR" : "EN";

    languageToggle.querySelector("span:last-child").textContent =
      language === "en" ? "EN" : "AR";
  }

  localStorage.setItem("language", language);

  document.dispatchEvent(new Event("languagechange"));
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    setLanguage(currentLang === "en" ? "ar" : "en");
  });
}

setLanguage(currentLang);

/* =========================
   CURSOR SPOTLIGHT
   A soft glow that follows the pointer across the page,
   reacting to the "graph paper" grid instead of decorating
   over it. Disabled automatically for touch / reduced motion.
========================= */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const isTouchDevice = window.matchMedia("(hover: none)").matches;

if (!prefersReducedMotion && !isTouchDevice) {
  let spotlightRaf = null;

  window.addEventListener("pointermove", (event) => {
    if (spotlightRaf) return;

    spotlightRaf = requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
      spotlightRaf = null;
    });
  });
}

/* =========================
   HERO TERMINAL TILT
   Subtle 3D parallax on the hero card, following the pointer
   within its own bounds. Resets smoothly on mouse leave.
========================= */
const dashboardCard = document.querySelector(".dashboard-card");

if (dashboardCard && !prefersReducedMotion && !isTouchDevice) {
  let tiltRaf = null;

  dashboardCard.addEventListener("mousemove", (event) => {
    if (tiltRaf) return;

    tiltRaf = requestAnimationFrame(() => {
      const rect = dashboardCard.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      dashboardCard.style.transform = `perspective(1000px) rotateX(${(
        py * -8
      ).toFixed(
        2,
      )}deg) rotateY(${(px * 10).toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;

      dashboardCard.style.setProperty("--glow-x", `${(px + 0.5) * 100}%`);
      dashboardCard.style.setProperty("--glow-y", `${(py + 0.5) * 100}%`);

      tiltRaf = null;
    });
  });

  dashboardCard.addEventListener("mouseleave", () => {
    dashboardCard.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  });
}

/* =========================
   HORIZONTAL SCROLLERS
========================= */
function initHScroll(selector, label, mobileOnly = false) {
  const track = document.querySelector(selector);
  if (!track) return;

  // wrap the existing grid
  const wrap = document.createElement("div");
  wrap.className = mobileOnly ? "hscroll hscroll-mobile" : "hscroll";
  track.parentNode.insertBefore(wrap, track);
  wrap.appendChild(track);

  if (!mobileOnly) {
    track.classList.add("hscroll-track");
    track.setAttribute("tabindex", "0");
    track.setAttribute("role", "region");
    track.setAttribute("aria-label", label);
  }

  // cards off-screen to the side never intersect vertically,
  // so show them right away instead of waiting for scroll-reveal
  track
    .querySelectorAll(".reveal")
    .forEach((el) => el.classList.add("visible"));

  // controls
  const controls = document.createElement("div");
  controls.className = "hscroll-controls";
  controls.innerHTML = `
    <div class="hscroll-progress"><div class="hscroll-thumb"></div></div>
    <div class="hscroll-buttons">
      <button class="hscroll-btn hscroll-prev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>
      <button class="hscroll-btn hscroll-next" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
    </div>`;
  wrap.appendChild(controls);

  const prev = controls.querySelector(".hscroll-prev");
  const next = controls.querySelector(".hscroll-next");
  const thumb = controls.querySelector(".hscroll-thumb");

  const dir = () => (getComputedStyle(track).direction === "rtl" ? -1 : 1);
  const step = () => {
    const card = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return (
      (card ? card.getBoundingClientRect().width : track.clientWidth) + gap
    );
  };

  function update() {
    const max = track.scrollWidth - track.clientWidth;
    const pos = Math.abs(track.scrollLeft);
    const ratio = max > 0 ? pos / max : 0;
    const thumbW = Math.max(12, (track.clientWidth / track.scrollWidth) * 100);
    thumb.style.width = thumbW + "%";
    thumb.style.insetInlineStart = ratio * (100 - thumbW) + "%";
    prev.disabled = pos <= 2;
    next.disabled = pos >= max - 2;
    controls.style.display = max > 2 ? "" : "none";
  }

  prev.addEventListener("click", () =>
    track.scrollBy({ left: -step() * dir(), behavior: "smooth" }),
  );
  next.addEventListener("click", () =>
    track.scrollBy({ left: step() * dir(), behavior: "smooth" }),
  );

  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") (dir() === 1 ? next : prev).click();
    if (e.key === "ArrowLeft") (dir() === 1 ? prev : next).click();
  });

  // mouse drag (touch already scrolls natively) — desktop scrollers only
  if (!mobileOnly) {
    let startX = 0,
      startScroll = 0,
      down = false,
      moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        track.classList.add("is-dragging");
        track.style.scrollSnapType = "none";
      }
      if (moved) track.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) {
        track.classList.remove("is-dragging");
        track.style.scrollSnapType = "";
      }
    });
    // don't trigger "View details" etc. after a drag
    track.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.stopPropagation();
          e.preventDefault();
          moved = false;
        }
      },
      true,
    );
  }

  update();
  // images/fonts change widths after load
  window.addEventListener("load", update);
}

initHScroll(".experience-timeline", "Experience and trainings");
initHScroll(".certifications-grid", "Certifications");
initHScroll(".projects-grid", "Projects");
// swipe rows that only exist on mobile (controls hidden on desktop via CSS)
initHScroll(".about-cards", "About highlights", true);
initHScroll(".services-grid", "Services", true);
initHScroll(".skills-grid", "Skills", true);
initHScroll(".skill-groups", "Skills", true);

/* =========================
   HERO PROJECT SHOWCASE
   The dashboard card in the hero cycles through every project,
   in the same order as the Projects section. All numbers come
   from the dashboard screenshots.
========================= */
(function () {
  const root = document.getElementById("hvDash");
  if (!root || typeof projectData === "undefined") return;

  const INTERVAL = 6000; // milliseconds each project stays on screen
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const T = (en, ar) => ({ en, ar });
  const bar = (v, show, en, ar) => ({ v, show, label: T(en, ar || en) });

  // same order as the project cards in index3.html
  const slides = [
    {
      id: "marketing-campaigns",
      chip: T("Marketing Analytics", "تحليل التسويق"),
      kpis: [
        { to: 891.28, dec: 2, suf: "M", label: T("Revenue", "الإيرادات") },
        { to: 39.67, dec: 2, suf: "x", label: T("ROAS", "العائد على الإنفاق") },
        { to: 856, suf: "K", label: T("Conversions", "التحويلات") },
      ],
      cap: T("ROAS by channel", "العائد على الإنفاق حسب القناة"),
      line: null,
      bars: [
        bar(150.8, "150.8x", "Email"),
        bar(34.06, "34.1x", "Insta"),
        bar(33.57, "33.6x", "Google"),
        bar(33.08, "33.1x", "TikTok"),
        bar(31.24, "31.2x", "FB"),
        bar(23.51, "23.5x", "LinkedIn"),
      ],
    },
    {
      id: "hr-analysis",
      chip: T("HR Analytics", "تحليلات الموارد البشرية"),
      kpis: [
        { to: 6500, label: T("Employees", "الموظفون") },
        {
          to: 11.63,
          dec: 2,
          suf: "%",
          label: T("Attrition", "معدل ترك العمل"),
        },
        { to: 96.06, dec: 2, suf: "%", label: T("Attendance", "نسبة الحضور") },
      ],
      cap: T(
        "Hiring trend 2015–2024 · Headcount by department",
        "اتجاه التوظيف 2015–2024 · عدد الموظفين حسب القسم",
      ),
      line: [577, 577, 544, 560, 512, 605, 616, 597, 557, 599],
      bars: [
        bar(1345, "1,345", "Engineering", "الهندسة"),
        bar(1020, "1,020", "Sales", "المبيعات"),
        bar(786, "786", "Support", "الدعم"),
        bar(644, "644", "Ops", "العمليات"),
        bar(538, "538", "Product", "المنتج"),
      ],
    },
    {
      id: "bean-cafe",
      chip: T("Sales Analytics", "تحليل المبيعات"),
      kpis: [
        { to: 8315, label: T("Revenue (EGP)", "الإيرادات (ج.م)") },
        { to: 40, label: T("Orders", "الطلبات") },
        { to: 3, label: T("Branches", "الفروع") },
      ],
      cap: T(
        "Daily sales Oct 5–11 · Revenue by branch",
        "المبيعات اليومية 5–11 أكتوبر · الإيرادات حسب الفرع",
      ),
      line: [1735, 1015, 1125, 970, 1280, 1190, 1000],
      bars: [
        bar(3695, "3,695", "Alexandria", "الإسكندرية"),
        bar(2660, "2,660", "Giza", "الجيزة"),
        bar(1960, "1,960", "Cairo", "القاهرة"),
      ],
    },
    {
      id: "cafe-excel",
      chip: T("Sales & Customers", "المبيعات والعملاء"),
      kpis: [
        { to: 192, label: T("Orders", "الطلبات") },
        { to: 28.37, dec: 2, pre: "$", suf: "K", label: T("Revenue", "الإيرادات") },
        { to: 147.76, dec: 2, pre: "$", label: T("Avg order", "متوسط الطلب") },
      ],
      cap: T(
        "Orders Aug–Nov · Revenue by branch",
        "الطلبات أغسطس–نوفمبر · الإيرادات حسب الفرع",
      ),
      line: [38, 42, 40, 72],
      bars: [
        bar(10405, "$10.4K", "Alexandria", "الإسكندرية"),
        bar(9220, "$9.2K", "Cairo", "القاهرة"),
        bar(8745, "$8.7K", "Giza", "الجيزة"),
      ],
    },
    {
      id: "hr-depi",
      chip: T("HR Analytics", "تحليلات الموارد البشرية"),
      kpis: [
        { to: 10500, label: T("Employees", "الموظفون") },
        { to: 9.98, dec: 2, suf: "%", label: T("Attrition", "ترك العمل") },
        { to: 90.02, dec: 2, suf: "%", label: T("Retention", "الاحتفاظ") },
      ],
      cap: T(
        "Hires 2013–2022 · Headcount by department",
        "التوظيف 2013–2022 · عدد الموظفين حسب القسم",
      ),
      line: [1014, 1057, 1074, 1047, 1100, 1079, 1007, 1011, 1088, 1023],
      bars: [
        bar(1539, "1,539", "Sales", "المبيعات"),
        bar(1534, "1,534", "Mktg", "التسويق"),
        bar(1519, "1,519", "Finance", "المالية"),
        bar(1517, "1,517", "Ops", "العمليات"),
        bar(1481, "1,481", "IT", "التقنية"),
      ],
    },
  ];


    {
      id: "healthcare-appointments",
      chip: T("Healthcare Analytics", "تحليلات الرعاية الصحية"),
      kpis: [
        { to: 720, label: T("Appointments", "المواعيد") },
        { to: 82.22, dec: 2, suf: "%", label: T("Completion rate", "معدل الإكمال") },
        { to: 503725, label: T("Revenue (EGP)", "الإيرادات (ج.م)") },
      ],
      cap: T("Monthly appointments · Revenue by clinic", "المواعيد الشهرية · الإيرادات حسب العيادة"),
      line: [89, 95, 93, 96, 95, 71, 108, 73],
      bars: [
        bar(96850, "96,850", "Mansoura Medical Hub", "مركز المنصورة الطبي"),
        bar(86400, "86,400", "Tanta Care Clinic", "عيادة طنطا"),
        bar(83000, "83,000", "Nasr City Family Clinic", "عيادة مدينة نصر"),
        bar(82875, "82,875", "Alexandria Health Center", "مركز الإسكندرية الصحي"),
        bar(81825, "81,825", "Cairo Downtown Medical Center", "مركز وسط القاهرة الطبي"),
      ],
    },

  const $ = (id) => document.getElementById(id);
  const body = $("hvBody"),
    dotsBox = $("hvDots");
  const lang = () => (window.currentLang === "ar" ? "ar" : "en");
  let idx = 0,
    timer = null,
    swapTimer = null,
    paused = false,
    runId = 0;

  root.style.setProperty("--hv-int", INTERVAL + "ms");

  // dots
  const dots = slides.map((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      go(i);
    });
    dotsBox.appendChild(b);
    return b;
  });

  const fmt = (k, v) =>
    (k.pre || "") +
    (k.dec ? v.toFixed(k.dec) : Math.round(v).toLocaleString("en-US")) +
    (k.suf || "");

  function linePath(a) {
    const w = 300,
      h = 80,
      pad = 8;
    const min = Math.min(...a),
      max = Math.max(...a);
    const pts = a.map((v, i) => [
      (w * i) / (a.length - 1),
      h - pad - ((v - min) / (max - min || 1)) * (h - 2 * pad),
    ]);
    let d = "M" + pts[0][0] + " " + pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const cx = (pts[i - 1][0] + pts[i][0]) / 2;
      d +=
        " C" +
        cx +
        " " +
        pts[i - 1][1] +
        " " +
        cx +
        " " +
        pts[i][1] +
        " " +
        pts[i][0] +
        " " +
        pts[i][1];
    }
    return d;
  }

  function draw(i) {
    const lg = lang();
    const s = slides[i];
    const p = projectData[s.id] || {};
    const pl = p[lg] || p.en || {};
    const tags = p.tags || (p.en && p.en.tags) || [];
    const my = ++runId;

    $("hvTitle").textContent = pl.title || s.id;
    $("hvTag").textContent = tags[0] || "";
    $("hvCap").textContent = s.cap[lg];
    $("hvChipMain").textContent = s.chip[lg];
    $("hvChipSub").textContent =
      (lg === "ar" ? "مشروع " : "Project ") + (i + 1) + " / " + slides.length;

    // KPIs (with count-up)
    const kbox = $("hvKpis");
    kbox.innerHTML = "";
    s.kpis.forEach((k) => {
      const d = document.createElement("div");
      d.className = "hv-kpi";
      const b = document.createElement("b");
      const l = document.createElement("span");
      l.textContent = k.label[lg];
      d.append(b, l);
      kbox.appendChild(d);
      if (k.text) {
        b.textContent = k.text[lg];
      } else if (reduce) {
        b.textContent = fmt(k, k.to);
      } else {
        const t0 = performance.now();
        (function tick(now) {
          if (my !== runId) return;
          const q = Math.min((now - t0) / 1100, 1);
          b.textContent = fmt(k, k.to * (1 - Math.pow(1 - q, 3)));
          if (q < 1) requestAnimationFrame(tick);
        })(t0);
      }
    });

    // line chart (only projects that have a real trend)
    const chart = $("hvChart");
    chart.classList.toggle("no-line", !s.line);
    const path = $("hvPath");
    const clone = path.cloneNode();
    if (s.line) clone.setAttribute("d", linePath(s.line));
    path.replaceWith(clone); // fresh node restarts the draw animation
    clone.id = "hvPath";

    // bars
    const max = Math.max(...s.bars.map((b) => b.v));
    $("hvBars").innerHTML = s.bars
      .map(
        (b, n) =>
          '<div class="hv-bar"><div class="hv-col" style="--h:' +
          ((b.v / max) * 86).toFixed(1) +
          "%;--n:" +
          n +
          '"><em>' +
          b.show +
          "</em><i></i></div><small>" +
          b.label[lg] +
          "</small></div>",
      )
      .join("");

    // dots (re-trigger the progress fill)
    dots.forEach((d) => {
      d.classList.remove("active");
      const project = projectData[slides[dots.indexOf(d)].id] || {};
      d.setAttribute(
        "aria-label",
        ((project[lg] || project.en || {}).title) || "Project",
      );
    });
    void dotsBox.offsetWidth;
    dots[i].classList.add("active");
  }

  function arm() {
    clearTimeout(timer);
    if (paused) return;
    timer = setTimeout(() => go((idx + 1) % slides.length), INTERVAL);
  }

  function go(i) {
    clearTimeout(swapTimer);
    idx = i;
    if (reduce) {
      draw(i);
    } else {
      body.classList.add("is-out");
      swapTimer = setTimeout(() => {
        draw(i);
        body.classList.remove("is-out");
      }, 260);
    }
    arm();
  }

  function setPaused(v) {
    paused = v;
    dotsBox.classList.toggle("paused", v);
    if (v) clearTimeout(timer);
    else go(idx); // restart the full cycle for the current project
  }

  // pause while the pointer or keyboard focus is on the card, or the tab is hidden
  root.addEventListener("mouseenter", () => setPaused(true));
  root.addEventListener("mouseleave", () => setPaused(false));
  root.addEventListener("focusin", () => setPaused(true));
  root.addEventListener("focusout", () => setPaused(false));
  document.addEventListener("visibilitychange", () =>
    setPaused(document.hidden),
  );

  // click the card to open that project's details
  function openProject() {
    const btn = document.querySelector(
      '.project-details-btn[data-project="' + slides[idx].id + '"]',
    );
    if (btn) btn.click();
  }
  root.addEventListener("click", (e) => {
    if (!e.target.closest(".hv-dots")) openProject();
  });
  root.addEventListener("keydown", (e) => {
    if (e.target === root && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openProject();
    }
  });

  document.addEventListener("languagechange", () => draw(idx));

  draw(0);
  arm();
})();

/* =========================
   TAGLINE REVEAL
   Words light up one by one as the section scrolls into view.
========================= */
(function () {
  const section = document.getElementById("tagline");
  const el = section && section.querySelector(".tagline-text");
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let words = [];

  function build() {
    const lg = window.currentLang === "ar" ? "ar" : "en";
    const text = (lg === "ar" ? el.dataset.tAr : el.dataset.tEn) || "";
    el.textContent = "";
    words = text
      .split(" ")
      .filter(Boolean)
      .map((w, i, arr) => {
        const s = document.createElement("span");
        s.className = "tw";
        s.textContent = w;
        el.appendChild(s);
        if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
        return s;
      });
    update();
  }

  function update() {
    if (reduce) {
      words.forEach((w) => w.classList.add("on"));
      return;
    }
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 when the text reaches 85% of the viewport height, 1 when its bottom reaches 55%
    const p = Math.min(
      Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0),
      1,
    );
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  }

  onScrollRaf(update);
  window.addEventListener("resize", update);
  document.addEventListener("languagechange", build);
  build();
})();
