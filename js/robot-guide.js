class SakinaRobotGuide {
  constructor() {
    this.bubbleText = document.getElementById("robotSpeechText");
    this.avatarBtn = document.getElementById("robotAvatarBtn");
    this.speakCurrentBtn = document.getElementById("robotSpeakCurrentBtn");
    this.voiceBtn = document.getElementById("robotVoiceBtn");
    this.stopVoiceBtn = document.getElementById("robotStopVoiceBtn");
    this.lastText = "";
    this.language = document.documentElement.lang === "en" ? "en" : "ar";
    this.voiceConfig = {
      rate: 0.88,
      pitch: 0.96,
      volume: 1,
      preferredVoices: [
        "Microsoft Salma Online (Natural) - Arabic (Egypt)",
        "Microsoft Hoda",
        "Microsoft Naayf",
        "Google العربية",
        "ar-EG",
        "ar-SA",
        "ar"
      ]
    };

    this.stageGuides = {
      ar: {
        home: "أهلا بك في الصفحة الرئيسية. يمكنك استعراض العقارات، وحساب الميزانية، ومقارنة الوحدات، أو حجز معاينة.",
        properties: "من هنا يمكنك البحث عن العقار بالاسم أو المنطقة، وتحديد النوع والسعر والمساحة. افتح أي وحدة لمشاهدة غرفها وإضافة العقار للمفضلة والمقارنة.",
        favorites: "هنا ستجد جميع العقارات التي أضفتها إلى المفضلة؛ يمكنك الرجوع إليها ومقارنتها متى شئت.",
        map: "هذه خريطة العقارات التفاعلية. يمكنك تصفية الوحدات حسب النوع وتكبير الخريطة، ثم الضغط على أي موقع لعرض تفاصيله.",
        calculators: "هنا توجد حاسبة الأقساط، وعائد الإيجار، وتكلفة التشطيب والفرش، ومقارنة الإيجار بالتمليك.",
        guide: "ستجد في هذا القسم شرحا لكيفية استخدام أقسام الموقع وأدواته.",
        database: "من هنا يمكن إدارة بيانات العقارات، وإضافة الإعلانات وتعديلها وحذفها واستيرادها أو تصديرها.",
        "calc-installment": "أدخل سعر الوحدة والمقدم ومدة التقسيط، وستظهر لك الخطة وجدول الأقساط ويمكنك إرسالها عبر واتساب.",
        "calc-roi": "أدخل سعر الشراء والإيجار الشهري والمصاريف السنوية لمعرفة صافي العائد المتوقع.",
        "calc-finishing": "اختر مساحة الوحدة ومستوى التشطيب والإضافات، وسنحسب لك التكلفة الإجمالية.",
        "calc-rentVsBuy": "يمكنك هنا مقارنة تكلفة الإيجار ببدء التمليك من خلال مقدم الأقساط ومدة السداد.",
        "modal-affordability": "اختر طريقة الحساب بالميزانية أو بالقسط الشهري، وسنعرض لك الوحدات المناسبة.",
        "modal-booking": "اختر العقار، وأدخل اسمك ورقمك، وحدد نوع المعاينة والموعد المناسب ثم أكد الحجز.",
        "modal-compare": "قارن الوحدات المختارة من حيث السعر والموقع والمساحة والغرف وموعد التسليم.",
        "modal-property": "يمكنك استعراض تفاصيل الوحدة والتنقل بين الغرف وتشغيل الجولة الداخلية."
      },
      en: {
        home: "Welcome to the main page. Explore properties, calculate your budget, compare homes, or book a viewing.",
        properties: "Search by name or area, filter by property type, price, and size, then open a property to view its rooms or save it for comparison.",
        favorites: "Here are all the properties you have saved as favorites. You can review and compare them whenever you like.",
        map: "This is the interactive property map. Filter locations by type, enlarge the map, and select a pin to view property details.",
        calculators: "Use the installment calculator, rental return calculator, finishing cost estimator, or rent-versus-buy comparison.",
        guide: "This section explains how to use the website's tools and property services.",
        database: "Manage property records here: add, edit, delete, import, or export listings.",
        "calc-installment": "Enter the property price, down payment, and repayment period to see the payment plan and schedule.",
        "calc-roi": "Enter the purchase price, monthly rent, and annual expenses to estimate the expected rental return.",
        "calc-finishing": "Choose the unit area, finishing level, and optional extras to calculate the total finishing cost.",
        "calc-rentVsBuy": "Compare renting with buying based on the down payment, monthly installments, and repayment period.",
        "modal-affordability": "Choose whether to calculate from your total budget or monthly payment, then we will show suitable properties.",
        "modal-booking": "Select a property, enter your name and phone number, choose your preferred viewing, and confirm the booking.",
        "modal-compare": "Compare selected properties by price, location, area, number of rooms, and delivery date.",
        "modal-property": "View the property details, move between rooms, and start the interior room tour."
      }
    };

    this.bindEvents();
  }

  playChime(pitch = 1) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const base = 523.25 * (pitch > 1 ? 1.08 : pitch < 0.95 ? 0.88 : 1);
      osc.frequency.setValueAtTime(base, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(base * 1.5, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.21);
    } catch (_) {}
  }

  speak(text) {
    this.lastText = text;
    if (this.bubbleText) {
      this.bubbleText.textContent = text;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cleanText = this.prepareText(text);
      if (!cleanText) return;

      const utter = new SpeechSynthesisUtterance(cleanText);
      const matchingVoice = this.pickVoice();
      utter.lang = matchingVoice?.lang || (this.language === "en" ? "en-US" : "ar-EG");
      utter.rate = this.language === "en" ? 0.94 : this.voiceConfig.rate;
      utter.pitch = this.language === "en" ? 1 : this.voiceConfig.pitch;
      utter.volume = this.voiceConfig.volume;
      if (matchingVoice) utter.voice = matchingVoice;
      utter.onstart = () => this.avatarBtn?.classList.add("speaking");
      utter.onend = () => this.avatarBtn?.classList.remove("speaking");
      utter.onerror = () => this.avatarBtn?.classList.remove("speaking");
      window.speechSynthesis.speak(utter);
    }
  }

  prepareText(rawText) {
    return String(rawText || "")
      .replace(/[\u{1F300}-\u{1FAFF}#*•~_]/gu, " ")
      .replace(/\bم²\b/g, " متر مربع ")
      .replace(/\bم2\b/g, " متر مربع ")
      .replace(/\bج\.م\b/g, " جنيه مصري ")
      .replace(/\bر\.س\b/g, " ريال سعودي ")
      .replace(/\bد\.إ\b/g, " درهم إماراتي ")
      .replace(/\bتشطيب\s+سوبر\s+لوكس\b/g, "تشطيب سوبر لوكس")
      .replace(/،/g, "، ")
      .replace(/\s+/g, " ")
      .trim();
  }

  pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices?.length) return null;

    if (this.language === "ar") {
      for (const target of this.voiceConfig.preferredVoices) {
        const voice = voices.find((item) => {
          const name = item.name.toLowerCase();
          const lang = item.lang.toLowerCase();
          return name.includes(target.toLowerCase()) || lang.includes(target.toLowerCase());
        });
        if (voice) return voice;
      }
      return voices.find((voice) => voice.lang.toLowerCase().startsWith("ar")) || null;
    }

    const englishVoice = voices.find((voice) => {
      const name = voice.name.toLowerCase();
      return voice.lang.toLowerCase().startsWith("en") &&
        (name.includes("natural") || name.includes("zira") || name.includes("samantha") || name.includes("google"));
    });
    return englishVoice || voices.find((voice) => voice.lang.toLowerCase().startsWith("en")) || null;
  }

  stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    this.avatarBtn?.classList.remove("speaking");
  }

  announceStage(stageKey, customText = "") {
    const message = customText || this.stageGuides[this.language]?.[stageKey];
    if (!message) return;
    this.speak(message);
  }

  welcomeVoice() {
    this.speak(this.language === "en"
      ? "Welcome to Sakina. I will guide you through properties, calculators, maps, comparisons, and viewing bookings."
      : "أهلا بك في سكينة. سأساعدك في تصفح العقارات وحساب الأسعار ومقارنة الوحدات وحجز المعاينة.");
  }

  setLanguage(language) {
    this.language = language === "en" ? "en" : "ar";
  }

  bindEvents() {
    this.speakCurrentBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (this.lastText) {
        this.speak(this.lastText);
      } else {
        this.welcomeVoice();
      }
    });
    this.stopVoiceBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.stopSpeech();
    });
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => this.pickVoice();
    }
  }
}

window.SakinaRobot = new SakinaRobotGuide();
