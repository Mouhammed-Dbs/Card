"use strict";
(() => {
  const content = {
    ar: {
      skip: "انتقل إلى المحتوى",
      navWork: "المشاريع",
      navSkills: "المهارات",
      navAbout: "عني",
      talk: "لنتحدث",
      role: "مطوّر برمجيات · من سوريا",
      hello: "مرحباً، أنا محمد دبس.",
      headline: "أفكار تتحوّل<br>إلى تجارب<br><em>حقيقية.</em>",
      heroDescription:
        "أبني ما وراء الواجهة. من تطبيقات الويب والموبايل إلى الأنظمة الخلفية والعوالم التفاعلية.",
      explore: "استكشف أعمالي",
      getInTouch: "تواصل معي",
      workEyebrow: "من الفكرة إلى الكود",
      workTitle: "شغل يحكي عني<span>.</span>",
      workDescription:
        "مشاريع مستقلة ومنظومات مترابطة. نظرة مختصرة على ما أبنيه، والتقنيات وراءه.",
      allProjects: "استعرض جميع المشاريع",
      lessProjects: "اعرض المشاريع المختارة",
      privacyNote:
        "المشاريع الخاصة معروضة بملخصات فقط؛ الكود والتفاصيل الداخلية تبقى خاصة.",
      skillsEyebrow: "أدوات تتحوّل إلى حلول",
      skillsTitle: "من الواجهة<br>إلى البنية التحتية<span>.</span>",
      skillsDescription:
        "تقنيات ومجالات استخدمتها ضمن مشاريعي على GitHub وGitLab، من التطبيقات إلى البيانات والنشر.",
      toolkit: "شاهد المزيد من المكتبات والأدوات",
      aboutEyebrow: "الإنسان وراء الكود",
      location: "سوريا",
      aboutTitle: "أحبّ رؤية الصورة كاملة<span>.</span>",
      aboutText:
        "أنا محمد دبس، مطوّر برمجيات من سوريا. أعمل على الواجهات الأمامية والأنظمة الخلفية وتطبيقات الموبايل، وأستكشف تقاطع البرمجة مع الذكاء الاصطناعي والعوالم ثلاثية الأبعاد وWeb3.",
      aboutText2:
        "أعمالي تمتد من لوحات الإدارة والتجارة الإلكترونية إلى أنظمة النقل والأتمتة. أستمتع بربط أجزاء المنتج معاً: تجربة المستخدم، البيانات، واجهات البرمجة والبنية التي تشغّله.",
      principle1: "تفكير على مستوى المنتج",
      principle2: "تجربة واضحة للمستخدم",
      principle3: "اهتمام بالتفاصيل",
      contactEyebrow: "الفكرة القادمة تبدأ بمحادثة",
      contactTitle: "لنصنع شيئاً<br><em>يستحق التجربة.</em>",
      copy: "نسخ البريد",
      footer: "مبني بشغف، من سوريا.",
      search: "ابحث عن مشروع أو تقنية",
      private: "مشروع خاص",
      public: "كود متاح",
      overview: "عن المشروع",
      privateNote:
        "ملخص عام للمشروع. المستودع والكود والتفاصيل الداخلية غير منشورة.",
      noResults: "ما في نتائج مطابقة. جرّب اسم مشروع أو تقنية مختلفة.",
      usedIn: "ضمن مشاريع",
      copied: "تم نسخ البريد.",
      copyFallback: "يمكنك تحديد عنوان البريد ونسخه، أو الضغط عليه للتواصل.",
      art: "تصوّر بصري",
      close: "إغلاق",
      count: (a, b) => `عرض ${a} من ${b} مشروعاً`,
      categories: {
        all: "الكل",
        web: "ويب وأنظمة",
        mobile: "موبايل",
        web3: "3D وWeb3",
        ai: "AI وتجارب",
      },
    },
    en: {
      skip: "Skip to content",
      navWork: "Work",
      navSkills: "Skills",
      navAbout: "About",
      talk: "Let’s talk",
      role: "SOFTWARE DEVELOPER · SYRIA",
      hello: "Hi, I’m Mouhammed Dbs.",
      headline: "Ideas into<br>working<br><em>experiences.</em>",
      heroDescription:
        "I build beyond the interface. From web and mobile applications to backend systems and interactive worlds.",
      explore: "Explore my work",
      getInTouch: "Get in touch",
      workEyebrow: "FROM IDEA TO IMPLEMENTATION",
      workTitle: "Work that speaks<span>.</span>",
      workDescription:
        "Independent projects and connected ecosystems. A look at what I build and the technologies behind it.",
      allProjects: "Explore all projects",
      lessProjects: "Show selected projects",
      privacyNote:
        "Private projects are presented as brief overviews. Source code and internal details stay private.",
      skillsEyebrow: "TOOLS INTO SOLUTIONS",
      skillsTitle: "From the interface<br>to the infrastructure<span>.</span>",
      skillsDescription:
        "Technologies and disciplines used across my GitHub and GitLab projects, from applications to data and delivery.",
      toolkit: "More libraries & tools",
      aboutEyebrow: "THE PERSON BEHIND THE CODE",
      location: "Syria",
      aboutTitle: "I like the whole picture<span>.</span>",
      aboutText:
        "I’m Mouhammed Dbs, a software developer from Syria. I work across frontend, backend and mobile, exploring where software meets artificial intelligence, 3D worlds and Web3.",
      aboutText2:
        "My projects span management dashboards, eCommerce, transport systems and automation. I enjoy connecting the pieces of a product: the user experience, data, APIs and the infrastructure that brings it to life.",
      principle1: "Product-minded thinking",
      principle2: "Clear user experiences",
      principle3: "Care for the details",
      contactEyebrow: "THE NEXT IDEA STARTS WITH A CONVERSATION",
      contactTitle: "Let’s build something<br><em>worth experiencing.</em>",
      copy: "Copy email",
      footer: "Built with curiosity, from Syria.",
      search: "Search a project or technology",
      private: "PRIVATE PROJECT",
      public: "PUBLIC SOURCE",
      overview: "Project overview",
      privateNote:
        "A high-level project overview. The repository, source code and internal details are not published.",
      noResults: "No matching projects. Try a different name or technology.",
      usedIn: "Used in",
      copied: "Email copied.",
      copyFallback:
        "Select and copy the email address, or click it to get in touch.",
      art: "CONCEPT ART",
      close: "Close",
      count: (a, b) => `Showing ${a} of ${b} projects`,
      categories: {
        all: "All work",
        web: "Web & systems",
        mobile: "Mobile",
        web3: "3D & Web3",
        ai: "AI & experiments",
      },
    },
  };
  Object.assign(content.ar, {
    role: "تطوير متكامل · ويب وموبايل · سوريا",
    headline: "مطوّر برمجيات<br>من الفكرة<br><em>إلى المنتج.</em>",
    heroDescription:
      "أساعد الفرق وأصحاب المشاريع على بناء تطبيقات ويب وموبايل، أنظمة خلفية وتكاملات تربط المنتج ببعضه.",
    explore: "شاهد المشاريع",
    getInTouch: "ناقش مشروعك",
    workEyebrow: "خبرة تظهر في المشاريع",
    workTitle: "أنظمة ومنتجات<br>بأكثر من بُعد<span>.</span>",
    workDescription:
      "نماذج عملية من تطوير الواجهات والأنظمة والموبايل والذكاء الاصطناعي. المشاريع المرتبطة مجمّعة حسب المنتج.",
    fitEyebrow: "للفرق والشركات وأصحاب المشاريع",
    fitTitle: "كيف أساهم في مشروعك<span>.</span>",
    fit1: "منتج ويب متكامل",
    fit1Text:
      "واجهات واضحة، لوحات إدارة وواجهات برمجية متصلة بالبيانات. من تجربة المستخدم إلى الخدمات الخلفية.",
    fit2: "تطبيقات وتجارب متعددة المنصات",
    fit2Text:
      "تطبيقات Flutter وAndroid، مع خدمات مشتركة وتجارب ويب تدعم العربية واتجاه RTL.",
    fit3: "تكاملات وأنظمة متخصصة",
    fit3Text:
      "بوتات Telegram، معالجة بيانات وذكاء اصطناعي، وتجارب 3D وWeb3 حسب احتياج المنتج.",
    aboutTitle: "تقني يفهم ترابط المنتج<span>.</span>",
    contactEyebrow: "لفرصة ضمن فريق أو تعاون على مشروع",
    contactTitle: "تبحث عن مطوّر<br><em>يفهم مشروعك؟</em>",
  });
  Object.assign(content.en, {
    role: "FULL-STACK & MOBILE DEVELOPER · SYRIA",
    headline: "Full-stack<br>developer.<br><em>End to end.</em>",
    heroDescription:
      "I help teams and project owners build web and mobile applications, backend systems and the integrations that connect a product.",
    explore: "View my projects",
    getInTouch: "Discuss your project",
    workEyebrow: "EXPERIENCE THROUGH IMPLEMENTATION",
    workTitle: "Connected systems.<br>Different disciplines<span>.</span>",
    workDescription:
      "Practical work across frontend, backend, mobile and AI. Related repositories are grouped by product.",
    fitEyebrow: "FOR TEAMS, COMPANIES & PROJECT OWNERS",
    fitTitle: "Where I can contribute<span>.</span>",
    fit1: "Full-stack web products",
    fit1Text:
      "Clear interfaces, administration dashboards and data-connected APIs. From the user experience to backend services.",
    fit2: "Cross-platform experiences",
    fit2Text:
      "Flutter and native Android applications, shared backend services, and web experiences with Arabic and RTL support.",
    fit3: "Integrations & specialized systems",
    fit3Text:
      "Telegram bots, data processing and applied AI, with 3D and Web3 experiences where the product calls for them.",
    aboutTitle: "A developer who connects the pieces<span>.</span>",
    contactEyebrow: "FOR A ROLE ON YOUR TEAM OR A PROJECT COLLABORATION",
    contactTitle: "Looking for a developer<br><em>who gets your product?</em>",
  });
  Object.assign(content.ar, {
    role: "مهندس معلوماتية · تطوير متكامل · سوريا",
    hello: "محمد دبس — مهندس برمجيات ومطوّر متكامل.",
    experienceNav: "الخبرة",
    experienceEyebrow: "مسار مهني وأساس أكاديمي",
    experienceTitle: "خبرة عملية.<br>وخلفية هندسية<span>.</span>",
    freelanceRole: "مطوّر متكامل — عمل حر",
    freelanceDate: "2022 – حتى الآن",
    freelanceText:
      "تطوير تطبيقات ويب بواجهات وخدمات خلفية، تكامل بوابات الدفع عبر Stripe، ونشر وإدارة التطبيقات على Ubuntu باستخدام PM2 وApache2.",
    viewRole: "مطوّر واجهات أمامية — View Company",
    viewDate: "ديسمبر 2023 – أغسطس 2024",
    viewText:
      "عمل بدوام كامل على منصة تداول قائمة على البلوكتشين باستخدام Next.js وReact، مع دمج البيانات اللحظية والمعاملات والتعاون مع فريق تجربة المستخدم.",
    degreeTitle: "بكالوريوس الهندسة المعلوماتية",
    degreeDate: "2019 – 2025",
    degreeText:
      "جامعة تشرين — تخصص الذكاء الاصطناعي. مشروع التخرّج: Intelligent Mental Care، نظام تجريبي يعتمد على معالجة اللغة الطبيعية والتعلّم الآلي.",
    degreeGpa: "المعدل: 3.83 / 4.0",
    skillsDescription:
      "تقنيات ومجالات استخدمتها ضمن مشاريعي وخبرتي العملية، من التطبيقات إلى البيانات والنشر.",
    aboutText:
      "أنا محمد دبس، خريج الهندسة المعلوماتية من جامعة تشرين عام 2025، بتخصص الذكاء الاصطناعي. أعمل على تطوير المنتجات عبر الواجهات الأمامية والخدمات الخلفية وتطبيقات الموبايل، مع اهتمام بالعوالم ثلاثية الأبعاد وWeb3.",
  });
  Object.assign(content.en, {
    role: "INFORMATICS ENGINEER · FULL-STACK DEVELOPER · SYRIA",
    hello: "Mouhammed Dbs — software engineer & full-stack developer.",
    experienceNav: "Experience",
    experienceEyebrow: "PROFESSIONAL EXPERIENCE & EDUCATION",
    experienceTitle:
      "Practical experience.<br>Engineering foundations<span>.</span>",
    freelanceRole: "Full-stack Developer — Freelance",
    freelanceDate: "2022 – Present",
    freelanceText:
      "Developing frontend and backend web applications, integrating Stripe payments, and deploying and managing applications on Ubuntu with PM2 and Apache2.",
    viewRole: "Frontend Developer — View Company",
    viewDate: "Dec 2023 – Aug 2024",
    viewText:
      "Full-time frontend development for a blockchain trading platform using Next.js and React, integrating live data and transactions while collaborating with the UX/UI team.",
    degreeTitle: "BSc in Informatics Engineering",
    degreeDate: "2019 – 2025",
    degreeText:
      "Tishreen University — Artificial Intelligence specialization. Graduation project: Intelligent Mental Care, an experimental system using natural language processing and machine learning.",
    degreeGpa: "GPA: 3.83 / 4.0",
    skillsDescription:
      "Technologies and disciplines used across my projects and professional experience, from applications to data and delivery.",
    aboutText:
      "I’m Mouhammed Dbs, an Informatics Engineering graduate from Tishreen University, class of 2025, specializing in Artificial Intelligence. I develop products across frontend, backend and mobile, with an interest in 3D worlds and Web3.",
  });
  const { projects, skills, toolkit } = window.PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  let language = "ar",
    filter = "all",
    expanded = false;
  try {
    const stored = localStorage.getItem("portfolio-language");
    if (stored === "en" || stored === "ar") language = stored;
  } catch {}
  const text = () => content[language];
  const tags = (items) =>
    items.map((item) => `<span class="tag">${escape(item)}</span>`).join("");
  function renderProjects() {
    const query = $("#project-search").value.trim().toLocaleLowerCase();
    const matching = projects.filter(
      (p) =>
        (filter === "all" ||
          p.category === filter ||
          (p.also || []).includes(filter)) &&
        [p.name, p.description.ar, p.description.en, ...p.tags]
          .join(" ")
          .toLocaleLowerCase()
          .includes(query),
    );
    const visible =
      expanded || query || filter !== "all" ? matching : matching.slice(0, 6);
    $("#project-grid").innerHTML = visible.length
      ? visible
          .map(
            (p) =>
              `<article class="project-card"><button class="project-open" data-project="${p.id}" aria-label="${escape(text().overview + " — " + p.name)}"><div class="project-art art-${p.art}" aria-hidden="true"><span class="art-corner">${p.category.toUpperCase()}</span><span class="art-word">${escape(p.word)}</span><span class="art-caption">${text().art}</span></div><div class="project-meta"><span>${escape(text().categories[p.category])}</span><span class="${p.private ? "private-badge" : ""}">${p.private ? "◈ " : ""}${p.private ? text().private : text().public}</span></div><h3 dir="ltr">${escape(p.name)}</h3></button><p class="project-description">${escape(p.description[language])}</p><div class="tags" dir="ltr">${tags(p.tags.slice(0, 4))}</div><div class="project-bottom"><button data-project="${p.id}">${text().overview}</button>${p.links ? `<a href="${escape(p.links[0][1])}" target="_blank" rel="noopener noreferrer" aria-label="${escape(p.name + " on " + p.links[0][0])}">GitHub</a>` : `<span class="private-badge">◈</span>`}</div></article>`,
          )
          .join("")
      : `<p class="empty-state">${text().noResults}</p>`;
    $("#results-note").textContent = text().count(
      visible.length,
      matching.length,
    );
    const toggle = $("#show-all");
    toggle.hidden = Boolean(query || filter !== "all");
    toggle.textContent = expanded ? text().lessProjects : text().allProjects;
    toggle.setAttribute("aria-expanded", String(expanded));
  }
  function renderLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.innerHTML = text()[el.dataset.i18n];
    });
    $("#language").textContent = language === "ar" ? "EN" : "عربي";
    $("#language").setAttribute(
      "aria-label",
      language === "ar" ? "Switch to English" : "التبديل إلى العربية",
    );
    $("#project-search").placeholder = text().search;
    $("#project-search").setAttribute("aria-label", text().search);
    $("#filters").setAttribute(
      "aria-label",
      language === "ar" ? "تصفية المشاريع" : "Project filters",
    );
    $("#dialog-close").setAttribute("aria-label", text().close);
    $("#copy-status").textContent = "";
    $("#filters").innerHTML = Object.entries(text().categories)
      .map(
        ([id, label]) =>
          `<button class="filter" data-filter="${id}" aria-pressed="${filter === id}">${label}</button>`,
      )
      .join("");
    $("#skills-grid").innerHTML = skills
      .map(
        (s) =>
          `<article class="skill-group"><span class="skill-icon" aria-hidden="true" dir="ltr">${escape(s.icon)}</span><h3>${escape(s.title[language])}</h3><p>${s.items.map(escape).join("<br>")}</p><small class="skill-evidence">${text().usedIn}: <bdi>${escape(s.evidence)}</bdi></small></article>`,
      )
      .join("");
    renderProjects();
  }
  function openProject(id) {
    const p = projects.find((project) => project.id === id);
    if (!p) return;
    $("#dialog-content").innerHTML =
      `<p class="dialog-category">${escape(text().categories[p.category])} · ${p.private ? text().private : text().public}</p><h2 id="dialog-title" dir="ltr">${escape(p.name)}</h2><p>${escape(p.description[language])}</p><div class="tags" dir="ltr">${tags(p.tags)}</div>${p.private ? `<p>${text().privateNote}</p>` : ""}${p.note ? `<p>${escape(p.note[language])}</p>` : ""}${p.links ? `<div class="dialog-links" dir="ltr">${p.links.map(([label, url]) => `<a class="button secondary" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`).join("")}</div>` : ""}`;
    $("#project-dialog").showModal();
  }
  $("#language").addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    try {
      localStorage.setItem("portfolio-language", language);
    } catch {}
    renderLanguage();
  });
  $("#filters").addEventListener("click", (e) => {
    const button = e.target.closest("[data-filter]");
    if (!button) return;
    filter = button.dataset.filter;
    renderLanguage();
  });
  $("#project-search").addEventListener("input", renderProjects);
  $("#show-all").addEventListener("click", () => {
    expanded = !expanded;
    renderProjects();
    if (!expanded)
      $("#work").scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  });
  $("#project-grid").addEventListener("click", (e) => {
    const button = e.target.closest("[data-project]");
    if (button) openProject(button.dataset.project);
  });
  $("#dialog-close").addEventListener("click", () =>
    $("#project-dialog").close(),
  );
  $("#project-dialog").addEventListener("click", (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    if (
      e.target === e.currentTarget &&
      (e.clientX < box.left ||
        e.clientX > box.right ||
        e.clientY < box.top ||
        e.clientY > box.bottom)
    )
      e.currentTarget.close();
  });
  $("#copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("mouhammeddbs@gmail.com");
      $("#copy-status").textContent = text().copied;
    } catch {
      $("#copy-status").textContent = text().copyFallback;
    }
  });
  $("#year").textContent = new Date().getFullYear();
  $("#toolkit-content").innerHTML = tags(toolkit);
  for (let i = 1; i <= 7; i++) {
    const latitude = document.createElement("span");
    latitude.className = "latitude";
    latitude.style.height = `${i * 12}%`;
    $("#sphere").append(latitude);
    const longitude = document.createElement("span");
    longitude.className = "longitude";
    longitude.style.width = `${i * 12}%`;
    $("#sphere").append(longitude);
  }
  renderLanguage();
})();
