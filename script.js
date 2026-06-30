/* ==========================================================================
   VANILLA JAVASCRIPT LOGIC & BILINGUAL INTERACTIVE SUITE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. LANGUAGE & RTL MANAGEMENT (BILINGUAL SYSTEM)
  // ==========================================================================
  const langToggle = document.getElementById('lang-toggle');
  const htmlElement = document.documentElement;

  // Retrieve saved language or default to English
  let savedLang = localStorage.getItem('lang') || 'ar';
  
  const applyLanguage = (lang) => {
    if (lang === 'ar') {
      document.body.classList.add('lang-ar');
      document.body.classList.remove('lang-en');
      htmlElement.setAttribute('dir', 'rtl');
      htmlElement.setAttribute('lang', 'ar');
    } else {
      document.body.classList.add('lang-en');
      document.body.classList.remove('lang-ar');
      htmlElement.setAttribute('dir', 'ltr');
      htmlElement.setAttribute('lang', 'en');
    }
    localStorage.setItem('lang', lang);
  };

  applyLanguage(savedLang);

  langToggle.addEventListener('click', () => {
    const currentLang = localStorage.getItem('lang') === 'ar' ? 'en' : 'ar';
    applyLanguage(currentLang);
    updateActiveNavLink();
  });

  // ==========================================================================
  // 2. THEME MANAGEMENT (DARK / LIGHT MODE)
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');

  // Check for saved theme preference, default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // ==========================================================================
  // 3. SCROLL HEADER & BACK TO TOP BUTTON
  // ==========================================================================
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }

    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================================================
  // 4. NAVIGATION DRAWER FOR MOBILE DEVICES
  // ==========================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const mobileNavBackdrop = document.getElementById('mobile-nav-backdrop');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const openMobileNav = () => {
    mobileNav.classList.add('open');
    mobileNavBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden'; 
  };

  const closeMobileNav = () => {
    mobileNav.classList.remove('open');
    mobileNavBackdrop.classList.remove('open');
    document.body.style.overflow = ''; 
  };

  mobileMenuBtn.addEventListener('click', openMobileNav);
  mobileNavClose.addEventListener('click', closeMobileNav);
  mobileNavBackdrop.addEventListener('click', closeMobileNav);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // ==========================================================================
  // 5. ACTIVE LINK TRACKING (SCROLLSPY)
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const updateActiveNavLink = () => {
    let currentActive = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 120) {
        currentActive = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });

    mobileNavLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink);

  // ==========================================================================
  // 6. INTERSECTION OBSERVER FOR FADE-UP ANIMATIONS & SKILL PROGRESS BARS
  // ==========================================================================
  const fadeObserverOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); 
      }
    });
  }, fadeObserverOptions);

  const elementsToAnimate = document.querySelectorAll('.fade-up, .fade-in');
  elementsToAnimate.forEach(el => fadeObserver.observe(el));

  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const pctValue = bar.getAttribute('data-pct');
        bar.style.width = pctValue;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  const progressBars = document.querySelectorAll('.skill-progress-bar');
  progressBars.forEach(bar => skillObserver.observe(bar));

  setTimeout(() => {
    const bars = document.querySelectorAll('#hero-chart .chart-bar');
    bars.forEach(bar => {
      const targetHeight = bar.getAttribute('data-height');
      bar.style.height = targetHeight;
    });
  }, 300);

  // ==========================================================================
  // 7. NUMERIC COUNTERS ANIMATION (STATS)
  // ==========================================================================
  const statsSection = document.getElementById('stats');
  let countersAnimated = false;

  const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000; 
      const stepTime = Math.max(Math.floor(duration / target), 10);
      let currentVal = 0;
      
      const timer = setInterval(() => {
        if (target < 100) {
          currentVal += 1;
        } else {
          currentVal += Math.ceil(target / 80);
        }

        if (currentVal >= target) {
          counter.textContent = target.toLocaleString() + (target === 5 ? '+' : target === 20 ? '+' : '');
          clearInterval(timer);
        } else {
          counter.textContent = currentVal.toLocaleString();
        }
      }, stepTime);
    });
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        animateCounters();
        countersAnimated = true;
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ==========================================================================
  // 8. BILINGUAL CLIENT CASE STUDIES DATABASE & MODAL POPUP
  // ==========================================================================
  const projectsData = {
    gharsan: {
      name: { en: "Gharsan", ar: "غرسان" },
      industry: { en: "E-commerce (Agricultural & Seed Products)", ar: "التجارة الإلكترونية (متجر زراعي)" },
      services: { 
        en: ["Technical SEO Audit", "Indexing Issue Fixes", "Site Architecture", "Product Page Optimization", "Keyword Research & Mapping", "Internal Linking Optimization", "Core Web Vitals Speed-Up"],
        ar: ["تنفيذ Technical SEO Audit شامل", "إصلاح مشاكل Crawling & Indexing", "تحسين بنية الموقع", "تحسين صفحات المنتجات والتصنيفات", "Keyword Research & Keyword Mapping", "تحسين Internal Linking", "تحسين سرعة الموقع وCore Web Vitals"]
      },
      results: {
        en: [
          "Organic Impressions: 1.52M+",
          "Organic Clicks: 11.3K+",
          "Qualified Leads: 1,650+",
          "Average Search Position: 8.9",
          "Drove a huge organic search visibility growth and got hundreds of keywords to Page 1.",
          "Enhanced product CTR and built a durable technical structure supporting future growth."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +1.52M",
          "النقرات العضوية (Clicks): +11.3K",
          "العملاء المستهدفين (Qualified Leads): +1,650",
          "متوسط الترتيب في البحث (Average Position): 8.9",
          "تحقيق نمو كبير في الظهور العضوي ووصول مئات الكلمات المفتاحية إلى الصفحة الأولى.",
          "تحسين معدل النقر CTR وبناء أساس تقني متين يدعم النمو المستدام."
        ]
      },
      description: {
        en: "Gharsan is a Saudi e-commerce store specializing in agricultural products. The project aimed to boost organic search visibility, improve user experience, and drive qualified traffic that converts into sales. The strategy focused on resolving technical SEO errors, optimizing page layouts, and crafting content aligned with search intent.",
        ar: "غرسان هو متجر إلكتروني سعودي متخصص في المنتجات الزراعية، وكان الهدف من المشروع هو تعزيز الظهور العضوي في محركات البحث، وتحسين تجربة المستخدم، وزيادة عدد الزيارات المؤهلة التي تتحول إلى عملاء فعليين. ركزت الاستراتيجية على معالجة الجوانب التقنية للموقع، وتحسين بنية الصفحات، وتطوير المحتوى بما يتوافق مع نية الباحث."
      },
      chartData: [20, 45, 70, 95, 120, 140]
    },
    almaha: {
      name: { en: "Almaha Perfumes", ar: "المها للعود" },
      industry: { en: "E-commerce (Perfumes & Luxury Incense)", ar: "التجارة الإلكترونية (العطور)" },
      services: { 
        en: ["Technical SEO Audit", "Product & Category Page Optimization", "Meta Tags Optimization", "Image SEO Tuning", "Core Web Vitals Performance", "Internal Linking Strategy", "Search Intent Content Optimization"],
        ar: ["Technical SEO Audit", "تحسين صفحات المنتجات والتصنيفات", "تحسين العناوين والوصف", "تحسين الصور", "تحسين Core Web Vitals", "بناء Internal Linking Strategy", "تحسين المحتوى وفق Search Intent"]
      },
      results: {
        en: [
          "Organic Impressions: 1.18M+",
          "Organic Clicks: 8.42K+",
          "Average Search Position: 4.2",
          "Qualified Leads / Conversions: 850+",
          "Secured Page 1 Google KSA rankings for highly competitive commercial search terms.",
          "Improved CTR and boosted sales conversion rates directly from organic channels."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +1.18M",
          "النقرات العضوية (Clicks): +8.42K",
          "متوسط الترتيب في البحث (Average Position): 4.2",
          "المبيعات والعملاء (Qualified Leads): +850",
          "تصدر كلمات شرائية عالية المنافسة بالصفحة الأولى وتوجيه الزيارات التجارية لصفحة الشراء.",
          "تحسين ظهور منتجات العطور وتصميم واجهات الشراء لرفع معدل التحويل."
        ]
      },
      description: {
        en: "Almaha Perfumes operates an online store catering to the GCC luxury market. We optimized user search intent mapping, created product comparisons blocks, and structured internal category flows, placing high-intent terms on primary landing pages.",
        ar: "المها للعود متجر إلكتروني متخصص في العطور والمنتجات الفاخرة. تم تنفيذ استراتيجية SEO متكاملة تهدف إلى تحسين ظهور المنتجات في نتائج البحث، واستهداف الكلمات الشرائية عالية القيمة، وتحويل الزيارات العضوية إلى مبيعات."
      },
      chartData: [15, 30, 48, 65, 78, 85]
    },
    dr_khalid: {
      name: { en: "Dr Khalid Alzahrani", ar: "د. خالد الزهراني" },
      industry: { en: "Healthcare & Specialized Medical Services", ar: "الرعاية الصحية" },
      services: { 
        en: ["Technical SEO Audit", "Medical SEO Strategy", "Local SEO & Google Maps", "Service Landing Pages", "Medical Schema Integration", "Core Web Vitals Performance", "Search Intent Content Setup", "Google Business Profile Tuning"],
        ar: ["Technical SEO Audit", "Medical SEO", "Local SEO", "تحسين صفحات الخدمات", "تحسين Schema الطبية", "تحسين Core Web Vitals", "تحسين المحتوى وفق Search Intent", "تحسين Google Business Profile"]
      },
      results: {
        en: [
          "Organic Impressions: 110K+",
          "Organic Clicks: 11.1K+",
          "Qualified Leads / Bookings: 1,250+",
          "Average Search Position: 8.9",
          "Pushed key plastic surgery & clinical keywords to Google KSA position #1.",
          "Boosted localized map search presence across clinics, driving a surge in consultations."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +110K",
          "النقرات العضوية (Clicks): +11.1K",
          "الحجوزات والعملاء (Qualified Leads): +1,250",
          "متوسط الترتيب في البحث (Average Position): 8.9",
          "تصدر الرتبة #1 للكلمات الطبية الكبرى المستهدفة وتسهيل وصول المرضى للخدمات.",
          "تحسين ظهور العيادات في خرائط جوجل وتعزيز الثقة الرقمية والمصداقية الطبية (E-E-A-T)."
        ]
      },
      description: {
        en: "A specialized healthcare SEO project focused on boosting clinical search visibility, driving appointment bookings through an integrated strategy combining technical fixes, medical content strategy, and local search presence.",
        ar: "مشروع متخصص في المجال الطبي، ركز على تحسين ظهور الخدمات الطبية في نتائج البحث، وزيادة عدد الحجوزات من خلال استراتيجية SEO تجمع بين التحسينات التقنية، وتحسين المحتوى، وتعزيز الظهور المحلي."
      },
      chartData: [20, 50, 90, 150, 220, 340]
    },
    dr_ahmed: {
      name: { en: "Dr Ahmed Saeed", ar: "د. أحمد سعيد" },
      industry: { en: "Healthcare & Dental Clinics", ar: "الرعاية الصحية" },
      services: { 
        en: ["Technical SEO Audit", "Site Architecture", "Medical Content Optimization", "Keyword Research", "Internal Linking Strategy", "Page Speed Optimization"],
        ar: ["Technical SEO Audit", "تحسين بنية الموقع", "تحسين المحتوى الطبي", "Keyword Research", "Internal Linking Strategy", "تحسين سرعة الموقع"]
      },
      results: {
        en: [
          "Organic Impressions: 45K+",
          "Organic Clicks: 4.6K+",
          "Qualified Leads / Appts: 520+",
          "Average Search Position: 8.3",
          "Top rankings for primary local dental terms in Google KSA.",
          "Built a durable technical baseline, lowering overall paid ads client acquisition cost."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +45K",
          "النقرات العضوية (Clicks): +4.6K",
          "الحجوزات والعيادة (Qualified Leads): +520",
          "متوسط الترتيب في البحث (Average Position): 8.3",
          "رفع ظهور الخدمات في محركات البحث وتصدر الكلمات الطبية بالمناطق المستهدفة.",
          "تقليص الاعتماد على الإعلانات الممولة وجذب مرضى جدد بشكل عضوي مستدام."
        ]
      },
      description: {
        en: "The project targeted optimizing site speed and architecture, developing medical service landings, and boosting dental center visibility to attract new patients and secure sustainable organic traffic.",
        ar: "استهدف المشروع تحسين البنية التقنية للموقع، وتطوير صفحات الخدمات، وتعزيز ظهور الموقع في نتائج البحث، بما يساهم في جذب مرضى جدد وتحقيق نمو مستدام في الزيارات العضوية."
      },
      chartData: [10, 25, 45, 68, 90, 120]
    },
    dr_mohammed: {
      name: { en: "Dr Mohammed Fathy", ar: "د. محمد فتحي" },
      industry: { en: "Healthcare & Clinical Services", ar: "الرعاية الصحية" },
      services: { 
        en: ["Technical SEO Audit", "Site Architecture", "Service Pages Optimization", "Keyword Research", "Medical Schema Setup", "Medical Content Optimization", "Page Speed Tuning"],
        ar: ["Technical SEO Audit", "تحسين بنية الموقع", "تحسين صفحات الخدمات", "Keyword Research", "تحسين Schema", "تحسين المحتوى الطبي", "تحسين سرعة الموقع"]
      },
      results: {
        en: [
          "Organic Impressions: 60K+",
          "Organic Clicks: 5.2K+",
          "Qualified Leads / Bookings: 680+",
          "Average Search Position: 8.5",
          "Consistent rank lifts for core therapeutic terms in Egypt.",
          "Established a strong digital clinical authority and increased booking conversion."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +60K",
          "النقرات العضوية (Clicks): +5.2K",
          "الاستفسارات والحجوزات (Qualified Leads): +680",
          "متوسط الترتيب في البحث (Average Position): 8.5",
          "تحقيق نمو مستمر في تصدر الكلمات الطبية المستهدفة وتسهيل حجز العيادة.",
          "تعزيز الحضور الرقمي والمصداقية الطبية وبناء أساس مرن للنمو العضوي."
        ]
      },
      description: {
        en: "The project aimed to enhance the physician's digital presence in organic search results, optimize service page listings, and capture new patient bookings using an integrated technical and editorial SEO strategy.",
        ar: "يهدف المشروع إلى تعزيز الحضور الرقمي للطبيب في نتائج البحث، وتحسين ظهور الخدمات الطبية، واستقطاب مرضى جدد من خلال استراتيجية SEO متكاملة تعتمد على التحسينات التقنية وتطوير المحتوى."
      },
      chartData: [12, 28, 42, 60, 85, 110]
    },
    ultravision: {
      name: { en: "Ultra Vision", ar: "ألترا فيجن" },
      industry: { en: "E-commerce & Vision Care Services", ar: "متجر بصريات ومراكز عيون" },
      services: { 
        en: ["Website Migration Management", "Technical Audit", "Core Web Vitals Boost"],
        ar: ["إدارة هجرة المواقع", "سيو تقني متقدم", "سرعة الموقع وتجربة المستخدم"]
      },
      results: {
        en: [
          "Secured a successful multi-subdomain migration with 0% overall traffic drop.",
          "Decreased Largest Contentful Paint (LCP) time by 1.8 seconds, passing Core Web Vitals.",
          "Boosted overall organic site visibility by 45% in Riyadh and Dubai.",
          "Streamlined technical duplicate content rules on e-commerce variations."
        ],
        ar: [
          "نقل ناجح للموقع للمنصة الجديدة مع الحفاظ التام على أرقام الزيارات بنسبة 100%.",
          "تسريع استجابة الصفحة الرئيسية بمقدار 1.8 ثانية واجتياز اختبارات سرعة جوجل.",
          "زيادة معدل ظهور متجر النظارات في محركات البحث بالرياض ودبي بنسبة 45%.",
          "ضبط مشاكل الصفحات المتكررة الناتجة عن اختلاف ألوان وأحجام المنتجات."
        ]
      },
      description: {
        en: "Ultra Vision is a major eye care provider and sunglasses retailer in the GCC. The client underwent a complete platform overhaul. We managed the migration mapping 3,000+ old URLs, implementing robust redirection logic, and optimizing load speed scripts.",
        ar: "ألترا فيجن هي شبكة مراكز للبصريات ومتجر إلكتروني في الخليج. قمنا بالإشراف على عملية انتقال الموقع بالكامل إلى نظام تشغيل جديد عبر إعداد خريطة توجيه لأكثر من 3000 رابط وحل المشاكل التقنية في سرعة تحميل النصوص والصور."
      },
      chartData: [5, 15, 20, 32, 40, 45]
    },
    capital: {
      name: { en: "The Capital", ar: "ذا كابيتال" },
      industry: { en: "Real Estate & Investment Projects", ar: "العقارات والاستثمار" },
      services: { 
        en: ["Technical SEO Audit", "Project pages optimization", "Content optimization", "Keyword Research", "Internal linking optimization", "Page speed optimization", "Structured Data (Schema) setup"],
        ar: ["Technical SEO Audit", "تحسين صفحات المشاريع", "تحسين المحتوى", "Keyword Research", "تحسين Internal Linking", "تحسين سرعة الموقع", "تحسين Structured Data"]
      },
      results: {
        en: [
          "Significant improvement in real estate keyword rankings.",
          "Enhanced organic visibility for all target projects.",
          "Lifting qualified visitor counts.",
          "Improved conversion rate from organic clicks to inquiry leads.",
          "Increased organic search visibility and digital footprint for the brokerage firm."
        ],
        ar: [
          "تحسن ملحوظ في ترتيب الكلمات العقارية.",
          "زيادة الظهور العضوي للمشاريع.",
          "نمو الزيارات المؤهلة.",
          "تحسين معدل التحويل من الزيارات إلى استفسارات.",
          "زيادة وصول العملاء المحتملين للمشاريع العقارية وتحسين الحضور الرقمي للشركة."
        ]
      },
      description: {
        en: "A real estate project focusing on marketing investment properties and residential units. An SEO strategy was deployed to increase project page visibility and target high-intent property searchers.",
        ar: "مشروع عقاري يركز على تسويق المشاريع والوحدات الاستثمارية، وتم تنفيذ استراتيجية SEO لزيادة ظهور صفحات المشاريع واستهداف الباحثين عن الفرص العقارية."
      },
      chartData: [30, 48, 62, 75, 88, 95]
    },
    zein: {
      name: { en: "Zein Limousine", ar: "Zein Limousine" },
      industry: { en: "Luxury Transportation & Limousine Services", ar: "خدمات الليموزين والنقل الفاخر" },
      services: { 
        en: ["Technical SEO Audit", "Landing Pages Optimization", "Local SEO", "Service Pages Optimization", "Page Speed Tuning", "Internal Linking Optimization", "Structured Schema Setup", "Google Business Profile Tuning"],
        ar: ["Technical SEO Audit", "تحسين Landing Pages", "Local SEO", "تحسين صفحات الخدمات", "تحسين سرعة الموقع", "تحسين Internal Linking", "تحسين Schema", "تحسين Google Business Profile"]
      },
      results: {
        en: [
          "Increased overall search visibility in localized target Google Maps pack layouts.",
          "Significant organic keyword rank lifts for primary high-volume limousine search queries.",
          "Continuous organic user traffic expansion and booking requests from organic search.",
          "Improved search visibility inside major regional Saudi airports and travel networks."
        ],
        ar: [
          "زيادة الظهور في نتائج البحث المحلية وجذب طلبات الحجز الفورية.",
          "تحسين ترتيب الكلمات التجارية وعروض السفر لخدمات التوصيل.",
          "زيادة الزيارات العضوية المباشرة للموقع والاتصالات اليومية.",
          "ارتفاع طلبات الحجز من البحث وتحسين ظهور العيادات والفروع بخرائط جوجل."
        ]
      },
      description: {
        en: "Zein Limousine is a specialized luxury transport provider in Saudi Arabia. We boosted their local map rankings and service visibility, ensuring they capture corporate and traveler requests directly.",
        ar: "Zein Limousine هي شركة متخصصة في خدمات الليموزين والنقل الفاخر داخل المملكة العربية السعودية. ركز المشروع على تحسين الظهور في نتائج البحث المحلية واستهداف العملاء الباحثين عن خدمات النقل الفاخر وحجوزات المطارات والرحلات الخاصة."
      },
      chartData: [15, 30, 45, 60, 72, 85]
    },
    joury: {
      name: { en: "Joury Jewelry", ar: "جوري للذهب" },
      industry: { en: "E-commerce (Gold & Luxury Jewelry Retail)", ar: "الذهب والمجوهرات" },
      services: { 
        en: ["Technical SEO Audit", "Product Page Optimization", "Category Page Optimization", "Keyword Research", "Internal Linking Optimization", "Content Optimization", "Core Web Vitals Performance"],
        ar: ["Technical SEO Audit", "تحسين صفحات المنتجات", "تحسين صفحات التصنيفات", "Keyword Research", "تحسين Internal Linking", "تحسين المحتوى", "تحسين Core Web Vitals"]
      },
      results: {
        en: [
          "Organic Impressions: 1.06M+",
          "Organic Clicks: 11.6K+",
          "Qualified Leads / Conversions: 1,250+",
          "Average Search Position: 7.6",
          "Surge in organic impressions and significant product visibility expansion in search listings.",
          "Transactional keywords reached page 1, boosting customer inquiries and checkout rates."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +1.06M",
          "النقرات العضوية (Clicks): +11.6K",
          "العملاء والطلبات (Qualified Leads): +1,250",
          "متوسط الترتيب في البحث (Average Position): 7.6",
          "نمو كبير في الظهور العضوي وتوجيه الكلمات الشرائية لصفحات المنتجات المخصصة.",
          "زيادة حجم المبيعات والعملاء المحتملين وتسهيل تجربة تصفح المتجر لرفع التحويل."
        ]
      },
      description: {
        en: "An online store specializing in gold and luxury jewelry. We deployed a data-driven SEO strategy targeting product catalog indexing, visual asset tags optimization, and GCC shopping search behaviors.",
        ar: "متجر إلكتروني متخصص في الذهب والمجوهرات، استهدف تحسين ظهور المنتجات الفاخرة في نتائج البحث، وزيادة عدد العملاء المحتملين عبر استراتيجية SEO تعتمد على البيانات."
      },
      chartData: [20, 45, 68, 85, 98, 110]
    },
    dkhina: {
      name: { en: "Dkhina", ar: "دخينة" },
      industry: { en: "E-commerce (Luxury Fragrances & Incense)", ar: "التجارة الإلكترونية" },
      services: { 
        en: ["Product Page Optimization", "Content Strategy Optimization", "Images Optimization", "Structured Schema Setup", "Core Web Vitals Tuning", "Keyword Optimization"],
        ar: ["تحسين صفحة المنتج", "تحسين المحتوى", "تحسين الصور", "تحسين Schema", "تحسين Core Web Vitals", "Keyword Optimization"]
      },
      results: {
        en: [
          "Organic Impressions: 9.88K+",
          "Organic Clicks: 226+",
          "Average Search Position: Significant Improvement",
          "Organic CTR: Continuous Growth",
          "Primary transactional target terms reached page 1 search visibility.",
          "Enhanced product display visibility and drove a growth in direct checkout transactions."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +9.88K",
          "النقرات العضوية (Clicks): +226",
          "متوسط الترتيب في البحث (Average Position): تحسن ملحوظ",
          "معدل النقر CTR: تحسن مستمر",
          "وصول الكلمات الشرائية المستهدفة لصفحة المنتج الأولى وضمان تقدمها بالنتائج.",
          "تحسين ظهور المنتج الرئيسي وجذب زيارات مؤهلة ترفع المبيعات العضوية الصافية."
        ]
      },
      description: {
        en: "An online store specializing in luxury products. The project focused on optimizing the primary product page and driving targeted organic traffic through technical SEO and content editing.",
        ar: "متجر إلكتروني متخصص في المنتجات الفاخرة، ركز المشروع على تحسين ظهور المنتج الرئيسي وزيادة عدد الزيارات المؤهلة من خلال تحسين الأداء التقني والمحتوى."
      },
      chartData: [10, 28, 48, 62, 85, 98]
    },
    kayan: {
      name: { en: "Kayan Future", ar: "كيان المستقبل" },
      industry: { en: "Education & Nursery Services", ar: "التعليم والحضانات" },
      services: { 
        en: ["Technical SEO", "Local SEO", "Keyword Research", "Content Optimization", "Service Pages Optimization", "Internal Linking Setup", "Page Speed Optimization"],
        ar: ["Technical SEO", "Local SEO", "Keyword Research", "تحسين المحتوى", "تحسين صفحات الخدمات", "Internal Linking", "تحسين سرعة الموقع"]
      },
      results: {
        en: [
          "Organic Impressions: 717K+",
          "Organic Clicks: 8.46K+",
          "Qualified Leads / Registrations: 650+",
          "Continuous organic visibility growth leading to a surge in parent registration inquiries.",
          "Lifting localized educational query positions and maps visibility in Saudi Arabia."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +717K",
          "النقرات العضوية (Clicks): +8.46K",
          "العملاء والتسجيلات (Qualified Leads): +650",
          "نمو متواصل في الكلمات الدلالية وجذب مكالمات واستفسارات حجز المقاعد.",
          "تحسين تصنيف الخدمات التعليمية بالخرائط المحلية وتسهيل وصول أولياء الأمور."
        ]
      },
      description: {
        en: "Kayan Future is an educational project aiming to attract parents looking for nursery and schooling services. We deployed a localized SEO plan to rank primary training and child care keywords.",
        ar: "كيان المستقبل هو مشروع تعليمي يهدف إلى جذب أولياء الأمور الباحثين عن الحضانات والخدمات التعليمية، وتم تنفيذ استراتيجية SEO متكاملة لتحسين ظهور الخدمات التعليمية."
      },
      chartData: [15, 32, 50, 68, 78, 84]
    },
    maskan: {
      name: { en: "Maskan Arabia", ar: "مسكن العربية" },
      industry: { en: "Real Estate Properties Development", ar: "العقارات" },
      services: { 
        en: ["Technical SEO Audit", "Project Pages Optimization", "Content Optimization", "Keyword Research", "Internal Linking Setup", "Page Speed Optimization", "Structured Data Schema"],
        ar: ["Technical SEO Audit", "تحسين صفحات المشاريع", "تحسين المحتوى", "Keyword Research", "تحسين Internal Linking", "تحسين سرعة الموقع", "تحسين Schema"]
      },
      results: {
        en: [
          "Organic Impressions: 133K+",
          "Organic Clicks: 2.72K+",
          "Qualified Leads: 150+",
          "Improved organic search positions for compounds and real estate assets.",
          "Enhanced brand digital footprint and boosted inbound user inquiry channels."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +133K",
          "النقرات العضوية (Clicks): +2.72K",
          "العملاء والطلبات (Qualified Leads): +150",
          "تحسين ظهور المشاريع العقارية والوحدات الاستثمارية أمام المشترين بالمملكة.",
          "زيادة حجم الزيارات العضوية وتعزيز ترتيب الكلمات العقارية لتقليل كلفة الإعلان."
        ]
      },
      description: {
        en: "A real estate project aiming to boost organic search presence for compounds and properties, targeting investors and residential buyers inside Saudi Arabia.",
        ar: "مشروع عقاري يهدف إلى تحسين ظهور الوحدات السكنية والمشروعات العقارية في نتائج البحث، واستهداف العملاء الباحثين عن شراء أو استثمار العقارات داخل المملكة."
      },
      chartData: [12, 25, 40, 58, 80, 133]
    },
    bahroud: {
      name: { en: "Bahr Al Oud", ar: "بحر العود" },
      industry: { en: "Luxury Oud & Oriental Fragrances", ar: "العطور الفاخرة" },
      services: { 
        en: ["Technical SEO Audit", "Product Pages Optimization", "Category Pages Optimization", "Internal Linking Optimization", "Page Speed Optimization", "Structured Data Schema", "Content Optimization"],
        ar: ["Technical SEO Audit", "تحسين صفحات المنتجات", "تحسين صفحات التصنيفات", "تحسين Internal Linking", "تحسين سرعة الموقع", "تحسين Schema", "تحسين المحتوى"]
      },
      results: {
        en: [
          "Organic Impressions: 68K+",
          "Organic Clicks: 4.27K+",
          "Qualified Leads: 216+",
          "Enhanced overall product search visibility across GCC online queries.",
          "Drove a growth in search conversion rates and organic revenue.",
          "Lifting search CTR and expanding targeted transactional keyword catalog."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +68K",
          "النقرات العضوية (Clicks): +4.27K",
          "العملاء والمبيعات (Qualified Leads): +216",
          "تحسين ظهور منتجات العود الفاخرة بالنتائج الأولى وزيادة المبيعات العضوية.",
          "رفع معدل النقر CTR ونمو مستمر في الكلمات المفتاحية المتعلقة بنوايا الشراء."
        ]
      },
      description: {
        en: "Bahr Al Oud is an online store specializing in oriental perfumes and luxury agarwood. We optimized search keywords, user flow categories, and structured microdata schema to maximize conversions.",
        ar: "بحر العود هو متجر إلكتروني متخصص في بيع العطور الشرقية والعود الفاخر. ركز المشروع على تحسين ظهور المنتجات في نتائج البحث واستهداف الكلمات التجارية ذات نية الشراء المرتفعة، مع تحسين تجربة المستخدم وزيادة التحويلات."
      },
      chartData: [10, 25, 40, 52, 60, 68]
    },
    almanar: {
      name: { en: "Al Manar Satellites", ar: "المنار ساتلايت" },
      industry: { en: "Satellite Systems & Technical Solutions", ar: "أنظمة الستالايت والتقنيات" },
      services: { 
        en: ["Technical SEO", "Service Pages Optimization", "Keyword Research", "Internal Linking Setup", "Page Speed Optimization", "Structured Schema Setup"],
        ar: ["Technical SEO", "تحسين صفحات الخدمات", "Keyword Research", "تحسين Internal Linking", "تحسين سرعة الموقع", "تحسين Schema"]
      },
      results: {
        en: [
          "Organic Impressions: 45K+",
          "Organic Clicks: 1.02K+",
          "Qualified Leads: 120+",
          "Ranked service pages on page 1 for installation and repair search queries.",
          "Increased phone call consultations and local map pack inquiries.",
          "Continuous organic growth in localized technical service visibility."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +45K",
          "النقرات العضوية (Clicks): +1.02K",
          "العملاء والاتصالات (Qualified Leads): +120",
          "تحسين تصنيف الخدمات بالنتائج الأولى وزيادة طلبات الفنيين والمقاولات.",
          "نمو مستمر في الظهور المحلي بالخرائط وجذب زيارات مؤهلة للخدمات الفنية."
        ]
      },
      description: {
        en: "A specialized satellite system repair provider. We targeted service phrases and local directories optimization to secure phone calls and repair request conversions.",
        ar: "شركة متخصصة في أنظمة الستالايت والحلول التقنية، وكان الهدف هو زيادة الظهور العضوي واستهداف العملاء الباحثين عن خدمات التركيب والصيانة داخل المملكة."
      },
      chartData: [8, 18, 28, 35, 40, 45]
    },
    gharbia: {
      name: { en: "Gharbia Clinic", ar: "غربية كلينك" },
      industry: { en: "Healthcare (Orthopedics & Joint Care)", ar: "الرعاية الصحية – عظام ومفاصل" },
      services: { 
        en: ["Technical SEO Audit", "Site Architecture", "Service Pages Optimization", "Keyword Research & Content Optimization", "Internal Linking Optimization", "Page Speed & Core Web Vitals", "Structured Data (Medical Schema)", "Performance Monitoring"],
        ar: ["Technical SEO Audit", "تحسين هيكل الموقع (Site Architecture)", "تحسين صفحات الخدمات الطبية", "Keyword Research & Content Optimization", "تحسين Internal Linking", "تحسين سرعة الموقع وCore Web Vitals", "تحسين Structured Data (Medical Schema)", "متابعة الأداء وتحليل البيانات"]
      },
      results: {
        en: [
          "Organic Impressions: 2.61M+",
          "Organic Clicks: 52.5K+",
          "Average Search CTR: 2%",
          "Average Search Position: 8.5",
          "Delivered over 2.61 million organic search impressions across Google KSA & Egypt.",
          "Ranked medical services on page 1, establishing strong digital footprint for clinics."
        ],
        ar: [
          "عدد انطباعات البحث (Impressions): +2.61M",
          "النقرات العضوية (Clicks): +52.5K",
          "متوسط معدل النقر (Average CTR): 2%",
          "متوسط الترتيب في البحث (Average Position): 8.5",
          "جذب أكثر من 52 ألف زيارة عضوية مؤهلة من محركات البحث مباشرة للخدمات العلاجية.",
          "وصول كبرى الخدمات الطبية للصفحة الأولى وتعزيز بنية السيو لدعم النمو المستمر."
        ]
      },
      description: {
        en: "Gharbia Clinic is a medical center specialized in orthopedics and joint care. The goal was to enhance organic search presence, build clinical credibility in compliance with Google medical content rules, and attract patient leads.",
        ar: "غربية كلينك هو مركز طبي متخصص في علاج العظام والمفاصل. كان الهدف من المشروع هو تعزيز الظهور العضوي للموقع، وزيادة وصول المرضى إلى الخدمات الطبية عبر محركات البحث، مع تحسين الأداء التقني وتجربة المستخدم وبناء محتوى طبي متوافق مع معايير Google."
      },
      chartData: [30, 80, 150, 240, 320, 525]
    }
  };

  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalContent = document.getElementById('modal-content');
  const caseStudyBtns = document.querySelectorAll('.case-study-btn');

  const openProjectModal = (projectId) => {
    const project = projectsData[projectId];
    if (!project) return;

    // Detect current page language
    const currentLang = document.body.classList.contains('lang-ar') ? 'ar' : 'en';

    // Retrieve translated metadata
    const projName = project.name[currentLang];
    const projIndustry = project.industry[currentLang];
    const projDesc = project.description[currentLang];
    const projServices = project.services[currentLang];
    const projResults = project.results[currentLang];

    // Build services HTML tags
    const servicesHTML = projServices.map(s => `<span class="project-service-tag">${s}</span>`).join('');
    
    // Build results HTML list items
    const resultsHTML = projResults.map(r => `
      <li class="modal-result-item">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>${r}</span>
      </li>
    `).join('');

    // Render chart bars
    const maxVal = Math.max(...project.chartData);
    const chartBarsHTML = project.chartData.map((val, index) => {
      const heightPct = (val / maxVal) * 100;
      const monthLabel = currentLang === 'ar' ? `ش${index + 1}` : `M${index + 1}`;
      return `
        <div class="modal-chart-bar-wrap">
          <div class="modal-chart-bar" style="height: 0%" data-height="${heightPct}%"></div>
          <span class="modal-chart-month">${monthLabel}</span>
        </div>
      `;
    }).join('');

    // Injected templates
    const labels = {
      scope: currentLang === 'ar' ? "مجال التركيز" : "Focus Scope",
      scopeVal: currentLang === 'ar' ? "تحسين محركات البحث النمو" : "Organic Growth SEO",
      services: currentLang === 'ar' ? "الخدمات المنفذة" : "Deployed Services",
      summary: currentLang === 'ar' ? "ملخص المشروع" : "Project Summary",
      achievements: currentLang === 'ar' ? "أبرز النتائج المحققة" : "Key Achievements",
      chartLabel: currentLang === 'ar' ? "نمو الزيارات العضوية خلال 6 أشهر" : "6-Month Organic Traffic Growth Metrics"
    };

    modalContent.innerHTML = `
      <div class="modal-header">
        <span class="modal-industry">${projIndustry}</span>
        <h3 class="modal-title">${projName}</h3>
      </div>
      <div class="modal-body">
        <div class="modal-grid">
          <div class="modal-meta-box">
            <div class="form-label" style="margin-bottom: 0.25rem;">${labels.scope}</div>
            <div class="modal-meta-val">${labels.scopeVal}</div>
          </div>
          <div class="modal-meta-box">
            <div class="form-label" style="margin-bottom: 0.25rem;">${labels.services}</div>
            <div class="modal-meta-tags">
              ${servicesHTML}
            </div>
          </div>
        </div>
        
        <div>
          <h4 class="modal-section-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            ${labels.summary}
          </h4>
          <p style="color: var(--text-muted); font-size: 0.95rem;">${projDesc}</p>
        </div>

        <div>
          <h4 class="modal-section-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            ${labels.achievements}
          </h4>
          <ul class="modal-results-list">
            ${resultsHTML}
          </ul>
        </div>

        <div class="modal-chart-container">
          <span class="modal-chart-label">${labels.chartLabel}</span>
          <div class="modal-chart-bars">
            ${chartBarsHTML}
          </div>
        </div>
      </div>
    `;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Animate Modal Chart Bars
    setTimeout(() => {
      const bars = modalContent.querySelectorAll('.modal-chart-bar');
      bars.forEach(bar => {
        bar.style.height = bar.getAttribute('data-height');
      });
    }, 100);
  };

  const closeProjectModal = () => {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  caseStudyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('[data-project]');
      if (card) {
        const projectId = card.getAttribute('data-project');
        openProjectModal(projectId);
      }
    });
  });

  modalCloseBtn.addEventListener('click', closeProjectModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // ==========================================================================
  // 9. CONTACT FORM VALIDATION & SIMULATION
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    formStatus.style.display = 'none';

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    const currentLang = document.body.classList.contains('lang-ar') ? 'ar' : 'en';

    const trans = {
      fillFields: currentLang === 'ar' ? "يرجى ملء جميع الحقول أولاً." : "Please fill in all fields before sending.",
      validEmail: currentLang === 'ar' ? "يرجى كتابة بريد إلكتروني صحيح." : "Please enter a valid email address.",
      sending: currentLang === 'ar' ? "جاري الإرسال الآن..." : "Sending Message...",
      success: currentLang === 'ar' ? "شكرًا لك، تم استلام رسالتك وسيتواصل معك معتصم في أقرب وقت!" : "Thank you, Moatasem has received your message and will get back to you shortly!"
    };

    if (!name || !email || !subject || !message) {
      showFormStatus(trans.fillFields, 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFormStatus(trans.validEmail, 'error');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      ${trans.sending}
      <svg class="spinner" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10"></circle><path d="M12 2v4"></path></svg>
    `;

    if (!document.getElementById('spin-keyframes')) {
      const style = document.createElement('style');
      style.id = 'spin-keyframes';
      style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
      document.head.appendChild(style);
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: "fcc0bb08-7684-46e2-895e-dd2606056515", // Paste your Web3Forms Access Key here
        name: name,
        email: email,
        subject: subject,
        message: message
      })
    })
    .then(async (response) => {
      let json = await response.json();
      if (response.status === 200) {
        showFormStatus(trans.success, 'success');
        contactForm.reset();
      } else {
        console.error(json);
        showFormStatus(currentLang === 'ar' ? "عذرًا، حدث خطأ أثناء إرسال الرسالة." : "Sorry, something went wrong while sending the message.", 'error');
      }
    })
    .catch((error) => {
      console.error(error);
      showFormStatus(currentLang === 'ar' ? "عذرًا، حدث خطأ في الشبكة." : "Network error, please try again.", 'error');
    })
    .then(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    });
  });

  const showFormStatus = (msg, type) => {
    formStatus.textContent = msg;
    formStatus.classList.add(type);
    formStatus.style.display = 'block';
  };

  // ==========================================================================
  // 10. PROJECTS FILTER TABS LOGIC
  // ==========================================================================
  const tabButtons = document.querySelectorAll('.project-tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active class
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCat === filterValue) {
          card.classList.remove('filtered-out');
          card.classList.add('filtered-in');
        } else {
          card.classList.remove('filtered-in');
          card.classList.add('filtered-out');
        }
      });
    });
  });

});
