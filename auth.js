(() => {
  "use strict";

  const STORAGE_KEY = "takaworks-preview-v1";
  const mode = document.body.dataset.authMode || "login";
  let language = "bn";

  const strings = {
    bn: {
      brandTagline: "কাজের মাধ্যমে আয়",
      trustedMarketplace: "বিশ্বাসযোগ্য কাজের মার্কেটপ্লেস",
      promiseTitle: "ক্লিক নয়—দক্ষতাকে আয়ে রূপান্তর করুন।",
      promiseText: "বাংলাদেশ থেকে বিশ্বের যেকোনো প্রান্তের ক্লায়েন্টের সঙ্গে স্বচ্ছ, ক্লায়েন্ট-ফান্ডেড কাজে যুক্ত হোন।",
      principleOne: "ফ্রি প্রোফাইল",
      principleTwo: "বাস্তব কাজ",
      principleThree: "স্বচ্ছ ফি",
      welcomeBackKicker: "ফিরে আসুন",
      startKicker: "ফ্রি শুরু করুন",
      loginTitle: "আপনার ওয়ার্কস্পেসে ফিরে আসুন",
      registerTitle: "আপনার কাজের প্রোফাইল তৈরি করুন",
      loginIntro: "কাজ, প্রস্তাব এবং অনুমোদিত আয়ের হিসাব দেখতে সাইন ইন করুন।",
      registerIntro: "কাজ খোঁজা ও প্রস্তাব পাঠানো ফ্রি। আয় আসে অনুমোদিত, ক্লায়েন্ট-ফান্ডেড কাজ থেকে।",
      nameLabel: "পূর্ণ নাম",
      namePlaceholder: "আপনার নাম",
      emailLabel: "ইমেইল",
      emailPlaceholder: "name@example.com",
      passwordLabel: "পাসওয়ার্ড",
      passwordPlaceholder: "আপনার পাসওয়ার্ড",
      passwordCreatePlaceholder: "কমপক্ষে ৮ অক্ষর",
      rememberMe: "এই ডিভাইস মনে রাখুন",
      needAccount: "অ্যাকাউন্ট তৈরি করুন",
      loginButton: "সাইন ইন করুন",
      registerButton: "ফ্রি অ্যাকাউন্ট তৈরি করুন",
      previewDivider: "প্রিভিউ ব্যবহার করছেন?",
      previewNote: "এটি একটি ব্রাউজার প্রিভিউ। কোনো পাসওয়ার্ড সংরক্ষণ বা বাস্তব অ্যাকাউন্টে সাইন ইন করা হয় না।",
      newHere: "নতুন এখানে?",
      createAccount: "ফ্রি অ্যাকাউন্ট তৈরি করুন",
      haveAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে?",
      loginLink: "সাইন ইন করুন",
      backToPreview: "প্রিভিউতে ফিরে যান",
      emailError: "সঠিক একটি ইমেইল দিন।",
      passwordError: "প্রিভিউ চালিয়ে যেতে কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন।",
      termsError: "চালিয়ে যেতে নিয়মে সম্মতি দিন।"
    },
    en: {
      brandTagline: "Work that pays",
      trustedMarketplace: "Trusted work marketplace",
      promiseTitle: "Turn skills into income — not clicks.",
      promiseText: "Connect from Bangladesh or anywhere in the world through transparent, client-funded work.",
      principleOne: "Free profile",
      principleTwo: "Meaningful work",
      principleThree: "Transparent fees",
      welcomeBackKicker: "Welcome back",
      startKicker: "Start for free",
      loginTitle: "Return to your workspace",
      registerTitle: "Create your work profile",
      loginIntro: "Sign in to see work, proposals, and approved earnings.",
      registerIntro: "Finding work and sending proposals is free. Income comes from approved, client-funded work.",
      nameLabel: "Full name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "name@example.com",
      passwordLabel: "Password",
      passwordPlaceholder: "Your password",
      passwordCreatePlaceholder: "At least 8 characters",
      rememberMe: "Remember this device",
      needAccount: "Create an account",
      loginButton: "Sign in",
      registerButton: "Create free account",
      previewDivider: "Using the preview?",
      previewNote: "This is a browser preview. No password is stored and no real account is signed in.",
      newHere: "New here?",
      createAccount: "Create a free account",
      haveAccount: "Already have an account?",
      loginLink: "Sign in",
      backToPreview: "Back to preview",
      emailError: "Enter a valid email address.",
      passwordError: "Use at least 8 characters to continue in the preview.",
      termsError: "Accept the rules to continue."
    }
  };

  function getSavedLanguage() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return saved.language === "en" ? "en" : "bn";
    } catch (_) {
      return "bn";
    }
  }

  function translate() {
    document.documentElement.lang = language;
    document.title = language === "bn"
      ? `TakaWorks — ${mode === "login" ? "সাইন ইন" : "অ্যাকাউন্ট তৈরি করুন"}`
      : `TakaWorks — ${mode === "login" ? "Sign in" : "Create account"}`;
    document.querySelectorAll("[data-auth-i18n]").forEach((node) => {
      node.textContent = strings[language][node.dataset.authI18n] || node.dataset.authI18n;
    });
    document.querySelectorAll("[data-auth-placeholder]").forEach((node) => {
      node.placeholder = strings[language][node.dataset.authPlaceholder] || "";
    });
    document.getElementById("authLanguageToggle").textContent = language === "bn" ? "বাংলা / EN" : "EN / বাংলা";
  }

  function writePreviewIdentity({ name, email }) {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const existingProfile = stored.profile || {};
      const preview = {
        ...stored,
        language,
        profile: {
          ...existingProfile,
          ...(name ? { name } : {}),
          ...(email ? { email } : {})
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preview));
    } catch (_) {
      // The dashboard can still be explored if browser storage is unavailable.
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("authError");
    const emailInput = form.elements.namedItem("email");
    const passwordInput = form.elements.namedItem("password");
    const nameInput = form.elements.namedItem("name");
    const email = String(emailInput && emailInput.value || "").trim();
    const password = String(passwordInput && passwordInput.value || "");
    const name = String(nameInput && nameInput.value || "").trim();
    error.textContent = "";

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      error.textContent = strings[language].emailError;
      if (emailInput) emailInput.focus();
      return;
    }
    if (password.length < 8) {
      error.textContent = strings[language].passwordError;
      if (passwordInput) passwordInput.focus();
      return;
    }
    if (mode === "register" && (!name || !form.querySelector("#terms").checked)) {
      error.textContent = !name ? strings[language].nameLabel : strings[language].termsError;
      return;
    }

    writePreviewIdentity({ name, email });
    window.location.href = "index.html?notice=meaningful-work";
  }

  language = getSavedLanguage();
  translate();
  document.getElementById("authLanguageToggle").addEventListener("click", () => {
    language = language === "bn" ? "en" : "bn";
    translate();
  });
  document.getElementById("authForm").addEventListener("submit", onSubmit);
})();
