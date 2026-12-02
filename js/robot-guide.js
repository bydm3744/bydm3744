class SakinaRobotGuide {
  constructor() {
    this.bubbleText = document.getElementById("robotSpeechText");
    this.avatarBtn = document.getElementById("robotAvatarBtn");
    this.speakCurrentBtn = document.getElementById("robotSpeakCurrentBtn");
    this.lastText = "";
    this.voiceEnabled = false;
    this.language = document.documentElement.lang === "en" ? "en" : "ar";
    this.selectedVoiceName = "";
    this.availableVoices = [];
    this.hamidMuted = false;
    this.hamidAudio = null;
    this.hamidConfig = {
      apiKey: "",
      voiceId: ""
    };
    this.voiceConfig = {
      rate: 0.82,
      pitch: 1.0,
      volume: 1,
      defaultVoiceIndex: { ar: 1, en: 0 },
      preferredVoices: {
        ar: [
          "Microsoft Salma Online (Natural) - Arabic (Egypt)",
          "Microsoft Hoda Online (Natural) - Arabic (Egypt)",
          "Microsoft Hoda",
          "Microsoft Naayf",
          "Hoda",
          "Google العربية",
          "Google Arabic"
        ],
        en: [
          "Microsoft Aria Online (Natural) - English (United States)",
          "Microsoft Jenny Online (Natural) - English (United States)",
          "Google US English",
          "Samantha",
          "Microsoft Zira"
        ]
      }
    };

    this.stageGuides = {
      ar: {
        home: "أهلاً بك في سكينة. تستطيع تصفح العقارات، وحساب الميزانية، ومقارنة الوحدات، وحجز معاينة بسهولة.",
        properties: "من هنا يمكنك البحث باسم العقار أو المنطقة، ثم تصفية النتائج حسب النوع والسعر والمساحة. افتح أي وحدة للاطلاع على الغرف وإضافتها إلى المفضلة أو المقارنة.",
        favorites: "ستجد هنا العقارات التي أضفتها إلى المفضلة، ويمكنك الرجوع إليها ومقارنتها في أي وقت.",
        map: "هذه خريطة العقارات التفاعلية. يمكنك تصفية الوحدات حسب النوع، وتقريب الخريطة، والضغط على أي علامة لعرض تفاصيل العقار.",
        calculators: "تتوفر هنا حاسبات الأقساط، وعائد الإيجار، وتكلفة التشطيب، ومقارنة الإيجار بالتمليك.",
        guide: "من هذا القسم تتعرف على أقسام الموقع وأدواته وطريقة استخدامها.",
        database: "يمكنك إدارة بيانات العقارات من هنا: إضافة إعلان، وتعديل إعلان، وحذفه، أو استيراد البيانات وتصديرها.",
        "calc-installment": "أدخل سعر الوحدة، ونسبة المقدم، ومدة التقسيط. سيظهر لك القسط وجدول السداد، ويمكنك مشاركته عبر واتساب.",
        "calc-roi": "أدخل سعر الشراء، والإيجار الشهري، والمصاريف السنوية؛ لتحصل على تقدير صافي العائد المتوقع.",
        "calc-finishing": "اختر مساحة الوحدة، ومستوى التشطيب، والإضافات المطلوبة؛ وسنحسب لك التكلفة الإجمالية.",
        "calc-rentVsBuy": "قارن الإيجار بالتمليك وفق المقدم، والقسط الشهري، ومدة السداد.",
        "modal-affordability": "اختر إذا كنت تريد الحساب حسب الميزانية أو القسط الشهري، وسنعرض لك الوحدات المناسبة.",
        "modal-booking": "اختر العقار، وأدخل اسمك ورقم هاتفك، وحدد نوع المعاينة والموعد المناسب، ثم أكد الحجز.",
        "modal-compare": "يمكنك هنا مقارنة الوحدات المختارة من حيث السعر والموقع والمساحة وعدد الغرف وموعد التسليم.",
        "modal-property": "اطلع على تفاصيل الوحدة، وانتقل بين الغرف، وشغل الجولة الداخلية."
      },
      en: {
        home: "Hey, welcome to Sakina! Browse homes, figure out your budget, compare places, or book a viewing.",
        properties: "Search by name or neighborhood, then filter by type, price, or size. Open a listing to check out the rooms and save it to favorites or your comparison.",
        favorites: "Here are the places you saved. Come back anytime to check them out or compare them.",
        map: "Here's the property map. Filter by type, zoom in, and tap a pin to check out a listing.",
        calculators: "Use these tools to work out payments, rental returns, renovation costs, or whether renting or buying makes more sense.",
        guide: "Need a hand? This section walks you through the site's features and tools.",
        database: "Manage your listings here: add one, edit it, delete it, or import and export your data.",
        "calc-installment": "Enter the home price, down payment, and payment term to see your plan. You can share it on WhatsApp, too.",
        "calc-roi": "Add the purchase price, monthly rent, and yearly expenses to get an estimate of your rental return.",
        "calc-finishing": "Pick the home size, finish level, and any extras you want. We'll work out the total cost.",
        "calc-rentVsBuy": "See how renting stacks up against buying, based on your down payment, monthly payments, and loan term.",
        "modal-affordability": "Choose whether to start with your budget or monthly payment, and we'll show you homes that fit.",
        "modal-booking": "Pick a property, add your name and phone number, choose a viewing time, then confirm your booking.",
        "modal-compare": "Compare your picks by price, location, size, rooms, and move-in date.",
        "modal-property": "Check out the property details, look through the rooms, and start the inside tour."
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
    this.playHamidSpeech(text);
    this.avatarBtn?.classList.remove("speaking");
  }

  speakWithBrowser(text) {
    if (!("speechSynthesis" in window) || !text?.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(this.prepareText(text));
    utterance.lang = this.language === "en" ? "en-US" : "ar-EG";
    utterance.rate = this.voiceConfig.rate;
    utterance.pitch = this.voiceConfig.pitch;
    utterance.volume = this.voiceConfig.volume;
    const voice = this.pickVoice();
    if (voice) utterance.voice = voice;
    utterance.onstart = () => this.avatarBtn?.classList.add("speaking");
    utterance.onend = () => this.avatarBtn?.classList.remove("speaking");
    utterance.onerror = () => this.avatarBtn?.classList.remove("speaking");
    window.speechSynthesis.speak(utterance);
  }

  async playHamidSpeech(text) {
    if (this.hamidMuted || !text?.trim()) return;
    if (!this.hamidConfig.apiKey || !this.hamidConfig.voiceId) {
      this.speakWithBrowser(text);
      return;
    }

    if (this.hamidAudio) {
      this.hamidAudio.pause();
      this.hamidAudio.currentTime = 0;
    }

    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${this.hamidConfig.voiceId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "xi-api-key": this.hamidConfig.apiKey
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_multilingual_v2",
            voice_settings: {
              stability: 0.6,
              similarity_boost: 0.75
            }
          })
        }
      );
      if (!response.ok) throw new Error("فشل توليد صوت Hamid");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      this.hamidAudio = new Audio(url);
      this.avatarBtn?.classList.add("speaking");
      this.hamidAudio.onended = () => this.avatarBtn?.classList.remove("speaking");
      await this.hamidAudio.play();
    } catch (error) {
      this.avatarBtn?.classList.remove("speaking");
      console.error(error);
      this.speakWithBrowser(text);
    }
  }

  setHamidConfig(apiKey, voiceId) {
    this.hamidConfig.apiKey = String(apiKey || "").trim();
    this.hamidConfig.voiceId = String(voiceId || "").trim();
  }

  toggleMute() {
    this.hamidMuted = !this.hamidMuted;
    if (this.hamidMuted) {
      if (this.hamidAudio) this.hamidAudio.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
    this.avatarBtn?.classList.remove("speaking");
    return this.hamidMuted;
  }

  prepareText(rawText) {
    const text = String(rawText || "")
      .replace(/[\u{1F300}-\u{1FAFF}#*•~_]/gu, " ")
      .replace(/تشطيب\s+سوبر\s+لوكس/g, "تشطيب سوبر لوكس")
      .replace(/مساعد\s+سكينة/g, "سكينة")
      .replace(/الربوت/g, "المساعد");
    const spokenText = this.language === "en"
      ? text
        .replace(/ج\.م/g, " Egyptian pounds ")
        .replace(/ر\.س/g, " Saudi riyals ")
        .replace(/د\.إ/g, " UAE dirhams ")
        .replace(/\$/g, " US dollars ")
        .replace(/\bEGP\b/gi, "Egyptian pounds")
        .replace(/م²|م2|m²/gi, " square meters ")
        .replace(/sq\s*ft/gi, " square feet ")
        .replace(/،/g, ", ")
      : text
        .replace(/م²|م2|m²/gi, " متر مربع ")
        .replace(/sq\s*ft/gi, " قدم مربع ")
        .replace(/ج\.م/g, " جنيه مصري ")
        .replace(/ر\.س/g, " ريال سعودي ")
        .replace(/د\.إ/g, " درهم إماراتي ")
        .replace(/\$/g, " دولار أمريكي ")
        .replace(/\bEGP\b/gi, " جنيه مصري ")
        .replace(/،/g, "، ");
    return spokenText
      .replace(/\s+([،,])/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices?.length) return null;
    this.availableVoices = voices;
    const language = this.language === "en" ? "en" : "ar";
    if (this.selectedVoiceName) {
      const selected = voices.find((voice) => voice.name === this.selectedVoiceName);
      if (selected && selected.lang.toLowerCase().startsWith(language)) return selected;
    }
    const preferredNames = this.voiceConfig.preferredVoices[language]
      .map((name) => name.toLowerCase());
    const languagePrefix = language === "en" ? "en" : "ar";
    const regionalLanguage = language === "en" ? "en-us" : "ar-eg";
    const matchingVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(languagePrefix)
    );
    const naturalPreferredNames = preferredNames.filter((name) =>
      /natural|online|neural/.test(name)
    );
    const naturalVoices = matchingVoices.filter((voice) =>
      /natural|online|neural/i.test(voice.name)
    );
    if (naturalVoices.length) {
      const defaultIndex = this.voiceConfig.defaultVoiceIndex[language];
      return naturalVoices[Math.min(defaultIndex, naturalVoices.length - 1)];
    }

    const preferredNaturalVoice = matchingVoices.find((voice) =>
      naturalPreferredNames.some((name) => voice.name.toLowerCase().includes(name))
    );
    if (preferredNaturalVoice) return preferredNaturalVoice;

    const naturalVoice = matchingVoices.find((voice) =>
      /natural|online|neural/i.test(voice.name)
    );
    if (naturalVoice) return naturalVoice;

    const preferredVoice = matchingVoices.find((voice) =>
      preferredNames.some((name) => voice.name.toLowerCase().includes(name))
    );
    if (preferredVoice) return preferredVoice;

    return matchingVoices.find((voice) =>
      voice.lang.toLowerCase() === regionalLanguage
    ) || matchingVoices[0] || null;
  }

  stopSpeech() {
    this.voiceEnabled = false;
    window.speechSynthesis?.cancel();
    this.avatarBtn?.classList.remove("speaking");
  }

  cycleVoice() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const language = this.language === "en" ? "en" : "ar";
    const matchingVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith(language)
    );
    if (!matchingVoices.length) {
      this.lastText && this.speak(this.lastText);
      return;
    }

    const naturalVoices = matchingVoices.filter((voice) =>
      /natural|online|neural|premium|enhanced/i.test(voice.name)
    );
    const options = naturalVoices.length ? naturalVoices : matchingVoices;
    const currentIndex = options.findIndex((voice) => voice.name === this.selectedVoiceName);
    const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % options.length : 0;
    this.selectedVoiceName = options[nextIndex].name;

    const voiceLabel = options[nextIndex].name.replace(/\s*\(.*?\)\s*/g, " ").trim();
    if (this.bubbleText) {
      this.bubbleText.textContent = this.language === "en"
        ? `Voice changed to ${voiceLabel}`
        : `تم اختيار الصوت الطبيعي: ${voiceLabel}`;
    }
  }

  announceStage(stageKey, customText = "") {
    const message = customText || this.stageGuides[this.language]?.[stageKey];
    if (!message) return;
    this.speak(message);
  }

  welcomeVoice() {
    this.speak(this.language === "en"
      ? "Hey, welcome to Sakina! I can help you find a place, compare your options, work out the costs, or book a viewing."
      : "أهلاً بك في سكينة. يمكنني مساعدتك في البحث عن عقار مناسب، ومقارنة الوحدات، وحساب التكلفة، أو حجز معاينة.");
  }

  setLanguage(language) {
    this.language = language === "en" ? "en" : "ar";
    this.selectedVoiceName = "";
  }

  bindEvents() {
    const muteBtn = document.getElementById("hamidMuteBtn");
    muteBtn?.addEventListener("click", () => {
      const muted = this.toggleMute();
      muteBtn.textContent = muted ? "🔇" : "🔊";
      muteBtn.title = muted ? "تشغيل صوت Hamid" : "كتم صوت Hamid";
    });
  }
}

window.SakinaRobot = new SakinaRobotGuide();
