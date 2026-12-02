const DEFAULT_PROPERTIES = [
  {
    id: "SK-101",
    title: "شقة بانوراما بحديقة في العاشر من رمضان",
    city: "العاشر من رمضان — الحي 14",
    type: "شقة",
    area: 155,
    rooms: 3,
    price: 4200000,
    delivery: "استلام فوري",
    directOwner: true,
    maintenance: "شاملة",
    meters: "شاملة",
    garage: "شاملة",
    pin: { top: "34%", left: "66%" },
    createdAt: 1731000001,
    roomsTour: [
      { name: "الريسبشن الرئيسي", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80", note: "ريسبشن واسع بإطلالة على اللاندسكيب والإضاءة الطبيعية." },
      { name: "غرفة المعيشة", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80", note: "مساحة عائلية مريحة متصلة بالبلكونة." },
      { name: "غرفة النوم الرئيسية", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80", note: "غرفة ماستر هادئة بتشطيب عصري." }
    ]
  },
  {
    id: "SK-102",
    title: "فيلا مستقلة مودرن في الشيخ زايد",
    city: "الشيخ زايد — طريق البستان",
    type: "فيلا",
    area: 340,
    rooms: 5,
    price: 18500000,
    delivery: "استلام فوري",
    directOwner: false,
    maintenance: "غير شاملة",
    meters: "شاملة",
    garage: "شاملة",
    pin: { top: "48%", left: "32%" },
    createdAt: 1731000002,
    roomsTour: [
      { name: "الواجهة والحديقة", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80", note: "حديقة خاصة وممر سيارات مظلل." },
      { name: "صالة الاستقبال", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80", note: "أسقف مرتفعة وتشطيب فاخر." },
      { name: "غرفة النوم الرئيسية", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80", note: "جناح نوم متكامل مع دريسنج." }
    ]
  },
  {
    id: "SK-103",
    title: "بنتهاوس بتراس مفتوح في القاهرة الجديدة",
    city: "القاهرة الجديدة — التجمع الخامس",
    type: "بنتهاوس",
    area: 210,
    rooms: 3,
    price: 9800000,
    delivery: "تحت الإنشاء",
    directOwner: true,
    maintenance: "غير محدد",
    meters: "غير محدد",
    garage: "شاملة",
    pin: { top: "62%", left: "58%" },
    createdAt: 1731000003,
    roomsTour: [
      { name: "التراس والروف", img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80", note: "جلسة خارجية مفتوحة بإطلالة بانورامية." },
      { name: "الريسبشن", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80", note: "توزيع عملي للضوء والتهوية." }
    ]
  },
  {
    id: "SK-104",
    title: "مقر إداري وتجاري متكامل في العاصمة الإدارية",
    city: "العاصمة الإدارية — محور بن زايد",
    type: "تجاري / إداري",
    area: 120,
    rooms: 4,
    price: 7400000,
    delivery: "استلام فوري",
    directOwner: false,
    maintenance: "شاملة",
    meters: "شاملة",
    garage: "غير شاملة",
    pin: { top: "26%", left: "44%" },
    createdAt: 1731000004,
    roomsTour: [
      { name: "منطقة العمل الرئيسية", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80", note: "مساحة مرنة للشركات والمكاتب." },
      { name: "غرفة الاجتماعات", img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80", note: "عزل صوتي وإضاءة مناسبة للاجتماعات." }
    ]
  },
  {
    id: "SK-105",
    title: "فيلا سكينة الذكية بتصميم متحرك",
    city: "القاهرة الجديدة — كمبوند سكينة",
    type: "فيلا",
    area: 420,
    rooms: 6,
    price: 24500000,
    delivery: "تحت الإنشاء",
    directOwner: false,
    maintenance: "شاملة",
    meters: "شاملة",
    garage: "شاملة",
    pin: { top: "40%", left: "52%" },
    createdAt: 1731000005,
    roomsTour: [
      { name: "الواجهة الرئيسية", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80", note: "واجهة مودرن بمواد عصرية وحديقة خاصة." },
      { name: "الصالة المزدوجة", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80", note: "مساحة استقبال فاخرة بإطلالة على الحديقة." },
      { name: "جناح النوم", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80", note: "جناح رئيسي واسع بتشطيبات راقية." }
    ]
  }
];

const SECTION_LABELS = {
  home: "الرئيسية",
  properties: "العقارات والغرف",
  favorites: "المفضلة",
  map: "الخريطة التفاعلية",
  calculators: "الحاسبات",
  guide: "دليل الموقع",
  database: "الداتا بيز المعزولة"
};

const CURRENCY_RATES = {
  EGP: { symbol: "ج.م", rate: 1 },
  USD: { symbol: "$", rate: 0.02 },
  SAR: { symbol: "ر.س", rate: 0.075 }
};

const AREA_UNITS = {
  m2: { label: "م²", factor: 1 },
  sqft: { label: "قدم²", factor: 10.7639 },
  feddan: { label: "فدان", factor: 1 / 4200 },
  qirat: { label: "قيراط", factor: 1 / 175 }
};

const UI_TRANSLATIONS = {
  "بوابتك لعقار أقرب لخيالك": "Your gateway to the property you imagine",
  "الرئيسية": "Home",
  "العقارات والغرف": "Properties",
  "الخريطة التفاعلية": "Interactive Map",
  "الحاسبات": "Calculators",
  "دليل الموقع": "Website Guide",
  "الداتا بيز المعزولة": "Property Database",
  "أهلاً بيك في عالم سكينة": "Welcome to Sakina",
  "هنا بيتحول البحث عن عقارك إلى تجربة ذكية؛ تدور، تقارن، تحجز، وتسمع كل التفاصيل زي ما تحب.": "Finding your property is now a smarter experience. Search, compare, book, and hear every detail.",
  "ابدأ الرحلة ✨": "Start the Journey ✨",
  "حلول عقارية ذكية ومتكاملة": "Smart and Integrated Real Estate Solutions",
  "المقارنة": "Compare",
  "قائمة سكينة الشاملة": "Sakina Main Menu",
  "جميع الأقسام والأدوات والمستطيلات في مكان واحد": "All sections and tools in one place",
  "الأقسام الرئيسية": "Main Sections",
  "مستطيلات الوصول السريع": "Quick Access",
  "القسم النشط حالياً:": "Active section:",
  "وضع العزل نشط: بيانات الأيقونة المفتوحة فقط هي المفعّلة": "Isolation mode: only the content of the open section is active",
  "تجربة عقارية تفاعلية باللغة العربية": "An interactive, intelligent real estate experience",
  "اكتشف مسكنك المثالي في سكينة بجولات داخلية وحسابات دقيقة": "Discover your ideal home with room tours and accurate calculators",
  "احسب قدرتك الشرائية": "Calculate Your Budget",
  "استعراض العقارات والغرف": "Browse Properties",
  "فتح الخريطة المتجاوبة": "Open Interactive Map",
  "استمع إلى شرح الموقع": "Listen to the Website Guide",
  "حجز معاينة مجانية": "Book a Free Viewing",
  "لمحة عن العقارات المعروضة": "Featured Properties",
  "عرض كل الوحدات ←": "View All Properties →",
  "‹ السابق": "‹ Previous",
  "التالي ›": "Next ›",
  "مواعيد المعاينات والاستشارات المحجوزة": "Booked Viewings and Consultations",
  "يتم تحديث السجل تلقائياً عند حجز أي معاينة أو استشارة": "The schedule updates automatically after every booking",
  "+ حجز موعد جديد": "+ Book a New Appointment",
  "العقارات والشقق والغرف": "Properties and Rooms",
  "اختر أي وحدة لمشاهدة صور غرفها وتشغيل الجولة الداخلية المتحركة": "Choose a property to view room photos and start the virtual tour",
  "الكل": "All",
  "المفضلة": "Favorites",
  "إخفاء العقارات التي شاهدتها": "Hide Viewed Properties",
  "ابحث بالاسم أو المنطقة...": "Search by name or area...",
  "كل أنواع الوحدات": "All Property Types",
  "شقة": "Apartment",
  "فيلا": "Villa",
  "بنتهاوس": "Penthouse",
  "تاون هاوس": "Townhouse",
  "دوبلكس": "Duplex",
  "تجاري / إداري": "Commercial / Office",
  "كل حالات التسليم": "All Delivery States",
  "استلام فوري": "Ready to Move",
  "تحت الإنشاء": "Under Construction",
  "متر مربع": "Square Meter",
  "قدم مربع": "Square Foot",
  "فدان": "Feddan",
  "قيراط": "Kirat",
  "الحد الأقصى للسعر:": "Maximum Price:",
  "حفظ البحث والتنبيه": "Save Search and Alerts",
  "الترتيب الافتراضي": "Default Order",
  "الأقل سعراً": "Lowest Price",
  "الأحدث إضافة": "Recently Added",
  "الأكبر مساحة": "Largest Area",
  "العقارات المفضلة": "Favorite Properties",
  "كل العقارات التي حفظتها للرجوع إليها ومقارنتها لاحقاً.": "All properties saved for later review and comparison.",
  "استعراض العقارات": "Browse Properties",
  "الخريطة التفاعلية المتجاوبة مع جميع الشاشات": "Responsive Interactive Property Map",
  "كل المواقع": "All Locations",
  "شقق": "Apartments",
  "فيلات": "Villas",
  "بنتهاوس": "Penthouses",
  "تاون هاوس": "Townhouses",
  "دوبلكس": "Duplexes",
  "تجاري / إداري": "Commercial / Office",
  "إظهار كل المواقع": "Show All Locations",
  "ملء الشاشة": "Full Screen",
  "اضغط على أي دبوس داخل الخريطة لعرض تفاصيل الوحدة وفتح غرفها أو حجز معاينة.": "Select a map pin to view property details, rooms, or book a viewing.",
  "حاسبة الأقساط": "Installment Calculator",
  "العائد الاستثماري والإيجار": "Investment and Rental Return",
  "التشطيب والفرش": "Finishing and Furnishing",
  "إيجار أم تمليك؟": "Rent or Buy?",
  "ملخص خطة السداد": "Payment Plan Summary",
  "نسخ الملخص": "Copy Summary",
  "إرسال عبر واتساب": "Send via WhatsApp",
  "القسط": "Installment",
  "المتبقي التقديري": "Estimated Remaining",
  "تحليل العائد الاستثماري (ROI)": "Investment Return Analysis (ROI)",
  "تقدير تكلفة التشطيب والفرش": "Finishing and Furnishing Cost Estimate",
  "مقارنة تقديرية للتكلفة": "Estimated Cost Comparison",
  "دليل استخدام سكينة": "Sakina Website Guide",
  "إدارة قاعدة البيانات المعزولة (SakinaDB)": "Sakina Property Database",
  "تصدير JSON": "Export JSON",
  "استيراد JSON": "Import JSON",
  "استعادة الافتراضي": "Restore Default",
  "تفاصيل العقار": "Property Details",
  "مقارنة الوحدات المختارة": "Compare Selected Properties",
  "حجز معاينة أو استشارة": "Book a Viewing or Consultation",
  "العقار": "Property",
  "الاسم": "Name",
  "رقم الهاتف": "Phone Number",
  "نوع الموعد": "Appointment Type",
  "التاريخ والوقت": "Date and Time",
  "وقت وطريقة التواصل": "Contact Time and Method",
  "تأكيد الحجز": "Confirm Booking",
  "طريقة التقدير": "Calculation Method",
  "إجمالي الميزانية": "Total Budget",
  "القسط الشهري المناسب": "Suitable Monthly Installment",
  "الميزانية المتاحة (ج.م)": "Available Budget (EGP)",
  "اعرض العقارات المناسبة": "Show Suitable Properties",
  "التفاصيل والجولة": "Details and Tour",
  "غرف": "rooms",
  "غرفة": "room",
  "السابق": "Previous",
  "التالي": "Next",
  "اختيار وحدة جاهزة (اختياري)": "Select a ready property (optional)",
  "إجمالي سعر العقار (ج.م)": "Total Property Price (EGP)",
  "نسبة المقدم (%)": "Down Payment (%)",
  "مدة التقسيط (بالسنوات)": "Installment Period (years)",
  "دورية السداد": "Payment Frequency",
  "شهري": "Monthly",
  "ربع سنوي (كل 3 أشهر)": "Quarterly (every 3 months)",
  "سنوي": "Annual",
  "نسبة الفائدة / الزيادة السنوية (%)": "Interest / Annual Increase (%)",
  "سعر الشراء / الاستثمار (ج.م)": "Purchase / Investment Price (EGP)",
  "الإيجار الشهري المتوقع (ج.م)": "Expected Monthly Rent (EGP)",
  "نسبة المصاريف السنوية والصيانة والإشغال (%)": "Annual Expenses, Maintenance and Occupancy (%)",
  "مساحة الوحدة (م²)": "Unit Area (m²)",
  "مستوى التشطيب والفرش": "Finishing and Furnishing Level",
  "الإيجار الشهري الحالي (ج.م)": "Current Monthly Rent (EGP)",
  "مقدم التمليك (ج.م)": "Ownership Down Payment (EGP)",
  "القسط الشهري (ج.م)": "Monthly Installment (EGP)",
  "فترة المقارنة (سنوات)": "Comparison Period (years)",
  "الرئيسية والتنقل": "Home and Navigation",
  "البحث والفرز": "Search and Filters",
  "تفاصيل الوحدة والجولة": "Property Details and Tours",
  "المفضلة والمقارنة": "Favorites and Comparison",
  "حفظ البحث والتنبيهات": "Saved Searches and Alerts",
  "الخريطة التفاعلية": "Interactive Map",
  "الحاسبات والتخطيط المالي": "Calculators and Financial Planning",
  "المواعيد والتواصل": "Appointments and Communication",
  "قاعدة البيانات والإعدادات": "Database and Settings",
  "تعرف على الأقسام والأدوات، أو استمع إلى شرح صوتي باللغة المختارة.": "Explore the sections and tools, or listen to an audio guide in your selected language.",
  "تُحمّل بيانات هذا القسم فقط عند فتح أيقونته، وتحفظ التعديلات محلياً في المتصفح مع إمكانية التصدير والاستيراد.": "This section loads only when opened, and changes are saved locally in your browser with import and export support.",
  "اسم الوحدة / الإعلان": "Property Name / Listing",
  "المنطقة / المدينة": "Area / City",
  "المساحة (م²)": "Area (m²)",
  "عدد الغرف": "Number of Rooms",
  "السعر (ج.م)": "Price (EGP)",
  "المعرّف": "ID",
  "الوحدة": "Property",
  "الموقع": "Location",
  "النوع": "Type",
  "المساحة / الغرف": "Area / Rooms",
  "السعر": "Price",
  "التحكم": "Actions",
  "+ إضافة للقاعدة": "+ Add to Database",
  "معاينة ميدانية": "On-Site Viewing",
  "استشارة هاتفية": "Phone Consultation",
  "صباحاً": "Morning",
  "مساءً": "Evening",
  "واتساب فقط": "WhatsApp Only",
  "اكتب اسمك الكامل": "Enter your full name",
  "البريد الإلكتروني أو اسم المستخدم": "Email or username",
  "البريد الإلكتروني (اختياري)": "Email (optional)",
  "اسم المستخدم (اختياري)": "Username (optional)",
  "اسم المستخدم": "Username",
  "أدخل البريد الإلكتروني أو اسم المستخدم للمتابعة.": "Enter an email or username to continue.",
  "البريد الإلكتروني أو اسم المستخدم مستخدم بالفعل.": "That email or username is already in use.",
  "البريد الإلكتروني أو اسم المستخدم أو كلمة المرور غير صحيحة.": "The email, username, or password is incorrect."
};

class SakinaApp {
  constructor() {
    this.properties = this.loadProperties();
    this.favorites = JSON.parse(localStorage.getItem("sakina_favs") || "[]");
    this.compareList = JSON.parse(localStorage.getItem("sakina_compare") || "[]");
    this.seenIds = JSON.parse(localStorage.getItem("sakina_seen") || "[]");
    this.bookings = JSON.parse(localStorage.getItem("sakina_bookings") || "[]");
    this.currentUser = this.loadSession();
    this.hideSeen = false;
    this.filterMode = "all";
    this.activeSection = "home";
    this.homeFeaturedIndex = 0;
    this.homeFeaturedTransitioning = false;
    this.realMap = null;
    this.mapMarkerLayer = null;
    this.selectedLocationMarker = null;
    this.mapResizeObserver = null;
    this.mapRefreshTimer = null;
    this.mapFilterType = "all";
    this.leafletPromise = null;
    this.houseAnimationPromise = null;

    this.init();
  }

  loadProperties() {
    try {
      const saved = localStorage.getItem("sakina_db_v1");
      if (saved) {
        const savedProperties = JSON.parse(saved);
        const mergedDefaults = DEFAULT_PROPERTIES.filter(
          (defaultProperty) => !savedProperties.some((property) => property.id === defaultProperty.id)
        );
        return [...savedProperties, ...mergedDefaults];
      }
    } catch (_) {}
    localStorage.setItem("sakina_db_v1", JSON.stringify(DEFAULT_PROPERTIES));
    return [...DEFAULT_PROPERTIES];
  }

  saveProperties() {
    localStorage.setItem("sakina_db_v1", JSON.stringify(this.properties));
  }

  loadSession() {
    try {
      return JSON.parse(localStorage.getItem("sakina_session") ||
        sessionStorage.getItem("sakina_session") || "null");
    } catch (_) {
      return null;
    }
  }

  async hashPassword(password) {
    if (window.crypto?.subtle) {
      const bytes = new TextEncoder().encode(`sakina:${password}`);
      const digest = await window.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest)).map((byte) =>
        byte.toString(16).padStart(2, "0")
      ).join("");
    }
    return Array.from(password).reverse().join("");
  }

  getUsers() {
    try {
      return JSON.parse(localStorage.getItem("sakina_users") || "[]");
    } catch (_) {
      return [];
    }
  }

  saveSession(user, remember) {
    const session = { name: user.name, email: user.email || "", username: user.username || "" };
    if (remember) {
      localStorage.setItem("sakina_session", JSON.stringify(session));
      sessionStorage.removeItem("sakina_session");
    } else {
      sessionStorage.setItem("sakina_session", JSON.stringify(session));
      localStorage.removeItem("sakina_session");
    }
    this.currentUser = session;
  }

  clearSession() {
    localStorage.removeItem("sakina_session");
    sessionStorage.removeItem("sakina_session");
    this.currentUser = null;
  }

  updateAuthUi() {
    const authBtn = document.getElementById("authBtn");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const accountPanel = document.getElementById("accountPanel");
    const authTabs = document.querySelector(".auth-tabs");
    if (!authBtn) return;

    if (this.currentUser) {
      authBtn.textContent = this.currentUser.name;
      authBtn.title = this.currentUser.email;
      if (loginForm) loginForm.hidden = true;
      if (signupForm) signupForm.hidden = true;
      if (authTabs) authTabs.hidden = true;
      if (accountPanel) {
        accountPanel.hidden = false;
        document.getElementById("accountName").textContent = this.currentUser.name;
        document.getElementById("accountEmail").textContent =
          this.currentUser.email || this.currentUser.username;
        document.getElementById("accountAvatar").textContent =
          this.currentUser.name.trim().charAt(0).toUpper || "م";
      }
    } else {
      authBtn.textContent = document.documentElement.lang === "en"
        ? "Log in"
        : "تسجيل الدخول";
      if (accountPanel) accountPanel.hidden = true;
      if (loginForm) loginForm.hidden = false;
      if (signupForm) signupForm.hidden = true;
      if (authTabs) authTabs.hidden = false;
    }
  }

  requireAuthForDatabase() {
    if (this.currentUser) return true;
    this.openModal("authModal");
    const loginError = document.getElementById("loginError");
    if (loginError) {
      loginError.textContent = "سجل الدخول لإضافة أو تعديل أو حذف بيانات العقارات.";
    }
    return false;
  }

  bindAuth() {
    const authBtn = document.getElementById("authBtn");
    const modal = document.getElementById("authModal");
    if (!authBtn || !modal) return;

    this.updateAuthUi();
    authBtn.addEventListener("click", () => this.openModal("authModal"));
    if (!this.currentUser) {
      window.setTimeout(() => {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("auth-required");
      }, 250);
    }

    document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.authTab;
        document.querySelectorAll("[data-auth-tab]").forEach((item) =>
          item.classList.toggle("active", item === tab)
        );
        document.getElementById("loginForm").hidden = mode !== "login";
        document.getElementById("signupForm").hidden = mode !== "signup";
        document.getElementById("loginError").textContent = "";
        document.getElementById("signupError").textContent = "";
      });
    });

    document.getElementById("signupForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim().toLowerCase();
      const username = document.getElementById("signupUsername").value.trim().toLowerCase();
      const password = document.getElementById("signupPassword").value;
      const error = document.getElementById("signupError");
      const users = this.getUsers();
      if (!email && !username) {
        error.textContent = "أدخل البريد الإلكتروني أو اسم المستخدم للمتابعة.";
        return;
      }
      const identifiers = [email, username].filter(Boolean);
      if (users.some((user) =>
        identifiers.some((identifier) =>
          [user.email, user.username].some((existing) =>
            String(existing || "").trim().toLowerCase() === identifier
          )
        )
      )) {
        error.textContent = "البريد الإلكتروني أو اسم المستخدم مستخدم بالفعل.";
        return;
      }
      const passwordHash = await this.hashPassword(password);
      users.push({ name, email, username, passwordHash, createdAt: Date.now() });
      localStorage.setItem("sakina_users", JSON.stringify(users));
      this.saveSession({ name, email, username }, true);
      e.target.reset();
      this.updateAuthUi();
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("auth-required");
    });

    document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const identifier = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;
      const remember = document.getElementById("rememberLogin").checked;
      const error = document.getElementById("loginError");
      const passwordHash = await this.hashPassword(password);
      const user = this.getUsers().find((item) =>
        [item.email, item.username].some((value) =>
          String(value || "").trim().toLowerCase() === identifier
        ) && item.passwordHash === passwordHash
      );
      if (!user) {
        error.textContent = "البريد الإلكتروني أو اسم المستخدم أو كلمة المرور غير صحيحة.";
        return;
      }
      this.saveSession(user, remember);
      e.target.reset();
      this.updateAuthUi();
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("auth-required");
    });

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      this.clearSession();
      this.updateAuthUi();
      modal.classList.remove("open");
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("auth-required");
    });
  }

  formatPrice(egpAmount) {
    const code = document.getElementById("currencySelect")?.value || "EGP";
    const cfg = CURRENCY_RATES[code] || CURRENCY_RATES.EGP;
    const val = Math.round(egpAmount * cfg.rate);
    return `${val.toLocaleString("en-US")} ${cfg.symbol}`;
  }

  formatArea(m2) {
    const unitKey = document.getElementById("areaUnitSelect")?.value || "m2";
    const cfg = AREA_UNITS[unitKey] || AREA_UNITS.m2;
    const val = cfg.factor === 1 ? m2 : (m2 * cfg.factor).toFixed(2);
    if (document.documentElement.lang === "en") {
      const labels = { m2: "m²", sqft: "sq ft", feddan: "feddan", qirat: "kirat" };
      return `${val} ${labels[unitKey] || "m²"}`;
    }
    return `${val} ${cfg.label}`;
  }

  isEnglish() {
    return document.documentElement.lang === "en";
  }

  speakLocalized(arabicText, englishText) {
    window.SakinaRobot.speak(this.isEnglish() ? englishText : arabicText);
  }

  getPropertyTitle(item) {
    if (!this.isEnglish()) return item.title;
    const titles = {
      "شقة بانوراما بحديقة في العاشر من رمضان": "Panoramic Garden Apartment in 10th of Ramadan",
      "فيلا مستقلة مودرن في الشيخ زايد": "Modern Independent Villa in Sheikh Zayed",
      "بنتهاوس بتراس مفتوح في القاهرة الجديدة": "Penthouse with an Open Terrace in New Cairo",
      "مقر إداري وتجاري متكامل في العاصمة الإدارية": "Integrated Commercial and Administrative Office in the New Capital",
      "فيلا سكينة الذكية بتصميم متحرك": "Sakina Smart Villa with an Interactive Design"
    };
    return titles[item.title] || item.title;
  }

  getPropertyCity(item) {
    if (!this.isEnglish()) return item.city;
    const cities = {
      "العاشر من رمضان — الحي 14": "10th of Ramadan — District 14",
      "الشيخ زايد — طريق البستان": "Sheikh Zayed — Al-Bostan Road",
      "القاهرة الجديدة — التجمع الخامس": "New Cairo — Fifth Settlement",
      "العاصمة الإدارية — محور بن زايد": "New Capital — Bin Zayed Axis",
      "القاهرة الجديدة — كمبوند سكينة": "New Cairo — Sakina Compound"
    };
    return cities[item.city] || item.city;
  }

  getPropertyType(type) {
    if (!this.isEnglish()) return type;
    return {
      "شقة": "Apartment",
      "فيلا": "Villa",
      "بنتهاوس": "Penthouse",
      "تاون هاوس": "Townhouse",
      "دوبلكس": "Duplex",
      "تجاري / إداري": "Commercial / Office"
    }[type] || type;
  }

  getDelivery(delivery) {
    if (!this.isEnglish()) return delivery;
    return delivery === "استلام فوري" ? "Ready to Move" : delivery === "تحت الإنشاء" ? "Under Construction" : delivery;
  }

  getRoomName(name) {
    if (!this.isEnglish()) return name;
    const names = {
      "الريسبشن الرئيسي": "Main Reception",
      "غرفة المعيشة": "Living Room",
      "غرفة النوم الرئيسية": "Main Bedroom",
      "الواجهة والحديقة": "Facade and Garden",
      "صالة الاستقبال": "Reception Hall",
      "التراس والروف": "Terrace and Roof",
      "الريسبشن": "Reception",
      "منطقة العمل الرئيسية": "Main Office Area",
      "غرفة الاجتماعات": "Meeting Room",
      "الواجهة": "Facade"
    };
    return names[name] || name;
  }

  init() {
    const voiceConfig = window.SAKINA_VOICE_CONFIG || {};
    window.SakinaRobot.setHamidConfig(voiceConfig.apiKey, voiceConfig.voiceId);

    this.bindDrawer();
    this.bindNavigation();
    this.bindFeaturedHomeControls();
    this.bindAuth();
    this.bindWelcomeOverlay();
    this.bindTopbarControls();
    this.bindFilters();
    this.bindMap();
    this.bindCalculators();
    this.bindDatabase();
    this.bindModals();
    this.bindChat();

    this.renderSectionData("home");
    this.updateCompareBadge();
    this.updateViewportLabel();
    window.addEventListener("resize", () => this.updateViewportLabel());

    const savedLanguage = localStorage.getItem("sakina_language");
    if (savedLanguage === "en") {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      const langBtn = document.getElementById("langToggleBtn");
      if (langBtn) {
        langBtn.textContent = "AR";
        langBtn.title = "Switch to Arabic";
        langBtn.setAttribute("aria-label", "Switch to Arabic");
      }
      window.SakinaRobot.setLanguage("en");
      this.applyInterfaceLanguage("en");
    }

    window.setTimeout(() => {
      window.SakinaRobot.setLanguage(document.documentElement.lang === "en" ? "en" : "ar");
    }, 900);

    this.startFeaturedHomeAutoplay();
  }

  bindWelcomeOverlay() {
    const overlay = document.getElementById("welcomeOverlay");
    const enterBtn = document.getElementById("welcomeEnterBtn");
    if (!overlay || !enterBtn) return;

    const closeOverlay = () => {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
    };

    enterBtn.addEventListener("click", () => {
      closeOverlay();
      window.SakinaRobot.welcomeVoice();
    });

    window.setTimeout(() => {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      window.SakinaRobot.welcomeVoice();
      window.setTimeout(closeOverlay, 5200);
    }, 320);
  }

  bindDrawer() {
    const drawer = document.getElementById("sideDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const openBtn = document.getElementById("menuToggleBtn");
    const closeBtn = document.getElementById("closeDrawerBtn");

    const toggle = (open) => {
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      openBtn?.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      if (open) {
        window.SakinaRobot.announceStage(
          this.activeSection,
          `فتحت قايمة الأقسام! إحنا دلوقتي في قسم ${SECTION_LABELS[this.activeSection]}، واختار أي قسم أو مرحلة علشان نروح لها وأشرحهالك.`
        );
      }
    };

    openBtn?.addEventListener("click", () => {
      if (!this.currentUser) {
        this.openModal("authModal");
        return;
      }
      toggle(true);
    });
    closeBtn?.addEventListener("click", () => toggle(false));
    backdrop?.addEventListener("click", () => toggle(false));
  }

  loadLeaflet() {
    if (this.leafletPromise) return this.leafletPromise;

    let stylesheet;
    let script;
    const stylesheetPromise = new Promise((resolve, reject) => {
      stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      stylesheet.crossOrigin = "anonymous";
      stylesheet.onload = resolve;
      stylesheet.onerror = () => reject(new Error("Leaflet stylesheet failed to load."));
      document.head.appendChild(stylesheet);
    });

    const scriptPromise = window.L
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
        script = document.createElement("script");
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.crossOrigin = "anonymous";
        script.onload = () => {
          if (window.L) resolve();
          else reject(new Error("Leaflet loaded without exposing its API."));
        };
        script.onerror = () => reject(new Error("Leaflet script failed to load."));
        document.head.appendChild(script);
      });

    this.leafletPromise = Promise.all([stylesheetPromise, scriptPromise])
      .then(() => window.L)
      .catch((error) => {
        this.leafletPromise = null;
        stylesheet.remove();
        script?.remove();
        throw error;
      });
    return this.leafletPromise;
  }

  bindNavigation() {
    document.querySelectorAll("[data-section]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const sec = el.getAttribute("data-section");
        const calcTab = el.getAttribute("data-calc-tab");
        this.switchSection(sec);
        if (calcTab) this.switchCalcTab(calcTab);
        document.getElementById("sideDrawer")?.classList.remove("open");
        document.getElementById("drawerBackdrop")?.classList.remove("open");
      });
    });
  }

  switchSection(sectionKey) {
    if (!this.currentUser) {
      this.openModal("authModal");
      return;
    }
    if (!SECTION_LABELS[sectionKey]) return;
    this.activeSection = sectionKey;

    document.querySelectorAll(".page-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `section-${sectionKey}`);
    });

    document.querySelectorAll(".drawer-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === sectionKey);
    });

    const labelEl = document.getElementById("activeSectionLabel");
    if (labelEl) {
      const englishLabels = {
        home: "Home", properties: "Properties", favorites: "Favorites",
        map: "Interactive Map", calculators: "Calculators",
        guide: "Website Guide", database: "Property Database"
      };
      labelEl.textContent = document.documentElement.lang === "en"
        ? englishLabels[sectionKey]
        : SECTION_LABELS[sectionKey];
    }

    this.renderSectionData(sectionKey);
    window.SakinaRobot.announceStage(sectionKey);
  }

  renderSectionData(sectionKey) {
    if (sectionKey === "home") {
      this.renderFeaturedHome();
      this.renderBookings();
    } else if (sectionKey === "properties") {
      this.renderPropertiesGrid();
    } else if (sectionKey === "favorites") {
      this.renderFavoritesGrid();
    } else if (sectionKey === "map") {
      this.mapFilterType = "all";
      document.querySelectorAll(".map-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.getAttribute("data-map-type") === "all");
      });
      this.loadLeaflet()
        .then(() => {
          if (this.activeSection === "map") {
            this.renderMapPins(this.mapFilterType);
          }
        })
        .catch((error) => {
          console.error("Could not load the map:", error);
          const canvas = document.getElementById("interactiveMapCanvas");
          if (canvas) {
            canvas.innerHTML = `<div class="map-load-error"><p>${this.isEnglish() ? "Map library could not be loaded. Check your internet connection and try again." : "تعذر تحميل مكتبة الخريطة. تحقق من اتصال الإنترنت وحاول مجدداً."}</p></div>`;
          }
        });
      this.updateViewportLabel();
    } else if (sectionKey === "calculators") {
      this.populateCalcUnitSelect();
      this.runInstallmentCalc();
      this.runRoiCalc();
      this.runFinishingCalc();
      this.runRentVsBuyCalc();
    } else if (sectionKey === "database") {
      this.renderDbTable();
    }
  }

  applyInterfaceLanguage(language) {
    const arabic = language !== "en";
    const text = arabic ? {
      "activeSectionLabel": SECTION_LABELS[this.activeSection],
      "searchInput": "ابحث بالاسم أو المنطقة...",
      "langToggleBtn": "AR"
    } : {
      "activeSectionLabel": ({
        home: "Home",
        properties: "Properties",
        favorites: "Favorites",
        map: "Interactive Map",
        calculators: "Calculators",
        guide: "Website Guide",
        database: "Property Database"
      })[this.activeSection],
      "searchInput": "Search by name or area...",
      "langToggleBtn": "EN"
    };

    Object.entries(text).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === "INPUT") el.placeholder = value;
      else el.textContent = value;
    });

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = arabic ? "AR" : "EN";
      langBtn.title = arabic ? "Switch to English" : "Switch to Arabic";
      langBtn.setAttribute("aria-label", langBtn.title);
    }

    const sectionLabels = arabic ? SECTION_LABELS : {
      home: "Home",
      properties: "Properties",
      favorites: "Favorites",
      map: "Interactive Map",
      calculators: "Calculators",
      guide: "Website Guide",
      database: "Property Database"
    };
    document.querySelectorAll(".drawer-link[data-section]").forEach((link) => {
      const key = link.getAttribute("data-section");
      const icons = {
        home: "🏠", properties: "🏢", favorites: "❤️", map: "🗺️",
        calculators: "🧮", guide: "📖", database: "🗄️"
      };
      link.textContent = `${icons[key] || ""} ${sectionLabels[key] || key}`;
    });

    const hero = document.querySelector(".hero-box");
    if (hero) {
      const tag = hero.querySelector(".hero-tag");
      const heading = hero.querySelector("h1");
      const paragraph = hero.querySelector("p");
      if (arabic) {
        tag.textContent = "تجربة عقارية تفاعلية باللغة العربية";
        heading.textContent = "اكتشف مسكنك المثالي في سكينة بجولات داخلية وحسابات دقيقة";
        paragraph.textContent = "تصفح وحدات حقيقية بمواقع متعددة، تنقل بين الغرف في جولة داخلية، واحسب الأقساط والعائد الاستثماري وتكلفة التشطيب، وتواصل عبر واتساب.";
      } else {
        tag.textContent = "A smart, interactive real estate experience";
        heading.textContent = "Discover your ideal home with immersive room tours and accurate calculators";
        paragraph.textContent = "Browse real properties, explore rooms through guided tours, calculate installments and investment returns, and contact us through WhatsApp.";
      }
    }

    document.querySelectorAll(".robot-bubble-head strong").forEach((el) => {
      el.textContent = arabic ? "مساعد سكينة الصوتي" : "Sakina Voice Assistant";
    });

    this.translateVisibleText(language);
    this.renderSectionData(this.activeSection);
  }

  translateVisibleText(language) {
    const reverseTranslations = Object.fromEntries(
      Object.entries(UI_TRANSLATIONS).map(([arabic, english]) => [english, arabic])
    );

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((node) => {
      if (!node.parentElement || node.parentElement.closest("script, style")) return;
      const original = node.textContent.trim();
      if (!original) return;
      node.textContent = node.textContent.replace(
        language === "en" ? original : original,
        language === "en"
          ? (UI_TRANSLATIONS[original] || original)
          : (reverseTranslations[original] || original)
      );
    });

    document.querySelectorAll("input[placeholder], option").forEach((el) => {
      if (el.tagName === "OPTION") {
        const original = el.textContent.trim();
        el.textContent = language === "en"
          ? (UI_TRANSLATIONS[original] || original)
          : (reverseTranslations[original] || original);
      } else {
        const original = el.placeholder.trim();
        el.placeholder = language === "en"
          ? (UI_TRANSLATIONS[original] || original)
          : (reverseTranslations[original] || original);
      }
    });
  }

  bindTopbarControls() {
    const langBtn = document.getElementById("langToggleBtn");
    langBtn?.addEventListener("click", () => {
      const html = document.documentElement;
      const isAr = html.lang === "ar";
      html.lang = isAr ? "en" : "ar";
      html.dir = isAr ? "ltr" : "rtl";
      localStorage.setItem("sakina_language", html.lang);
      langBtn.textContent = isAr ? "AR" : "EN";
      langBtn.title = isAr ? "Switch to Arabic" : "Switch to English";
      langBtn.setAttribute("aria-label", langBtn.title);
      window.SakinaRobot.setLanguage(html.lang);
      this.applyInterfaceLanguage(html.lang);
      this.speakLocalized("تمام، رجّعنا الموقع للعربي.", "Alright, we're in English now.");
    });

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      this.speakLocalized(
        next === "light" ? "تمام، شغّلنا الوضع الفاتح." : "رجعنا للوضع الليلي.",
        next === "light" ? "Alright, light mode is on." : "Dark mode is back on."
      );
    });

    document.getElementById("heroListenGuideBtn")?.addEventListener("click", () => {
      this.switchSection("guide");
      this.speakLocalized(
        "ده دليل سكينة! اتفرّج على العقارات، قارن الوحدات، احسب الأقساط والعائد وتكلفة التشطيب، أو احجز معاينة.",
        "Here's your quick guide to Sakina! Browse homes, compare your options, work out payments and returns, or book a viewing."
      );
    });

    document.getElementById("guideListenBtn")?.addEventListener("click", () => {
      this.speakLocalized(
        "أهلاً بيك في دليل سكينة! كل قسم هنا هيساعدك تختار وحدتك، سواء بالبحث والفلترة، أو جولة الغرف، أو الحاسبات، أو الخريطة.",
        "Welcome to the Sakina guide! Each section makes it easier to find your place, whether you're searching, checking out a room tour, using a calculator, or exploring the map."
      );
    });
  }

  getFilteredProperties() {
    const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    const type = document.getElementById("typeFilter")?.value || "all";
    const delivery = document.getElementById("deliveryFilter")?.value || "all";
    const maxPrice = Number(document.getElementById("maxPriceRange")?.value || 35000000);
    const sort = document.getElementById("sortSelect")?.value || "default";

    let list = this.properties.filter((p) => {
      const matchText = !q || p.title.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
      const matchType = type === "all" || p.type === type;
      const matchDel = delivery === "all" || p.delivery === delivery;
      const matchPrice = p.price <= maxPrice;
      const matchFav = this.filterMode !== "favorites" || this.favorites.includes(p.id);
      const matchSeen = !this.hideSeen || !this.seenIds.includes(p.id);
      return matchText && matchType && matchDel && matchPrice && matchFav && matchSeen;
    });

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "newest") list.sort((a, b) => b.createdAt - a.createdAt);
    else if (sort === "area-desc") list.sort((a, b) => b.area - a.area);

    return list;
  }

  cardHtml(item, extraClass = "") {
    const isFav = this.favorites.includes(item.id);
    const inCompare = this.compareList.includes(item.id);
    const isFeatured = extraClass.split(/\s+/).includes("featured-property-card");
    const coverImg = item.roomsTour?.[0]?.img || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80";
    const thumbnailImg = coverImg
      .replace(/([?&])w=\d+/, "$1w=640")
      .replace(/([?&])q=\d+/, "$1q=75");
    const title = this.getPropertyTitle(item);
    const city = this.getPropertyCity(item);
    const type = this.getPropertyType(item.type);
    const delivery = this.getDelivery(item.delivery);
    const roomsLabel = this.isEnglish()
      ? `${item.rooms} ${item.rooms === 1 ? "room" : "rooms"}`
      : `${item.rooms} غرف`;
    const detailsLabel = this.isEnglish() ? "Details and Tour" : "التفاصيل والجولة";
    const favoriteLabel = this.isEnglish() ? "Favorite" : "المفضلة";
    const compareLabel = this.isEnglish() ? "Compare" : "مقارنة";
    const whatsappLabel = this.isEnglish() ? "WhatsApp" : "واتساب";
    const whatsappText = encodeURIComponent(
      this.isEnglish()
        ? `Hello, I am interested in ${title}`
        : `مرحباً، أنا مهتم بالعقار: ${title}`
    );

    return `
      <article class="prop-card tilt-card ${extraClass}">
        <div class="prop-thumb">
          <img src="${thumbnailImg}" alt="${title}" loading="${isFeatured ? "eager" : "lazy"}" decoding="async" fetchpriority="${isFeatured ? "high" : "low"}">
          <span class="prop-badge">${type} • ${delivery}</span>
        </div>
        <div class="prop-body">
          <h3>${title}</h3>
          <div class="prop-meta">📍 ${city}</div>
          <div class="prop-meta">📐 ${this.formatArea(item.area)} • 🛏️ ${roomsLabel}</div>
          <div class="prop-price">${this.formatPrice(item.price)}</div>
          <div class="prop-actions">
            <button class="pill-btn glow-btn" onclick="window.SakinaApp.openPropertyDetail('${item.id}')">${detailsLabel}</button>
            <button class="icon-btn" onclick="window.SakinaApp.toggleFavorite('${item.id}')" title="${favoriteLabel}">${isFav ? "❤️" : "🤍"}</button>
            <button class="icon-btn" onclick="window.SakinaApp.toggleCompare('${item.id}')" title="${compareLabel}">${inCompare ? "✅" : "⚖️"}</button>
            <a class="icon-btn property-whatsapp" href="https://wa.me/201000000000?text=${whatsappText}" target="_blank" rel="noopener" aria-label="${whatsappLabel}" title="${whatsappLabel}">💬</a>
          </div>
        </div>
      </article>
    `;
  }

  renderFeaturedHome() {
    const box = document.getElementById("homeFeaturedGrid");
    if (!box) return;
    if (!this.properties.length) {
      this.homeFeaturedIndex = 0;
      box.innerHTML = `<p class="muted">مفيش عقارات معروضة دلوقتي.</p>`;
      this.updateFeaturedHomeControls();
      return;
    }

    this.homeFeaturedIndex %= this.properties.length;
    const item = this.properties[this.homeFeaturedIndex];
    box.innerHTML = this.cardHtml(item, "featured-property-card");
    this.updateFeaturedHomeControls();
    window.SakinaEffects?.bindTiltCards();
  }

  bindFeaturedHomeControls() {
    document.getElementById("homeFeaturedPrev")?.addEventListener("click", () => {
      this.stepFeaturedHome(-1);
    });
    document.getElementById("homeFeaturedNext")?.addEventListener("click", () => {
      this.stepFeaturedHome(1);
    });
    document.getElementById("homeFeaturedDots")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-featured-index]");
      if (!button) return;
      this.switchFeaturedHome(Number(button.getAttribute("data-featured-index")));
    });
  }

  startFeaturedHomeAutoplay() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const carousel = document.querySelector(".featured-property-carousel");
    let timer = window.setInterval(() => {
      if (!document.hidden && this.activeSection === "home") {
        this.stepFeaturedHome(1);
      }
    }, 5200);

    carousel?.addEventListener("mouseenter", () => window.clearInterval(timer));
    carousel?.addEventListener("mouseleave", () => {
      timer = window.setInterval(() => {
        if (!document.hidden && this.activeSection === "home") {
          this.stepFeaturedHome(1);
        }
      }, 5200);
    });
  }

  stepFeaturedHome(direction) {
    if (!this.properties.length) return;
    const nextIndex = (this.homeFeaturedIndex + direction + this.properties.length) % this.properties.length;
    this.switchFeaturedHome(nextIndex);
  }

  switchFeaturedHome(index) {
    if (this.homeFeaturedTransitioning || index === this.homeFeaturedIndex) return;
    if (!Number.isInteger(index) || index < 0 || index >= this.properties.length) return;

    const box = document.getElementById("homeFeaturedGrid");
    const card = box?.querySelector(".featured-property-card");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!card || reduceMotion) {
      this.homeFeaturedIndex = index;
      this.renderFeaturedHome();
      return;
    }

    this.homeFeaturedTransitioning = true;
    this.updateFeaturedHomeControls();
    card.classList.add("featured-breaking");
    window.setTimeout(() => {
      this.homeFeaturedIndex = index;
      this.renderFeaturedHome();
      const nextCard = box?.querySelector(".featured-property-card");
      nextCard?.classList.add("featured-assembling");
      this.homeFeaturedTransitioning = false;
      this.updateFeaturedHomeControls();
    }, 460);
  }

  updateFeaturedHomeControls() {
    const dots = document.getElementById("homeFeaturedDots");
    const count = document.getElementById("homeFeaturedCount");
    if (!dots || !count) return;

    dots.innerHTML = this.properties.map((property, index) => `
      <button
        class="featured-property-dot${index === this.homeFeaturedIndex ? " active" : ""}"
        type="button"
        data-featured-index="${index}"
        aria-label="عرض ${property.title}"
        aria-current="${index === this.homeFeaturedIndex}"
        ${this.homeFeaturedTransitioning ? "disabled" : ""}
      ></button>
    `).join("");
    count.textContent = this.properties.length
      ? `${this.homeFeaturedIndex + 1} / ${this.properties.length}`
      : "0 / 0";

    const disabled = this.homeFeaturedTransitioning || this.properties.length < 2;
    ["homeFeaturedPrev", "homeFeaturedNext"].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.disabled = disabled;
    });
  }

  renderPropertiesGrid() {
    const box = document.getElementById("propertiesGrid");
    if (!box) return;
    const list = this.getFilteredProperties();
    box.innerHTML = list.length
      ? list.map((p) => this.cardHtml(p)).join("")
      : `<p class="muted">${this.isEnglish() ? "No properties match the current search." : "لا توجد وحدات مطابقة للبحث الحالي."}</p>`;
    window.SakinaEffects?.bindTiltCards();
  }

  renderFavoritesGrid() {
    const box = document.getElementById("favoritesGrid");
    if (!box) return;
    const favItems = this.properties.filter((p) => this.favorites.includes(p.id));
    box.innerHTML = favItems.length
      ? favItems.map((p) => this.cardHtml(p)).join("")
      : `<p class="muted">${this.isEnglish() ? "No properties have been saved to favorites yet." : "لم تقم بحفظ أي عقار في المفضلة بعد."}</p>`;
  }

  toggleFavorite(id) {
    if (this.favorites.includes(id)) {
      this.favorites = this.favorites.filter((x) => x !== id);
      this.speakLocalized("شيلنا الوحدة من المفضلة.", "Removed this place from your favorites.");
    } else {
      this.favorites.push(id);
      this.speakLocalized("ضفنا الوحدة للمفضلة علشان ترجع لها بسهولة.", "Saved this place to your favorites.");
    }
    localStorage.setItem("sakina_favs", JSON.stringify(this.favorites));
    this.renderSectionData(this.activeSection);
  }

  toggleCompare(id) {
    if (this.compareList.includes(id)) {
      this.compareList = this.compareList.filter((x) => x !== id);
      this.speakLocalized("شيلنا الوحدة من المقارنة.", "Removed this place from your comparison.");
    } else {
      if (this.compareList.length >= 3) {
        this.speakLocalized(
          "تقدر تقارن بين 3 وحدات بس في المرة الواحدة.",
          "You can compare up to three places at a time."
        );
        return;
      }
      this.compareList.push(id);
      this.speakLocalized(
        `ضفنا الوحدة للمقارنة، بقى معاك ${this.compareList.length} من 3.`,
        `Added to your comparison. You've got ${this.compareList.length} out of 3 places.`
      );
    }
    localStorage.setItem("sakina_compare", JSON.stringify(this.compareList));
    this.updateCompareBadge();
  }

  updateCompareBadge() {
    const el = document.getElementById("compareCount");
    if (el) el.textContent = String(this.compareList.length);
  }

  bindFilters() {
    ["searchInput", "typeFilter", "deliveryFilter", "sortSelect"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => this.renderPropertiesGrid());
      document.getElementById(id)?.addEventListener("change", () => this.renderPropertiesGrid());
    });

    ["currencySelect", "areaUnitSelect"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", () => {
        this.updateMaxPriceLabel();
        this.renderSectionData(this.activeSection);
      });
    });

    const range = document.getElementById("maxPriceRange");
    range?.addEventListener("input", () => {
      this.updateMaxPriceLabel();
      this.renderPropertiesGrid();
    });

    document.querySelectorAll(".filter-chip[data-filter-mode]").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".filter-chip[data-filter-mode]").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        this.filterMode = chip.getAttribute("data-filter-mode");
        this.renderPropertiesGrid();
      });
    });

    document.getElementById("toggleHideSeenBtn")?.addEventListener("click", (btn) => {
      this.hideSeen = !this.hideSeen;
      btn.currentTarget.classList.toggle("active", this.hideSeen);
      this.renderPropertiesGrid();
    });

    document.getElementById("saveSearchAlertBtn")?.addEventListener("click", () => {
      this.speakLocalized(
        "حفظنا فلاتر البحث. أول ما ينزل عقار مناسب ليها هنعرفك.",
        "Search preferences saved. We'll let you know when a matching place is listed."
      );
    });
  }

  updateMaxPriceLabel() {
    const val = Number(document.getElementById("maxPriceRange")?.value || 25000000);
    const lbl = document.getElementById("maxPriceLabel");
    if (lbl) lbl.textContent = this.formatPrice(val);
  }

  updateViewportLabel() {
    const lbl = document.getElementById("viewportSizeLabel");
    if (lbl) lbl.textContent = `${window.innerWidth} × ${window.innerHeight}`;
  }

  bindMap() {
    document.querySelectorAll(".map-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".map-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        this.mapFilterType = chip.getAttribute("data-map-type") || "all";
        this.renderMapPins(this.mapFilterType);
      });
    });

    document.getElementById("resetMapPinsBtn")?.addEventListener("click", () => {
      document.querySelectorAll(".map-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-map-type") === "all");
      });
      this.mapFilterType = "all";
      this.renderMapPins(this.mapFilterType);
    });

    document.getElementById("toggleFullscreenMapBtn")?.addEventListener("click", async () => {
      const panel = document.getElementById("mapPanel");
      try {
        if (!document.fullscreenElement) {
          await panel?.requestFullscreen?.();
        } else {
          await document.exitFullscreen?.();
        }
      } catch (error) {
        console.warn("Fullscreen unavailable:", error);
      }

      this.refreshMapSize();
    });

    window.addEventListener("resize", () => this.refreshMapSize(), { passive: true });
    window.addEventListener("orientationchange", () => this.refreshMapSize(), { passive: true });
    document.addEventListener("fullscreenchange", () => this.refreshMapSize());

    const canvas = document.getElementById("interactiveMapCanvas");
    if (canvas && "ResizeObserver" in window) {
      this.mapResizeObserver = new ResizeObserver(() => this.refreshMapSize());
      this.mapResizeObserver.observe(canvas);
    }
  }

  refreshMapSize() {
    window.clearTimeout(this.mapRefreshTimer);
    this.mapRefreshTimer = window.setTimeout(() => {
      this.realMap?.invalidateSize({ pan: false, animate: false });
    }, 250);
  }

  renderMapPins(type) {
    const canvas = document.getElementById("interactiveMapCanvas");
    if (!canvas) return;
    if (!window.L) {
      this.mapFilterType = type || "all";
      return;
    }

    if (!canvas.querySelector("#leafletMap")) {
      if (this.realMap) this.realMap.remove();
      this.realMap = null;
      this.mapMarkerLayer = null;
      this.selectedLocationMarker = null;

      canvas.innerHTML = `
        <div id="leafletMap" class="leaflet-map"></div>
        <div class="map-zoom-controls" aria-label="${this.isEnglish() ? "Map zoom controls" : "أزرار تكبير وتصغير الخريطة"}">
          <button type="button" id="mapZoomInBtn" title="${this.isEnglish() ? "Zoom in" : "تكبير"}">＋</button>
          <button type="button" id="mapZoomOutBtn" title="${this.isEnglish() ? "Zoom out" : "تصغير"}">−</button>
          <button type="button" id="mapResetViewBtn" title="${this.isEnglish() ? "Reset map" : "إعادة الخريطة"}">⌖</button>
        </div>
        <div id="selectedMapLocation" class="selected-map-location">${this.isEnglish() ? "Click the map to select a location" : "اضغط على الخريطة لتحديد مكان"}</div>
      `;

      this.realMap = window.L.map("leafletMap", {
        zoomControl: true,
        scrollWheelZoom: !window.L.Browser.mobile,
        touchZoom: true,
        dragging: true,
        tap: true
      }).setView([30.0444, 31.2357], 10);

      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(this.realMap);

      this.mapMarkerLayer = window.L.layerGroup().addTo(this.realMap);

      document.getElementById("mapZoomInBtn")?.addEventListener("click", () => this.realMap?.zoomIn());
      document.getElementById("mapZoomOutBtn")?.addEventListener("click", () => this.realMap?.zoomOut());
      document.getElementById("mapResetViewBtn")?.addEventListener("click", () => {
        this.realMap?.setView([30.0444, 31.2357], 10);
      });

      this.realMap.on("click", (event) => {
        const { lat, lng } = event.latlng;

        if (this.selectedLocationMarker) {
          this.realMap.removeLayer(this.selectedLocationMarker);
        }

        this.selectedLocationMarker = window.L.circleMarker([lat, lng], {
          radius: 8,
          color: "#10b981",
          fillColor: "#34d399",
          fillOpacity: 0.9,
          weight: 3
        }).addTo(this.realMap);

        const label = document.getElementById("selectedMapLocation");
        if (label) {
          label.textContent = this.isEnglish()
            ? `Selected location: ${lat.toFixed(5)}, ${lng.toFixed(5)}`
            : `المكان المحدد: ${lat.toFixed(5)}، ${lng.toFixed(5)}`;
        }
      });
    }

    const locationById = {
      "SK-101": [30.4241, 31.5611],
      "SK-102": [30.0161, 31.0114],
      "SK-103": [30.0141, 31.4003],
      "SK-104": [30.0199, 31.7196],
      "SK-105": [30.0141, 31.4003]
    };

    this.mapMarkerLayer.clearLayers();
    const filtered = type === "all"
      ? this.properties
      : this.properties.filter((property) => property.type === type);

    filtered.forEach((item) => {
      const coords = Number.isFinite(item.lat) && Number.isFinite(item.lng)
        ? [item.lat, item.lng]
        : locationById[item.id] || [30.0444, 31.2357];

      const marker = window.L.marker(coords)
        .addTo(this.mapMarkerLayer)
        .bindPopup(`
          <strong>${this.getPropertyTitle(item)}</strong><br>
          ${this.getPropertyCity(item)}<br>
          ${this.formatPrice(item.price)}
        `);
      marker.on("click", () => this.openPropertyDetail(item.id));
    });

    this.refreshMapSize();
  }

  switchCalcTab(tabKey) {
    document.querySelectorAll(".calc-tab").forEach((t) => {
      t.classList.toggle("active", t.getAttribute("data-calc-tab") === tabKey);
    });
    document.querySelectorAll(".calc-pane").forEach((p) => {
      p.classList.toggle("active", p.id === `calc-${tabKey}`);
    });
    window.SakinaRobot.announceStage(`calc-${tabKey}`);
  }

  bindCalculators() {
    document.querySelectorAll(".calc-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        this.switchCalcTab(tab.getAttribute("data-calc-tab"));
      });
    });

    document.getElementById("calcUnitSelect")?.addEventListener("change", (e) => {
      const found = this.properties.find((p) => p.id === e.target.value);
      if (found) {
        document.getElementById("instPrice").value = found.price;
        document.getElementById("finArea").value = found.area;
        this.runInstallmentCalc();
        this.runFinishingCalc();
      }
    });

    ["instPrice", "instDownPct", "instYears", "instFreq", "instRate"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => this.runInstallmentCalc());
      document.getElementById(id)?.addEventListener("change", () => this.runInstallmentCalc());
    });

    ["roiPrice", "roiMonthlyRent", "roiExpensesPct"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => this.runRoiCalc());
    });

    ["finArea", "finLevel", "finAc", "finKitchen", "finSmart"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => this.runFinishingCalc());
      document.getElementById(id)?.addEventListener("change", () => this.runFinishingCalc());
    });

    ["rvbRent", "rvbDown", "rvbInstallment", "rvbYears"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => this.runRentVsBuyCalc());
    });

    document.getElementById("copyInstBtn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(document.getElementById("instSummary")?.innerText || "");
      this.speakLocalized("تمام، نسختلك ملخص خطة السداد.", "All set, your payment plan has been copied.");
    });

    document.getElementById("waInstBtn")?.addEventListener("click", () => {
      const txt = encodeURIComponent(document.getElementById("instSummary")?.innerText || "خطة سداد سكينة");
      window.open(`https://wa.me/201000000000?text=${txt}`, "_blank");
    });
  }

  populateCalcUnitSelect() {
    const sel = document.getElementById("calcUnitSelect");
    if (!sel) return;
    const placeholder = this.isEnglish() ? "-- Select a ready property --" : "-- اختر وحدة جاهزة --";
    sel.innerHTML = `<option value="">${placeholder}</option>` +
      this.properties.map((p) => `<option value="${p.id}">${this.getPropertyTitle(p)} (${this.formatPrice(p.price)})</option>`).join("");
  }

  runInstallmentCalc() {
    const price = Number(document.getElementById("instPrice")?.value || 0);
    const downPct = Number(document.getElementById("instDownPct")?.value || 0);
    const years = Math.max(1, Number(document.getElementById("instYears")?.value || 1));
    const freq = document.getElementById("instFreq")?.value || "monthly";
    const rate = Number(document.getElementById("instRate")?.value || 0) / 100;

    const downPayment = price * (downPct / 100);
    const principal = Math.max(0, price - downPayment);
    const totalWithInterest = principal * (1 + rate * years);
    const perYear = freq === "monthly" ? 12 : freq === "quarterly" ? 4 : 1;
    const count = years * perYear;
    const installmentAmt = count ? totalWithInterest / count : 0;

    document.getElementById("instSummary").innerHTML = `
      <div class="stat-item"><span>${this.isEnglish() ? "Required Down Payment" : "المقدم المطلوب"}</span><strong>${this.formatPrice(downPayment)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Total Financed Amount" : "إجمالي المبلغ المقسط"}</span><strong>${this.formatPrice(totalWithInterest)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Estimated Installment" : "قيمة القسط التقديري"}</span><strong>${this.formatPrice(installmentAmt)}</strong></div>
    `;

    const rows = [];
    for (let i = 1; i <= Math.min(count, 8); i++) {
      const rem = Math.max(0, totalWithInterest - installmentAmt * i);
      rows.push(`<tr><td>${i}</td><td>${this.formatPrice(installmentAmt)}</td><td>${this.formatPrice(rem)}</td></tr>`);
    }
    document.getElementById("instScheduleBody").innerHTML = rows.join("");
  }

  runRoiCalc() {
    const price = Math.max(1, Number(document.getElementById("roiPrice")?.value || 0));
    const rent = Number(document.getElementById("roiMonthlyRent")?.value || 0);
    const expPct = Number(document.getElementById("roiExpensesPct")?.value || 0) / 100;

    const grossAnnual = rent * 12;
    const netAnnual = grossAnnual * (1 - expPct);
    const roiPct = ((netAnnual / price) * 100).toFixed(2);

    document.getElementById("roiSummary").innerHTML = `
      <div class="stat-item"><span>${this.isEnglish() ? "Gross Annual Rent" : "الإيجار السنوي الإجمالي"}</span><strong>${this.formatPrice(grossAnnual)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Net Annual Return After Expenses" : "صافي العائد السنوي بعد المصاريف"}</span><strong>${this.formatPrice(netAnnual)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Annual Investment Return" : "نسبة العائد الاستثماري السنوي"}</span><strong>${roiPct}%</strong></div>
    `;
  }

  runFinishingCalc() {
    const area = Number(document.getElementById("finArea")?.value || 0);
    const perMeter = Number(document.getElementById("finLevel")?.value || 0);
    let extras = 0;
    if (document.getElementById("finAc")?.checked) extras += 140000;
    if (document.getElementById("finKitchen")?.checked) extras += 180000;
    if (document.getElementById("finSmart")?.checked) extras += 95000;

    const baseCost = area * perMeter;
    const total = baseCost + extras;

    document.getElementById("finSummary").innerHTML = `
      <div class="stat-item"><span>${this.isEnglish() ? "Finishing Cost for the Area" : "تكلفة التشطيب للمساحة"}</span><strong>${this.formatPrice(baseCost)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Selected Extras" : "الإضافات المختارة"}</span><strong>${this.formatPrice(extras)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Estimated Total" : "الإجمالي التقديري"}</span><strong>${this.formatPrice(total)}</strong></div>
    `;
  }

  runRentVsBuyCalc() {
    const rent = Number(document.getElementById("rvbRent")?.value || 0);
    const down = Number(document.getElementById("rvbDown")?.value || 0);
    const inst = Number(document.getElementById("rvbInstallment")?.value || 0);
    const years = Math.max(1, Number(document.getElementById("rvbYears")?.value || 1));

    const totalRent = rent * 12 * years;
    const totalBuy = down + inst * 12 * years;

    document.getElementById("rvbSummary").innerHTML = `
      <div class="stat-item"><span>${this.isEnglish() ? `Total Rent over ${years} years` : `إجمالي الإيجار خلال ${years} سنوات`}</span><strong>${this.formatPrice(totalRent)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Total Ownership Cost (Down Payment + Installments)" : "إجمالي التمليك (مقدم + أقساط)"}</span><strong>${this.formatPrice(totalBuy)}</strong></div>
      <div class="stat-item"><span>${this.isEnglish() ? "Estimated Difference" : "الفرق التقديري"}</span><strong>${this.formatPrice(Math.abs(totalBuy - totalRent))}</strong></div>
    `;
  }

  bindDatabase() {
    document.getElementById("dbForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!this.requireAuthForDatabase()) return;
      const newItem = {
        id: `SK-${Math.floor(200 + Math.random() * 799)}`,
        title: document.getElementById("dbTitle").value.trim(),
        city: document.getElementById("dbCity").value.trim(),
        type: document.getElementById("dbType").value,
        area: Number(document.getElementById("dbArea").value),
        rooms: Number(document.getElementById("dbRooms").value || 3),
        price: Number(document.getElementById("dbPrice").value),
        delivery: document.getElementById("dbDelivery").value,
        maintenance: document.getElementById("dbMaintenance").value,
        meters: document.getElementById("dbMeters").value,
        garage: document.getElementById("dbGarage").value,
        directOwner: document.getElementById("dbDirectOwner").checked,
        pin: { top: `${25 + Math.floor(Math.random() * 45)}%`, left: `${25 + Math.floor(Math.random() * 50)}%` },
        createdAt: Date.now(),
        roomsTour: [
          { name: "الغرفة الرئيسية", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80", note: "وحدة مضافة حديثاً في قاعدة بيانات سكينة." }
        ]
      };
      this.properties.unshift(newItem);
      this.saveProperties();
      this.renderDbTable();
      e.target.reset();
      this.speakLocalized("تمام، ضفنا الإعلان الجديد لقاعدة بيانات سكينة.", "All set, your new listing has been added.");
    });

    document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(this.properties, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sakina-db.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("importJsonInput")?.addEventListener("change", (e) => {
      if (!this.requireAuthForDatabase()) {
        e.target.value = "";
        return;
      }
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed)) {
            this.properties = parsed;
            this.saveProperties();
            this.renderDbTable();
            this.speakLocalized("تمام، استوردنا بيانات العقارات.", "All set, your property data has been imported.");
          }
        } catch (_) {}
      };
      reader.readAsText(file);
    });

    document.getElementById("resetDbBtn")?.addEventListener("click", () => {
      if (!this.requireAuthForDatabase()) return;
      this.properties = [...DEFAULT_PROPERTIES];
      this.saveProperties();
      this.renderDbTable();
      this.speakLocalized("رجّعنا قاعدة بيانات سكينة للوحدات الافتراضية.", "Your property list is back to the default listings.");
    });
  }

  renderDbTable() {
    const tbody = document.getElementById("dbTableBody");
    if (!tbody) return;
    tbody.innerHTML = this.properties.map((p) => `
      <tr>
        <td>${p.id}</td>
        <td>${this.getPropertyTitle(p)}</td>
        <td>${this.getPropertyCity(p)}</td>
        <td>${this.getPropertyType(p.type)}</td>
        <td>${p.area} ${this.isEnglish() ? "m²" : "م²"} / ${p.rooms} ${this.isEnglish() ? "rooms" : "غرف"}</td>
        <td>${this.formatPrice(p.price)}</td>
        <td><button class="pill-btn danger-btn" onclick="window.SakinaApp.deleteDbItem('${p.id}')">${this.isEnglish() ? "Delete" : "حذف"}</button></td>
      </tr>
    `).join("");
  }

  deleteDbItem(id) {
    if (!this.requireAuthForDatabase()) return;
    this.properties = this.properties.filter((p) => p.id !== id);
    this.saveProperties();
    this.renderDbTable();
    this.speakLocalized("حذفنا الوحدة من قاعدة البيانات.", "The listing has been removed.");
  }

  openPropertyDetail(id) {
    const item = this.properties.find((p) => p.id === id);
    if (!item) return;

    if (!this.seenIds.includes(id)) {
      this.seenIds.push(id);
      localStorage.setItem("sakina_seen", JSON.stringify(this.seenIds));
    }

    const rooms = item.roomsTour || [];
    const firstRoom = rooms[0] || { name: "الواجهة", img: "", note: "" };
    const english = this.isEnglish();
    const firstRoomName = this.getRoomName(firstRoom.name);
    const voiceDetail = english
      ? `${this.getPropertyTitle(item)}. It's ${this.formatArea(item.area)} in ${this.getPropertyCity(item)}, and the price is ${this.formatPrice(item.price)}.`
      : `${this.getPropertyTitle(item)}. مساحتها ${this.formatArea(item.area)}، ومكانها ${this.getPropertyCity(item)}، وسعرها ${this.formatPrice(item.price)}.`;
    const tourLabel = english ? "▶ Guided Tour" : "▶ جولة متحركة";
    const maintenanceLabel = english ? "Maintenance Deposit" : "وديعة الصيانة";
    const metersLabel = english ? "Utilities" : "عدادات المرافق";
    const garageLabel = english ? "Garage" : "الجراج";
    const ownershipLabel = english ? "Ownership Status" : "حالة الملكية";
    const ownerLabel = english ? "Direct from owner — no commission (verify independently)" : "مالك مباشرة - بدون عمولة (بعد التحقق)";
    const marketingLabel = english ? "Real Estate Listing" : "تسويق عقاري";
    const bookingLabel = english ? "Book a Viewing" : "حجز معاينة لهذه الوحدة";
    const voiceLabel = english ? "🔊 Read Aloud" : "🔊 قراءة صوتية";

    document.getElementById("propModalTitle").textContent = this.getPropertyTitle(item);
    document.getElementById("propModalBody").innerHTML = `
      <p class="muted">📍 ${this.getPropertyCity(item)} • ${this.getPropertyType(item.type)} • ${this.getDelivery(item.delivery)}</p>
      <div class="prop-price" style="margin:8px 0">${this.formatPrice(item.price)} — ${this.formatArea(item.area)}</div>

      ${item.external3DTour ? `
        <div class="external-3d-tour">
          <div id="sakeena-3d-house" data-property-id="${item.id}" aria-label="${english ? "3D house view" : "عرض المنزل"}" role="img"></div>
        </div>
      ` : ""}

      <div class="tour-box">
        <div class="room-tabs">
          ${rooms.map((r, idx) => `<button type="button" class="filter-chip ${idx === 0 ? "active" : ""}" data-room-idx="${idx}">${this.getRoomName(r.name)}</button>`).join("")}
          <button type="button" class="pill-btn glow-btn" id="toggleTourAnimBtn">${tourLabel}</button>
        </div>
        <div id="tourStage" class="tour-stage">
          <img id="tourStageImage" class="tour-stage-image" src="${firstRoom.img}" alt="${firstRoomName}" loading="eager" decoding="async">
          <div id="tourCaption" class="tour-caption">${firstRoomName}: ${firstRoom.note}</div>
        </div>
      </div>

      <div class="summary-stats">
        <div class="stat-item"><span>${maintenanceLabel}</span><strong>${item.maintenance}</strong></div>
        <div class="stat-item"><span>${metersLabel}</span><strong>${item.meters}</strong></div>
        <div class="stat-item"><span>${garageLabel}</span><strong>${item.garage}</strong></div>
        <div class="stat-item"><span>${ownershipLabel}</span><strong>${item.directOwner ? ownerLabel : marketingLabel}</strong></div>
      </div>

      <div class="btn-row" style="margin-top:14px">
        <button type="button" class="pill-btn glow-btn" data-open-modal="booking" data-property-id="${item.id}">${bookingLabel}</button>
        <a class="pill-btn property-whatsapp" href="https://wa.me/201000000000?text=${encodeURIComponent(`${english ? "Hello, I am interested in" : "مرحباً، أنا مهتم بالعقار:"} ${this.getPropertyTitle(item)}`)}" target="_blank" rel="noopener">${english ? "💬 WhatsApp" : "💬 واتساب"}</a>
        <button type="button" class="pill-btn" id="speakPropertyDetailBtn">${voiceLabel}</button>
      </div>
    `;

    const stage = document.getElementById("tourStage");
    const caption = document.getElementById("tourCaption");
    const stageImage = document.getElementById("tourStageImage");
    document.getElementById("speakPropertyDetailBtn")?.addEventListener("click", () => {
      window.SakinaRobot.speak(voiceDetail);
    });
    document.querySelectorAll("#propModalBody [data-room-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#propModalBody [data-room-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const rm = rooms[Number(btn.getAttribute("data-room-idx"))];
        if (rm && stage && caption && stageImage) {
          stageImage.src = rm.img;
          stageImage.alt = this.getRoomName(rm.name);
          caption.textContent = `${window.SakinaApp.getRoomName(rm.name)}: ${rm.note}`;
        }
      });
    });

    document.getElementById("toggleTourAnimBtn")?.addEventListener("click", () => {
      stage?.classList.toggle("animating");
    });

    this.openModal("propertyModal");
    if (item.external3DTour) this.loadHouseAnimation();
    window.SakinaRobot.announceStage("modal-property");
  }

  loadHouseAnimation() {
    if (this.houseAnimationPromise) return this.houseAnimationPromise;

    const script = document.createElement("script");
    script.type = "module";
    script.src = new URL("house-animation.js", document.baseURI).href;
    script.crossOrigin = "anonymous";
    this.houseAnimationPromise = new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error("3D house animation failed to load."));
      document.head.appendChild(script);
    }).catch((error) => {
      console.error("Could not load the 3D house animation:", error);
      script.remove();
      this.houseAnimationPromise = null;
    });

    return this.houseAnimationPromise;
  }

  openModal(modalId, propertyId = null) {
    if (!this.currentUser && modalId !== "authModal") {
      document.getElementById("authModal")?.classList.add("open");
      document.getElementById("authModal")?.setAttribute("aria-hidden", "false");
      document.body.classList.add("auth-required");
      return;
    }
    document.getElementById(modalId)?.classList.add("open");
    if (modalId === "authModal") this.updateAuthUi();
    if (modalId === "bookingModal") {
      const sel = document.getElementById("bookingPropertySelect");
      if (sel) {
        sel.innerHTML = this.properties.map((p) => `<option value="${p.id}">${this.getPropertyTitle(p)}</option>`).join("");
        if (propertyId && this.properties.some((p) => p.id === propertyId)) {
          sel.value = propertyId;
        }
      }
      window.SakinaRobot.announceStage("modal-booking");
    } else if (modalId === "affordabilityModal") {
      this.calcAffordability();
      window.SakinaRobot.announceStage("modal-affordability");
    } else if (modalId === "compareModal") {
      this.renderCompareTable();
      window.SakinaRobot.announceStage("modal-compare");
    }
  }

  renderCompareTable() {
    const items = this.properties.filter((p) => this.compareList.includes(p.id));
    const body = document.getElementById("compareModalBody");
    if (!items.length) {
      body.innerHTML = `<p class="muted">${this.isEnglish() ? "Select properties using the compare button (⚖️)." : "اختر وحدات من زر الميزان (⚖️) لمقارنتها هنا."}</p>`;
      return;
    }
    const english = this.isEnglish();
    body.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${english ? "Feature" : "البند"}</th>
              ${items.map((i) => `<th>${this.getPropertyTitle(i)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr><td>${english ? "Price" : "السعر"}</td>${items.map((i) => `<td>${this.formatPrice(i.price)}</td>`).join("")}</tr>
            <tr><td>${english ? "Location" : "الموقع"}</td>${items.map((i) => `<td>${this.getPropertyCity(i)}</td>`).join("")}</tr>
            <tr><td>${english ? "Area" : "المساحة"}</td>${items.map((i) => `<td>${this.formatArea(i.area)}</td>`).join("")}</tr>
            <tr><td>${english ? "Rooms" : "الغرف"}</td>${items.map((i) => `<td>${i.rooms}</td>`).join("")}</tr>
            <tr><td>${english ? "Delivery" : "التسليم"}</td>${items.map((i) => `<td>${this.getDelivery(i.delivery)}</td>`).join("")}</tr>
          </tbody>
        </table>
      </div>
    `;
  }

  calcAffordability() {
    const mode = document.getElementById("affMode")?.value || "budget";
    const val = Number(document.getElementById("affInputVal")?.value || 0);
    const downPct = Number(document.getElementById("affDownPct")?.value || 20) / 100;
    const years = Math.max(1, Number(document.getElementById("affYears")?.value || 7));

    let estBudget = val;
    if (mode === "installment") {
      const totalInstallments = val * 12 * years;
      estBudget = downPct < 1 ? totalInstallments / (1 - downPct) : totalInstallments;
    }

    document.getElementById("affResultBox").textContent =
      this.isEnglish()
        ? `Estimated suitable real estate budget: ${this.formatPrice(estBudget)}`
        : `الميزانية العقارية التقديرية المناسبة: ${this.formatPrice(estBudget)}`;
    return estBudget;
  }

  bindModals() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (!btn) return;
      const key = btn.getAttribute("data-open-modal");
      if (key === "affordability") this.openModal("affordabilityModal");
      if (key === "booking") {
        this.openModal("bookingModal", btn.getAttribute("data-property-id"));
      }
    });

    document.getElementById("openCompareModalBtn")?.addEventListener("click", () => {
      this.openModal("compareModal");
    });

    document.querySelectorAll(".close-modal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const backdrop = btn.closest(".modal-backdrop");
        if (backdrop?.id === "authModal" && !this.currentUser) return;
        backdrop?.classList.remove("open");
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          if (backdrop.id === "authModal" && !this.currentUser) return;
          backdrop.classList.remove("open");
        }
      });
    });

    ["affMode", "affInputVal", "affDownPct", "affYears"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => this.calcAffordability());
      document.getElementById(id)?.addEventListener("change", () => this.calcAffordability());
    });

    document.getElementById("affShowMatchesBtn")?.addEventListener("click", () => {
      const budget = this.calcAffordability();
      const range = document.getElementById("maxPriceRange");
      if (range) {
        range.value = Math.min(Number(range.max), Math.max(Number(range.min), Math.round(budget)));
        this.updateMaxPriceLabel();
      }
      document.getElementById("affordabilityModal")?.classList.remove("open");
      this.switchSection("properties");
    });

    document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const propertySelect = document.getElementById("bookingPropertySelect");
      const selectedProperty = this.properties.find((p) => p.id === propertySelect?.value);
      const booking = {
        property: selectedProperty ? this.getPropertyTitle(selectedProperty) : propertySelect?.value || "",
        name: document.getElementById("bookingName").value.trim(),
        phone: document.getElementById("bookingPhone").value.trim(),
        type: document.getElementById("bookingType").value,
        date: document.getElementById("bookingDate").value,
        pref: document.getElementById("bookingContactPref").value
      };
      this.bookings.unshift(booking);
      localStorage.setItem("sakina_bookings", JSON.stringify(this.bookings));
      this.renderBookings();
      document.getElementById("bookingModal")?.classList.remove("open");
      e.target.reset();
      this.speakLocalized(
        `تمام يا ${booking.name}، حجزنا لك ${booking.type} بنجاح!`,
        `All set, ${booking.name}! Your viewing is booked.`
      );
    });
  }

  renderBookings() {
    const box = document.getElementById("bookingsList");
    if (!box) return;
    if (!this.bookings.length) {
      box.innerHTML = `<p class="muted">لا توجد مواعيد محجوزة حالياً.</p>`;
      return;
    }
    box.innerHTML = this.bookings.map((b) => `
      <div class="booking-item">
        <div>
          <strong>${b.property}</strong> — <span>${b.type}</span>
          <div class="muted">${b.name} • ${b.phone} • ${b.pref}</div>
        </div>
        <span>${b.date}</span>
      </div>
    `).join("");
  }

  bindChat() {
    const widget = document.getElementById("chatWidget");
    const avatar = document.getElementById("robotAvatarBtn");
    const closeChat = document.getElementById("closeChatBtn");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");

    avatar?.addEventListener("click", () => {
      const isOpen = widget?.classList.toggle("open");
      widget?.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen) {
        this.pushChatMsg("bot", "أهلاً بيك يا فندم! اسألني عن العقارات المتاحة، أو القسط، أو حجز معاينة.");
      }
    });

    closeChat?.addEventListener("click", () => {
      widget?.classList.remove("open");
      widget?.setAttribute("aria-hidden", "true");
    });

    document.querySelectorAll(".chat-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.getAttribute("data-quick");
        this.handleChatQuestion(q);
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = "";
      this.handleChatQuestion(q);
    });
  }

  pushChatMsg(sender, text) {
    const box = document.getElementById("chatMessages");
    if (!box) return;
    const div = document.createElement("div");
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  handleChatQuestion(q) {
    this.pushChatMsg("user", q);
    const english = this.isEnglish();
    const query = q.toLowerCase();
    let reply = english
      ? "You can browse the listings, use a calculator, or book a viewing."
      : "تقدر تتفرج على العقارات، تستخدم الحاسبات، أو تحجز معاينة.";

    if (english
      ? /\b(property|properties|home|homes|listing|available)\b/.test(query)
      : query.includes("عقار") || query.includes("متاح")) {
      const names = this.properties.slice(0, 3)
        .map((property) => `${this.getPropertyTitle(property)} (${this.formatPrice(property.price)})`)
        .join(english ? ", " : "، ");
      reply = english
        ? `Here are a few places you can check out: ${names}.`
        : `دي شوية وحدات متاحة دلوقتي: ${names}.`;
    } else if (english
      ? /\b(payment|installment|calculate|calculator|mortgage|monthly)\b/.test(query)
      : query.includes("قسط") || query.includes("حساب")) {
      reply = english
        ? "Head to the calculators and pick the payment calculator. You can work out the down payment and monthly or quarterly payments."
        : "افتح قسم الحاسبات واختار حاسبة الأقساط. هتقدر تحسب المقدم والقسط الشهري أو الربع سنوي بسهولة.";
    } else if (english
      ? /\b(viewing|book|appointment|tour)\b/.test(query)
      : query.includes("معاينة") || query.includes("حجز")) {
      reply = english
        ? "Tap Book a Free Viewing, then choose an in-person visit or a phone consultation."
        : "دوس على زرار حجز معاينة مجانية، واختار معاينة ميدانية أو استشارة تليفونية.";
    }

    this.pushChatMsg("bot", reply);
    window.SakinaRobot.speak(reply);
  }
}

window.SakinaApp = new SakinaApp();