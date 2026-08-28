(() => {
  "use strict";

  /**
   * TakaWorks browser preview
   * -------------------------
   * This is intentionally a local, non-financial prototype. It lets a user
   * exercise marketplace and payout-request UX without ever attempting to
   * create money, call a payment processor, or write a wallet from the browser.
   * The production hand-off is documented in docs/LAUNCH_CHECKLIST.md.
   */

  const STORAGE_KEY = "takaworks-preview-v1";
  const BDT_RATE = 117.22;
  const ROUTES = ["overview", "marketplace", "wallet", "profile"];

  const translations = {
    bn: {
      brandTagline: "কাজের মাধ্যমে আয়",
      navOverview: "ওভারভিউ",
      navMarketplace: "কাজ খুঁজুন",
      navWallet: "ওয়ালেট",
      navProfile: "প্রোফাইল",
      freelancerLabel: "ফ্রিল্যান্সার",
      workspace: "ওয়ার্কস্পেস",
      clientModeKicker: "ক্লায়েন্ট মোড",
      clientModeTitle: "কাজ পোস্ট করে দ্রুত সঠিক মানুষ খুঁজুন।",
      clientModeText: "অনুমোদিত কাজেই কেবল স্বচ্ছ সার্ভিস ফি প্রযোজ্য।",
      postAProject: "কাজ পোস্ট করুন",
      safeEarning: "নিরাপদ আয়",
      safeEarningSub: "নীতি ও সহায়তা",
      previewNotice: "প্রিভিউ ওয়ার্কস্পেস — এই ডিভাইসেই নমুনা তথ্য সংরক্ষিত থাকে।",
      viewLaunchPlan: "লাইভ করার পরিকল্পনা",
      availability: "কাজের জন্য উন্মুক্ত",
      greeting: "সুপ্রভাত,",
      overviewDescription: "আপনার দক্ষতা দিয়ে বাস্তব, ক্লায়েন্ট-ফান্ডেড কাজে আয় করুন।",
      postWork: "কাজ পোস্ট করুন",
      findWork: "কাজ খুঁজুন",
      availableToWithdraw: "উত্তোলনের জন্য প্রস্তুত",
      thisWeek: "এই সপ্তাহে",
      requestPayout: "পেআউট নিন",
      inReview: "রিভিউতে আছে",
      awaitingApproval: "ক্লায়েন্টের অনুমোদনের অপেক্ষায়",
      completedProjects: "সম্পন্ন প্রজেক্ট",
      allTime: "সর্বমোট",
      profileStrength: "প্রোফাইল শক্তি",
      matchedForYou: "আপনার জন্য বাছাই করা",
      recommendedWork: "প্রস্তাবিত কাজ",
      seeAll: "সব দেখুন",
      thisMonth: "এই মাসে",
      earningMomentum: "আয়ের গতি",
      earnedThisMonth: "এই মাসে আয়",
      momentumInsight: "গত মাসের চেয়ে 18% এগিয়ে আছেন। চালিয়ে যান!",
      inProgress: "চলমান",
      yourActiveWork: "আপনার সক্রিয় কাজ",
      manage: "ম্যানেজ করুন",
      trustedFlow: "নিরাপদ লেনদেন",
      earnWithConfidence: "আত্মবিশ্বাসের সাথে আয় করুন",
      stepOneTitle: "বাস্তব কাজ বেছে নিন",
      stepOneText: "ক্লায়েন্টের বাজেট ও স্কোপ আগে দেখুন।",
      stepTwoTitle: "অনুমোদনের জন্য জমা দিন",
      stepTwoText: "মাইলস্টোনভিত্তিক কাজের প্রমাণ রাখুন।",
      stepThreeTitle: "অনুমোদনের পর পেআউট",
      stepThreeText: "ভেরিফায়েড পদ্ধতিতে অর্থ নিন।",
      readSafety: "নিরাপদ আয়ের নিয়ম দেখুন",
      clientFunded: "ক্লায়েন্ট-ফান্ডেড সুযোগ",
      marketplaceTitle: "আপনার দক্ষতার সাথে মানানসই কাজ",
      marketplaceDescription: "আবেদন করার আগে বাজেট, সময়সীমা ও প্রত্যাশা পরিষ্কারভাবে দেখুন।",
      searchPlaceholder: "কাজ, দক্ষতা বা ক্যাটাগরি খুঁজুন",
      filters: "ফিল্টার",
      allWork: "সব কাজ",
      research: "রিসার্চ",
      design: "ডিজাইন",
      writing: "লেখালেখি",
      support: "সাপোর্ট",
      matchingOpportunities: "টি মানানসই সুযোগ পাওয়া গেছে",
      sortNewest: "নতুন আগে",
      sortOldest: "পুরোনো আগে",
      emptyTaskTitle: "কোনো কাজ পাওয়া যায়নি",
      emptyTaskText: "অন্য শব্দ দিয়ে খুঁজুন বা সব ক্যাটাগরি দেখুন।",
      clearFilters: "ফিল্টার পরিষ্কার করুন",
      verifiedLedger: "স্বচ্ছ ওয়ালেট",
      walletTitle: "আয় ও পেআউট",
      walletDescription: "কাজ অনুমোদিত হওয়ার পরেই অর্থ উত্তোলনের জন্য প্রস্তুত হয়।",
      availableBalance: "উপলব্ধ ব্যালেন্স",
      kycReady: "পরিচয় যাচাই সম্পন্ন",
      payoutProtection: "পেআউট সুরক্ষা চালু",
      releaseAfterApproval: "অনুমোদনের পর রিলিজ হবে",
      nextPayout: "পরবর্তী পেআউট",
      onRequest: "অনুরোধ করলে",
      standardReview: "১–৩ কার্যদিবসের রিভিউ",
      payoutMethod: "পেআউট পদ্ধতি",
      changeInProfile: "প্রোফাইল থেকে পরিবর্তন করুন",
      walletHistory: "ওয়ালেট হিস্ট্রি",
      recentActivity: "সাম্প্রতিক লেনদেন",
      downloadStatement: "স্টেটমেন্ট ডাউনলোড",
      transaction: "লেনদেন",
      date: "তারিখ",
      status: "অবস্থা",
      amount: "পরিমাণ",
      ledgerNote: "লাইভ সংস্করণে প্রতিটি রেকর্ড সার্ভার-সুরক্ষিত লেজারে সংরক্ষিত হবে।",
      accountAndSafety: "অ্যাকাউন্ট ও সুরক্ষা",
      profileTitle: "আপনার প্রোফাইল",
      profileDescription: "একটি সম্পূর্ণ, ভেরিফায়েড প্রোফাইল কাজ পাওয়ার সম্ভাবনা বাড়ায়।",
      profileRole: "বাংলা কনটেন্ট ও রিসার্চ স্পেশালিস্ট",
      verified: "ভেরিফায়েড",
      editProfile: "প্রোফাইল সম্পাদনা",
      trustAndAccess: "বিশ্বাস ও অ্যাক্সেস",
      verificationTitle: "ভেরিফিকেশন",
      emailVerified: "ইমেইল ভেরিফায়েড",
      identityVerified: "পরিচয় ভেরিফায়েড",
      identityVerifiedNote: "পেআউটের জন্য প্রস্তুত",
      paymentMethodAdded: "পেআউট পদ্ধতি যোগ করা আছে",
      skillsAssessment: "স্কিল অ্যাসেসমেন্ট",
      skillsAssessmentNote: "বিশ্বাসযোগ্যতা বাড়াতে সম্পন্ন করুন",
      start: "শুরু করুন",
      safeByDesign: "নকশাগতভাবেই নিরাপদ",
      honestIncomeTitle: "সততার সাথে আয় করার নীতি",
      honestIncomeText: "TakaWorks-এ কাজ খোঁজা ফ্রি। আয় আসে ক্লায়েন্ট-ফান্ডেড কাজ শেষ করার মাধ্যমে—কোনো ডিপোজিট, স্পিন বা পে-টু-আনলক নয়।",
      safetyPointOne: "আগে থেকেই ফি ও পেআউট নিয়ম দেখানো হয়",
      safetyPointTwo: "কাজ অনুমোদনের আগে বিরোধ জানানো যায়",
      safetyPointThree: "পেআউটের আগে পরিচয় যাচাই প্রয়োজন",
      forPlatformOwner: "প্ল্যাটফর্ম পরিচালকের জন্য",
      sustainableRevenue: "টেকসই, স্বচ্ছ আয়ের মডেল",
      sustainableRevenueText: "ফ্রি সদস্যপদ রাখুন; শুধুমাত্র অনুমোদিত ক্লায়েন্ট পেমেন্টে 10% সার্ভিস ফি নিন। এতে কর্মী, ক্লায়েন্ট ও প্ল্যাটফর্ম—সবার স্বার্থ একই দিকে থাকে।",
      openOperatorPreview: "অপারেটর প্রিভিউ",
      demoControls: "প্রিভিউ কন্ট্রোল",
      tryTheFlow: "নিজে ফ্লোটি দেখুন",
      tryTheFlowText: "এখানকার তথ্য শুধু এই ব্রাউজারে থাকে; বাস্তব অর্থ বা পরিচয় তথ্য ব্যবহার করবেন না।",
      resetPreview: "প্রিভিউ রিসেট করুন",
      footerTrust: "ক্লায়েন্ট-ফান্ডেড কাজের জন্য স্বচ্ছ প্ল্যাটফর্ম",
      taskDetail: "কাজের বিস্তারিত",
      taskScope: "কাজের পরিধি",
      skillsNeeded: "যে দক্ষতাগুলো দরকার",
      applyNow: "আবেদন করুন",
      close: "বন্ধ করুন",
      budget: "বাজেট",
      delivery: "সময়সীমা",
      proposals: "প্রস্তাব",
      taskFunded: "বাজেট ক্লায়েন্ট দ্বারা ফান্ডেড হওয়ার পরই কাজ শুরু করুন।",
      proposalTitle: "আপনার প্রস্তাব পাঠান",
      proposalDescription: "সংক্ষেপে বলুন কেন আপনি এই কাজের জন্য উপযুক্ত। স্পষ্ট ডেলিভারেবল ও সময়সীমা দিন।",
      coverLetter: "কভার নোট",
      coverLetterPlaceholder: "আপনার পরিকল্পনা, সম্পর্কিত অভিজ্ঞতা এবং কী ডেলিভার করবেন তা লিখুন...",
      estimatedDelivery: "আনুমানিক ডেলিভারি",
      days: "দিন",
      proposalGuidance: "ক্লায়েন্টের বাজেট ও স্কোপের বাইরে কোনো ব্যক্তিগত যোগাযোগ বা অফ-প্ল্যাটফর্ম পেমেন্ট চাইবেন না।",
      submitProposal: "প্রস্তাব পাঠান",
      payoutTitle: "পেআউটের অনুরোধ করুন",
      payoutDescription: "ভেরিফায়েড অ্যাকাউন্টে অনুমোদিত ব্যালেন্স পাঠানোর জন্য অনুরোধ করুন।",
      chooseMethod: "পেআউট পদ্ধতি বেছে নিন",
      bKash: "bKash",
      wise: "Wise",
      bank: "ব্যাংক ট্রান্সফার",
      amountToWithdraw: "উত্তোলনের পরিমাণ",
      minimumPayout: "ন্যূনতম পেআউট $20.00",
      available: "উপলব্ধ",
      payoutAccount: "অ্যাকাউন্ট / নম্বর",
      payoutAccountPlaceholder: "নমুনা: 01XXXXXXXXX",
      processingFee: "পেআউট প্রসেসিং ফি",
      totalRequest: "মোট অনুরোধ",
      payoutPreviewNotice: "এটি প্রিভিউ: অনুরোধটি কেবল এই ব্রাউজারে রেকর্ড হবে; কোনো অর্থ পাঠানো হবে না। লাইভ অ্যাপে সার্ভার-সাইড KYC, ফ্রড চেক ও পেমেন্ট API দরকার।",
      reviewRequest: "অনুরোধ রিভিউ করুন",
      postTaskTitle: "একটি কাজ পোস্ট করুন",
      postTaskDescription: "পরিষ্কার স্কোপ ও বাস্তব বাজেট দিন, যাতে যোগ্য কর্মীরা আত্মবিশ্বাসের সঙ্গে আবেদন করতে পারেন।",
      taskTitleLabel: "কাজের শিরোনাম",
      taskTitlePlaceholder: "যেমন: বাংলা ল্যান্ডিং পেজ কপি রিভিউ",
      category: "ক্যাটাগরি",
      projectBudget: "প্রজেক্ট বাজেট",
      deadline: "সময়সীমা",
      taskDescriptionLabel: "কাজের বিবরণ",
      taskDescriptionPlaceholder: "কী ডেলিভারেবল, কার জন্য এবং সফলতার মানদণ্ড লিখুন...",
      transparentFee: "স্বচ্ছ ফি",
      platformFeeNotice: "কাজ অনুমোদিত ও অর্থ রিলিজ হলে শুধু তখনই 10% প্ল্যাটফর্ম সার্ভিস ফি প্রযোজ্য হবে। পোস্ট করা ফ্রি।",
      publishTask: "কাজ প্রকাশ করুন",
      editProfileTitle: "প্রোফাইল সম্পাদনা",
      editProfileDescription: "সঠিক তথ্য রাখুন, যাতে ক্লায়েন্টরা আপনাকে সহজে খুঁজে ও বিশ্বাস করতে পারেন।",
      fullName: "পূর্ণ নাম",
      professionalTitle: "পেশাগত পরিচয়",
      location: "লোকেশন",
      email: "ইমেইল",
      saveChanges: "পরিবর্তন সংরক্ষণ",
      notifications: "নোটিফিকেশন",
      noRealTransfer: "বাস্তব অর্থ স্থানান্তর হয়নি",
      applicationSent: "প্রস্তাব পাঠানো হয়েছে",
      taskPublished: "কাজ প্রকাশ করা হয়েছে",
      payoutRequested: "পেআউটের প্রিভিউ অনুরোধ রেকর্ড হয়েছে",
      viewMarketplace: "মার্কেটপ্লেস দেখুন",
      viewWallet: "ওয়ালেট দেখুন",
      done: "সম্পন্ন",
      taskApplied: "আবেদন করা হয়েছে",
      youPosted: "আপনি পোস্ট করেছেন",
      viewDetails: "বিস্তারিত",
      saveTask: "কাজটি সংরক্ষণ করুন",
      unsaveTask: "সংরক্ষণ বাতিল করুন",
      saved: "সংরক্ষিত",
      applicationAlreadySent: "এই কাজে আপনার প্রস্তাব ইতিমধ্যে পাঠানো হয়েছে।",
      profileSaved: "প্রোফাইলের পরিবর্তন সংরক্ষিত হয়েছে।",
      assessmentStarted: "স্কিল অ্যাসেসমেন্টের প্রিভিউ শুরু হয়েছে। লাইভ সংস্করণে এটি নিরাপদ অ্যাসেসমেন্ট ফ্লোতে যাবে।",
      resetDone: "প্রিভিউ তথ্য রিসেট করা হয়েছে।",
      filtersShown: "ক্যাটাগরি ফিল্টার দেখানো হচ্ছে।",
      filtersHidden: "ক্যাটাগরি ফিল্টার লুকানো হয়েছে।",
      requestValidation: "কমপক্ষে $20 এবং উপলব্ধ ব্যালেন্সের মধ্যে একটি পরিমাণ দিন।",
      proposalValidation: "কমপক্ষে 20 অক্ষরের একটি স্পষ্ট কভার নোট লিখুন।",
      postValidation: "শিরোনাম, বাস্তব বাজেট ও কাজের বিবরণ দিন।",
      fieldRequired: "এই তথ্যটি প্রয়োজন।",
      client: "ক্লায়েন্ট",
      submitted: "জমা দেওয়া হয়েছে",
      approved: "অনুমোদিত",
      processing: "প্রসেসিং",
      pending: "অপেক্ষমাণ",
      sent: "পাঠানো হয়েছে",
      project: "প্রজেক্ট",
      active: "চলমান",
      daysLeft: "দিন বাকি",
      hoursAgo: "ঘণ্টা আগে",
      justNow: "এইমাত্র",
      payoutRequest: "পেআউট অনুরোধ",
      ownerTask: "আপনার ওয়ার্কস্পেস",
      transactionProject: "কাজ থেকে আয়",
      transactionPayout: "পেআউট অনুরোধ",
      browseMeaningfulWork: "অর্থবহ কাজ দেখুন",
      payoutRequestSuccessText: "আপনার প্রিভিউ অনুরোধটি ওয়ালেটে যোগ হয়েছে। লাইভ অ্যাপে রিভিউ সম্পন্ন হওয়ার আগে কোনো অর্থ পাঠানো হবে না।",
      applicationSuccessText: "আপনার প্রস্তাবটি এই প্রিভিউ ওয়ার্কস্পেসে যোগ হয়েছে। ক্লায়েন্ট মেলানোর কাজ লাইভ সার্ভার ও নোটিফিকেশন সিস্টেমে সম্পন্ন হবে।",
      postSuccessText: "কাজটি প্রিভিউ মার্কেটপ্লেসে যোগ হয়েছে। লাইভের আগে ক্লায়েন্ট পেমেন্ট অথরাইজেশন ও মডারেশন সক্রিয় করুন।",
      downloadReady: "নমুনা ওয়ালেট স্টেটমেন্ট ডাউনলোড শুরু হয়েছে।",
      statementDate: "তৈরির তারিখ",
      noTasksYet: "এখনও কোনো কাজ নেই",
      continue: "চালিয়ে যান",
      cancel: "বাতিল",
      reviewStatus: "রিভিউতে",
      workInProgress: "চলমান",
      demo: "প্রিভিউ"
    },
    en: {
      brandTagline: "Work that pays",
      navOverview: "Overview",
      navMarketplace: "Find work",
      navWallet: "Wallet",
      navProfile: "Profile",
      freelancerLabel: "Freelancer",
      workspace: "Workspace",
      clientModeKicker: "Client mode",
      clientModeTitle: "Post work and find the right talent faster.",
      clientModeText: "A transparent service fee applies only when work is approved.",
      postAProject: "Post a project",
      safeEarning: "Earn safely",
      safeEarningSub: "Policies & support",
      previewNotice: "Preview workspace — sample data stays on this device.",
      viewLaunchPlan: "View live launch plan",
      availability: "Open to work",
      greeting: "Good morning,",
      overviewDescription: "Turn your skills into income through real, client-funded work.",
      postWork: "Post work",
      findWork: "Find work",
      availableToWithdraw: "Available to withdraw",
      thisWeek: "this week",
      requestPayout: "Request payout",
      inReview: "In review",
      awaitingApproval: "Waiting for client approval",
      completedProjects: "Projects completed",
      allTime: "All time",
      profileStrength: "Profile strength",
      matchedForYou: "Matched for you",
      recommendedWork: "Recommended work",
      seeAll: "See all",
      thisMonth: "This month",
      earningMomentum: "Earning momentum",
      earnedThisMonth: "earned this month",
      momentumInsight: "You are 18% ahead of last month. Keep the momentum going!",
      inProgress: "In progress",
      yourActiveWork: "Your active work",
      manage: "Manage",
      trustedFlow: "Trusted flow",
      earnWithConfidence: "Earn with confidence",
      stepOneTitle: "Choose meaningful work",
      stepOneText: "Review the client budget and scope first.",
      stepTwoTitle: "Submit for approval",
      stepTwoText: "Keep proof of each milestone delivered.",
      stepThreeTitle: "Request payout after approval",
      stepThreeText: "Receive funds through a verified method.",
      readSafety: "Read safe-earning rules",
      clientFunded: "Client-funded opportunities",
      marketplaceTitle: "Work that fits your skills",
      marketplaceDescription: "See the budget, timeline, and expectations clearly before you apply.",
      searchPlaceholder: "Search work, skills, or category",
      filters: "Filters",
      allWork: "All work",
      research: "Research",
      design: "Design",
      writing: "Writing",
      support: "Support",
      matchingOpportunities: "matching opportunities found",
      sortNewest: "Newest first",
      sortOldest: "Oldest first",
      emptyTaskTitle: "No work found",
      emptyTaskText: "Try another search or browse every category.",
      clearFilters: "Clear filters",
      verifiedLedger: "Transparent wallet",
      walletTitle: "Earnings & payouts",
      walletDescription: "Funds become withdrawable only after completed work is approved.",
      availableBalance: "Available balance",
      kycReady: "Identity verified",
      payoutProtection: "Payout protection enabled",
      releaseAfterApproval: "Releases after approval",
      nextPayout: "Next payout",
      onRequest: "On request",
      standardReview: "1–3 business day review",
      payoutMethod: "Payout method",
      changeInProfile: "Change it from your profile",
      walletHistory: "Wallet history",
      recentActivity: "Recent activity",
      downloadStatement: "Download statement",
      transaction: "Transaction",
      date: "Date",
      status: "Status",
      amount: "Amount",
      ledgerNote: "In the live product, every entry is held in a server-protected ledger.",
      accountAndSafety: "Account & safety",
      profileTitle: "Your profile",
      profileDescription: "A complete, verified profile makes it easier for clients to choose you.",
      profileRole: "Bangla content & research specialist",
      verified: "Verified",
      editProfile: "Edit profile",
      trustAndAccess: "Trust & access",
      verificationTitle: "Verification",
      emailVerified: "Email verified",
      identityVerified: "Identity verified",
      identityVerifiedNote: "Ready for payouts",
      paymentMethodAdded: "Payout method added",
      skillsAssessment: "Skills assessment",
      skillsAssessmentNote: "Complete it to increase trust",
      start: "Start",
      safeByDesign: "Safe by design",
      honestIncomeTitle: "A policy for honest income",
      honestIncomeText: "Finding work on TakaWorks is free. Income comes from completing client-funded work — never deposits, spins, or pay-to-unlock mechanics.",
      safetyPointOne: "Fees and payout rules are shown upfront",
      safetyPointTwo: "Raise a dispute before work is released",
      safetyPointThree: "Identity verification is needed before payout",
      forPlatformOwner: "For the platform owner",
      sustainableRevenue: "A sustainable, transparent revenue model",
      sustainableRevenueText: "Keep membership free; charge a 10% service fee only on approved client payments. That aligns the worker, client, and platform.",
      openOperatorPreview: "Open operator preview",
      demoControls: "Preview controls",
      tryTheFlow: "Try the flow yourself",
      tryTheFlowText: "This information stays in this browser. Do not enter real financial or identity data.",
      resetPreview: "Reset preview",
      footerTrust: "A transparent platform for client-funded work",
      taskDetail: "Task details",
      taskScope: "Scope of work",
      skillsNeeded: "Skills needed",
      applyNow: "Apply now",
      close: "Close",
      budget: "Budget",
      delivery: "Timeline",
      proposals: "Proposals",
      taskFunded: "Start only after the client budget is funded and a secure agreement is in place.",
      proposalTitle: "Send your proposal",
      proposalDescription: "Explain briefly why you are a fit. Include clear deliverables and a realistic timeline.",
      coverLetter: "Cover note",
      coverLetterPlaceholder: "Write your plan, related experience, and what you will deliver...",
      estimatedDelivery: "Estimated delivery",
      days: "days",
      proposalGuidance: "Do not request off-platform payment or personal contact details outside the agreed scope and budget.",
      submitProposal: "Send proposal",
      payoutTitle: "Request a payout",
      payoutDescription: "Ask for approved funds to be sent to a verified account.",
      chooseMethod: "Choose a payout method",
      bKash: "bKash",
      wise: "Wise",
      bank: "Bank transfer",
      amountToWithdraw: "Amount to withdraw",
      minimumPayout: "Minimum payout is $20.00",
      available: "Available",
      payoutAccount: "Account / number",
      payoutAccountPlaceholder: "Example: 01XXXXXXXXX",
      processingFee: "Payout processing fee",
      totalRequest: "Total request",
      payoutPreviewNotice: "This is a preview: the request is recorded only in this browser and no funds move. A live product needs server-side KYC, fraud checks, and payment APIs.",
      reviewRequest: "Review request",
      postTaskTitle: "Post a project",
      postTaskDescription: "Give a clear scope and realistic budget so qualified workers can apply with confidence.",
      taskTitleLabel: "Project title",
      taskTitlePlaceholder: "Example: Review Bangla landing-page copy",
      category: "Category",
      projectBudget: "Project budget",
      deadline: "Timeline",
      taskDescriptionLabel: "Project description",
      taskDescriptionPlaceholder: "Describe deliverables, who it is for, and what success looks like...",
      transparentFee: "Transparent fee",
      platformFeeNotice: "Posting is free. A 10% platform service fee applies only when approved work is released.",
      publishTask: "Publish project",
      editProfileTitle: "Edit your profile",
      editProfileDescription: "Keep your information accurate so clients can find and trust you more easily.",
      fullName: "Full name",
      professionalTitle: "Professional title",
      location: "Location",
      email: "Email",
      saveChanges: "Save changes",
      notifications: "Notifications",
      noRealTransfer: "No real funds were transferred",
      applicationSent: "Proposal sent",
      taskPublished: "Project published",
      payoutRequested: "Preview payout request recorded",
      viewMarketplace: "View marketplace",
      viewWallet: "View wallet",
      done: "Done",
      taskApplied: "Applied",
      youPosted: "You posted this",
      viewDetails: "View details",
      saveTask: "Save task",
      unsaveTask: "Unsave task",
      saved: "Saved",
      applicationAlreadySent: "You have already submitted a proposal for this work.",
      profileSaved: "Your profile changes were saved.",
      assessmentStarted: "Skills-assessment preview started. The live version should launch a secure assessment flow.",
      resetDone: "Preview data was reset.",
      filtersShown: "Category filters are visible.",
      filtersHidden: "Category filters are hidden.",
      requestValidation: "Enter at least $20 and no more than the available balance.",
      proposalValidation: "Write a clear cover note of at least 20 characters.",
      postValidation: "Add a title, realistic budget, and project description.",
      fieldRequired: "This field is required.",
      client: "Client",
      submitted: "Submitted",
      approved: "Approved",
      processing: "Processing",
      pending: "Pending",
      sent: "Sent",
      project: "Project",
      active: "Active",
      daysLeft: "days left",
      hoursAgo: "hours ago",
      justNow: "Just now",
      payoutRequest: "Payout request",
      ownerTask: "Your workspace",
      transactionProject: "Project earnings",
      transactionPayout: "Payout request",
      browseMeaningfulWork: "Browse meaningful work",
      payoutRequestSuccessText: "Your preview request has been added to the wallet. A live system must not move funds until review is complete.",
      applicationSuccessText: "Your proposal was added to this preview workspace. Client matching belongs in the live server and notification system.",
      postSuccessText: "The project was added to the preview marketplace. Enable client payment authorization and moderation before going live.",
      downloadReady: "Your sample wallet statement download has started.",
      statementDate: "Generated on",
      noTasksYet: "No work yet",
      continue: "Continue",
      cancel: "Cancel",
      reviewStatus: "In review",
      workInProgress: "In progress",
      demo: "Preview"
    }
  };

  const tasks = [
    {
      id: "bangla-product-research",
      client: "Horizon Labs",
      logo: "HL",
      logoTone: "teal",
      category: "research",
      title: { bn: "বাংলা ব্যবহারকারীর পণ্য গবেষণা", en: "Bangla user product research" },
      description: {
        bn: "বাংলাদেশের নতুন ব্যবহারকারীদের জন্য একটি ফিনটেক অনবোর্ডিং অভিজ্ঞতা নিয়ে দ্রুত গবেষণা ও ইনসাইট সারাংশ তৈরি করুন।",
        en: "Run focused research and synthesize insights for a fintech onboarding experience for new users in Bangladesh."
      },
      scope: {
        bn: "৫ জন ব্যবহারকারীর মতামত বিশ্লেষণ, ১ পৃষ্ঠার ইনসাইট সারাংশ এবং অগ্রাধিকারভিত্তিক উন্নয়ন তালিকা।",
        en: "Analyze feedback from five users, prepare a one-page insight summary, and prioritize improvements."
      },
      skills: ["Bangla", "Research", "UX"],
      budget: 85,
      delivery: { bn: "২ দিন", en: "2 days" },
      shortDelivery: { bn: "২ দিন", en: "2 days" },
      proposals: 7,
      time: { bn: "২ ঘণ্টা আগে", en: "2 hours ago" },
      order: 8
    },
    {
      id: "caption-quality-check",
      client: "Lumen Studio",
      logo: "LS",
      logoTone: "purple",
      category: "writing",
      title: { bn: "ভিডিও ক্যাপশন কোয়ালিটি চেক", en: "Video caption quality check" },
      description: {
        bn: "ইংরেজি থেকে বাংলায় অনূদিত শর্ট-ফর্ম ভিডিও ক্যাপশন স্বাভাবিকতা, টোন ও বানানের জন্য রিভিউ করুন।",
        en: "Review short-form video captions translated from English to Bangla for naturalness, tone, and spelling."
      },
      scope: {
        bn: "৪০টি ছোট ক্যাপশন রিভিউ, সংশোধিত কপি এবং পুনরাবৃত্তি সমস্যা নিয়ে সংক্ষিপ্ত নোট।",
        en: "Review 40 short captions, provide corrected copy, and note recurring language issues."
      },
      skills: ["Bangla", "Editing", "Content QA"],
      budget: 60,
      delivery: { bn: "১ দিন", en: "1 day" },
      shortDelivery: { bn: "১ দিন", en: "1 day" },
      proposals: 4,
      time: { bn: "৪ ঘণ্টা আগে", en: "4 hours ago" },
      order: 7
    },
    {
      id: "mobile-checkout-audit",
      client: "Atlas Cart",
      logo: "AC",
      logoTone: "orange",
      category: "design",
      title: { bn: "মোবাইল চেকআউট UX অডিট", en: "Mobile checkout UX audit" },
      description: {
        bn: "একটি মোবাইল ই-কমার্স চেকআউটের ঘর্ষণ পয়েন্ট শনাক্ত করে ব্যবহারযোগ্যতার উন্নয়ন প্রস্তাব দিন।",
        en: "Identify friction points in a mobile e-commerce checkout and recommend usability improvements."
      },
      scope: {
        bn: "চেকআউট ফ্লো রিভিউ, ৮টি সুপারিশ, এবং অগ্রাধিকার নির্ধারণ করা স্ক্রিনশট অ্যানোটেশন।",
        en: "Review the checkout flow, provide eight recommendations, and add prioritized screenshot annotations."
      },
      skills: ["UX", "Figma", "E-commerce"],
      budget: 120,
      delivery: { bn: "৩ দিন", en: "3 days" },
      shortDelivery: { bn: "৩ দিন", en: "3 days" },
      proposals: 11,
      time: { bn: "৫ ঘণ্টা আগে", en: "5 hours ago" },
      order: 6
    },
    {
      id: "customer-support-playbook",
      client: "Cedar Health",
      logo: "CH",
      logoTone: "blue",
      category: "support",
      title: { bn: "কাস্টমার সাপোর্ট প্লেবুক", en: "Customer-support playbook" },
      description: {
        bn: "হেলথ অ্যাপের জন্য ইংরেজি ও বাংলা ভাষায় দ্রুত উত্তর টেমপ্লেট এবং এসকেলেশন গাইড তৈরি করুন।",
        en: "Create quick-response templates and an escalation guide in English and Bangla for a health app."
      },
      scope: {
        bn: "২০টি রিপ্লাই টেমপ্লেট, টোন গাইড এবং ৩ স্তরের এসকেলেশন ম্যাট্রিক্স।",
        en: "Create 20 response templates, a tone guide, and a three-level escalation matrix."
      },
      skills: ["Support", "Bangla", "English"],
      budget: 150,
      delivery: { bn: "৪ দিন", en: "4 days" },
      shortDelivery: { bn: "৪ দিন", en: "4 days" },
      proposals: 6,
      time: { bn: "৭ ঘণ্টা আগে", en: "7 hours ago" },
      order: 5
    },
    {
      id: "market-map-south-asia",
      client: "Northstar",
      logo: "NS",
      logoTone: "teal",
      category: "research",
      title: { bn: "দক্ষিণ এশিয়ার মার্কেট ম্যাপ", en: "South Asia market map" },
      description: {
        bn: "একটি SaaS টুলের জন্য বাংলাদেশ, ভারত ও শ্রীলঙ্কার বাজারের প্রতিযোগী ও মূল্য কাঠামো ম্যাপ করুন।",
        en: "Map competitors and pricing across Bangladesh, India, and Sri Lanka for a SaaS product."
      },
      scope: {
        bn: "১২টি প্রতিযোগীর তুলনা, উৎস লিংক, এবং সম্ভাব্য পজিশনিং নিয়ে সংক্ষিপ্ত মতামত।",
        en: "Compare 12 competitors with source links and include a concise positioning recommendation."
      },
      skills: ["Research", "SaaS", "Sheets"],
      budget: 190,
      delivery: { bn: "৫ দিন", en: "5 days" },
      shortDelivery: { bn: "৫ দিন", en: "5 days" },
      proposals: 9,
      time: { bn: "১ দিন আগে", en: "1 day ago" },
      order: 4
    },
    {
      id: "social-template-kit",
      client: "Mori Collective",
      logo: "MC",
      logoTone: "rose",
      category: "design",
      title: { bn: "সোশ্যাল মিডিয়া টেমপ্লেট কিট", en: "Social-media template kit" },
      description: {
        bn: "টেকসই পোশাক ব্র্যান্ডের জন্য ১০টি সহজে এডিট করা যায় এমন Instagram পোস্ট টেমপ্লেট ডিজাইন করুন।",
        en: "Design ten editable Instagram post templates for a sustainable clothing brand."
      },
      scope: {
        bn: "১০টি Figma টেমপ্লেট, ব্যবহার নির্দেশিকা এবং বাংলা ও ইংরেজি কপি প্লেসহোল্ডার।",
        en: "Deliver ten Figma templates, a usage guide, and Bangla and English copy placeholders."
      },
      skills: ["Figma", "Social", "Brand"],
      budget: 110,
      delivery: { bn: "৩ দিন", en: "3 days" },
      shortDelivery: { bn: "৩ দিন", en: "3 days" },
      proposals: 13,
      time: { bn: "১ দিন আগে", en: "1 day ago" },
      order: 3
    },
    {
      id: "localization-review",
      client: "Prism Learn",
      logo: "PL",
      logoTone: "purple",
      category: "writing",
      title: { bn: "ই-লার্নিং লোকালাইজেশন রিভিউ", en: "E-learning localization review" },
      description: {
        bn: "বাংলা ই-লার্নিং মডিউলের একটি নমুনা রিভিউ করে সহজবোধ্যতা ও সাংস্কৃতিক উপযোগিতা ঠিক করুন।",
        en: "Review a sample Bangla e-learning module for clarity and cultural relevance."
      },
      scope: {
        bn: "প্রায় ১,২০০ শব্দ রিভিউ, ইনলাইন এডিট এবং শিক্ষণভিত্তিক ভাষা নিয়ে নোট।",
        en: "Review approximately 1,200 words, make inline edits, and add notes on learning-friendly language."
      },
      skills: ["Localization", "Bangla", "Education"],
      budget: 75,
      delivery: { bn: "২ দিন", en: "2 days" },
      shortDelivery: { bn: "২ দিন", en: "2 days" },
      proposals: 5,
      time: { bn: "২ দিন আগে", en: "2 days ago" },
      order: 2
    },
    {
      id: "feedback-tagging",
      client: "Kite Metrics",
      logo: "KM",
      logoTone: "blue",
      category: "support",
      title: { bn: "কাস্টমার ফিডব্যাক ট্যাগিং", en: "Customer feedback tagging" },
      description: {
        bn: "৫০০টি অ্যানোনিমাইজড ফিডব্যাক লাইন নির্দিষ্ট ট্যাগে সাজিয়ে সবচেয়ে সাধারণ সমস্যাগুলোর সারাংশ দিন।",
        en: "Tag 500 anonymized feedback lines and summarize the most common customer issues."
      },
      scope: {
        bn: "ট্যাগ করা স্প্রেডশিট, ট্যাগ ডেফিনিশন এবং শীর্ষ ৫টি ইনসাইট।",
        en: "Deliver a tagged spreadsheet, tag definitions, and the top five insights."
      },
      skills: ["Support", "Sheets", "Analysis"],
      budget: 95,
      delivery: { bn: "২ দিন", en: "2 days" },
      shortDelivery: { bn: "২ দিন", en: "2 days" },
      proposals: 8,
      time: { bn: "২ দিন আগে", en: "2 days ago" },
      order: 1
    }
  ];

  const defaultState = {
    language: "bn",
    profile: {
      name: "Rafi Ahmed",
      email: "rafi@example.com",
      role: { bn: "বাংলা কনটেন্ট ও রিসার্চ স্পেশালিস্ট", en: "Bangla content & research specialist" },
      location: "Dhaka, Bangladesh · Open worldwide",
      payoutMethod: "bKash •••• 4821",
      available: 284.5,
      pending: 74,
      completed: 18
    },
    savedTaskIds: [],
    applications: [],
    postedTasks: [],
    payoutRequests: [],
    sortNewest: true,
    assessmentStarted: false
  };

  const activeWork = [
    {
      id: "active-onboarding",
      client: "Sora Finance",
      title: { bn: "অনবোর্ডিং কপি অডিট", en: "Onboarding copy audit" },
      deadline: { bn: "২ দিন বাকি", en: "2 days left" },
      amount: 140,
      status: "in-progress"
    },
    {
      id: "active-content-qa",
      client: "Maple Media",
      title: { bn: "বাংলা কনটেন্ট QA", en: "Bangla content QA" },
      deadline: { bn: "ক্লায়েন্ট রিভিউ", en: "Client review" },
      amount: 74,
      status: "review"
    }
  ];

  let state = loadState();
  let selectedFilter = "all";
  let currentSearch = "";
  let modalContext = null;
  let lastFocusedElement = null;

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(defaultState);
      const saved = JSON.parse(raw);
      return {
        ...clone(defaultState),
        ...saved,
        profile: { ...clone(defaultState).profile, ...(saved.profile || {}) },
        savedTaskIds: Array.isArray(saved.savedTaskIds) ? saved.savedTaskIds : [],
        applications: Array.isArray(saved.applications) ? saved.applications : [],
        postedTasks: Array.isArray(saved.postedTasks) ? saved.postedTasks : [],
        payoutRequests: Array.isArray(saved.payoutRequests) ? saved.payoutRequests : []
      };
    } catch (error) {
      console.warn("Could not read TakaWorks preview state.", error);
      return clone(defaultState);
    }
  }

  function persistState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save TakaWorks preview state.", error);
    }
  }

  function t(key) {
    return (translations[state.language] && translations[state.language][key]) || translations.en[key] || key;
  }

  function localized(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[state.language] || value.en || value.bn || "";
    }
    return value || "";
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function initials(name) {
    return String(name || "TW")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "TW";
  }

  function usd(value) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(Number(value || 0));
  }

  function bdt(value) {
    return `৳${Math.round(Number(value || 0) * BDT_RATE).toLocaleString("en-US")}`;
  }

  function icon(name) {
    return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
  }

  function getAllTasks() {
    return [...state.postedTasks, ...tasks];
  }

  function getTask(id) {
    return getAllTasks().find((task) => task.id === id);
  }

  function statusMarkup(status) {
    const map = {
      "in-progress": { className: "in-progress", label: t("workInProgress") },
      review: { className: "review", label: t("reviewStatus") },
      applied: { className: "applied", label: t("taskApplied") },
      completed: { className: "completed", label: t("approved") },
      payout: { className: "payout", label: t("processing") }
    };
    const config = map[status] || map["in-progress"];
    return `<span class="status-pill ${config.className}"><i></i>${escapeHtml(config.label)}</span>`;
  }

  function applyTranslations() {
    document.documentElement.lang = state.language;
    document.title = state.language === "bn" ? "TakaWorks — কাজ করুন, আয় করুন" : "TakaWorks — Work. Earn. Grow.";
    $$('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      element.textContent = t(key);
    });
    $$('[data-i18n-placeholder]').forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    $$("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
  }

  function renderProfile() {
    const profile = state.profile;
    const userInitials = initials(profile.name);
    [$("#headerAvatar"), $("#profileAvatar")].forEach((avatar) => {
      if (avatar) avatar.textContent = userInitials;
    });
    $("#headerName").textContent = profile.name;
    $("#greetingName").textContent = profile.name.split(/\s+/)[0] || profile.name;
    $("#profileName").textContent = profile.name;
    $("#profileEmail").textContent = profile.email;
    $("#profileRole").textContent = localized(profile.role);
    $("#profileLocation").textContent = profile.location;
    $("#profilePayoutMethod").textContent = profile.payoutMethod;
    $("#walletMethod").textContent = profile.payoutMethod;
    $("#assessmentAction").textContent = state.assessmentStarted ? t("continue") : t("start");
  }

  function renderBalances() {
    const { available, pending } = state.profile;
    $("#availableBalance").textContent = usd(available);
    $("#availableBdt").textContent = `≈ ${bdt(available)}`;
    $("#pendingBalance").textContent = usd(pending);
    $("#walletHeroBalance").textContent = usd(available);
    $("#walletHeroBdt").textContent = `≈ ${bdt(available)} BDT`;
    $("#walletPendingBalance").textContent = usd(pending);
  }

  function taskCategoryLabel(category) {
    return t(category) || category;
  }

  function taskIsApplied(taskId) {
    return state.applications.some((application) => application.taskId === taskId);
  }

  function recommendedTaskMarkup(task) {
    return `
      <article class="recommended-task">
        <span class="task-client-logo ${escapeHtml(task.logoTone || "teal")}">${escapeHtml(task.logo || "TW")}</span>
        <div class="task-brief">
          <h3 title="${escapeHtml(localized(task.title))}">${escapeHtml(localized(task.title))}</h3>
          <p class="task-meta"><span>${escapeHtml(task.client)}</span><i class="meta-divider"></i><span>${escapeHtml(taskCategoryLabel(task.category))}</span></p>
        </div>
        <div class="task-pay">
          <strong>${usd(task.budget)}</strong>
          <small>${escapeHtml(localized(task.shortDelivery || task.delivery))}</small>
          <button class="task-open-button" type="button" data-open-task="${escapeHtml(task.id)}">${t("viewDetails")}${icon("arrow-right")}</button>
        </div>
      </article>`;
  }

  function renderRecommendedTasks() {
    const list = $("#recommendedTasks");
    const recommended = getAllTasks().filter((task) => !task.isUserTask).slice(0, 3);
    list.innerHTML = recommended.map(recommendedTaskMarkup).join("");
  }

  function activeWorkMarkup(work) {
    return `
      <article class="active-work-item">
        <span class="active-work-icon">${icon(work.status === "applied" ? "file" : "briefcase")}</span>
        <div class="active-work-copy">
          <h3>${escapeHtml(localized(work.title))}</h3>
          <p>${icon("clock")}<span>${escapeHtml(localized(work.deadline))}</span></p>
        </div>
        <div class="work-status"><strong>${usd(work.amount)}</strong>${statusMarkup(work.status)}</div>
      </article>`;
  }

  function renderActiveWork() {
    const applications = state.applications.slice(0, 2).map((application) => ({
      ...application,
      title: application.title,
      deadline: { bn: "প্রস্তাব পাঠানো হয়েছে", en: "Proposal submitted" },
      amount: application.budget,
      status: "applied"
    }));
    $("#activeWorkList").innerHTML = [...activeWork, ...applications].slice(0, 3).map(activeWorkMarkup).join("");
  }

  function taskCardMarkup(task) {
    const saved = state.savedTaskIds.includes(task.id);
    const applied = taskIsApplied(task.id);
    const title = localized(task.title);
    const description = localized(task.description);
    const userPosted = Boolean(task.isUserTask);
    const actionLabel = userPosted ? t("viewDetails") : (applied ? t("taskApplied") : t("viewDetails"));
    return `
      <article class="marketplace-task-card" data-task-card="${escapeHtml(task.id)}">
        <div class="task-card-topline">
          <div class="task-client">
            <span class="task-client-logo ${escapeHtml(task.logoTone || "blue")}">${escapeHtml(task.logo || "TW")}</span>
            <div class="task-client-info">
              <strong>${escapeHtml(userPosted ? t("ownerTask") : task.client)}</strong>
              <span>${icon("check-circle")}${escapeHtml(userPosted ? t("demo") : t("verified"))}</span>
            </div>
          </div>
          <button class="task-card-save ${saved ? "is-saved" : ""}" type="button" data-save-task="${escapeHtml(task.id)}" aria-label="${escapeHtml(saved ? t("unsaveTask") : t("saveTask"))}" title="${escapeHtml(saved ? t("unsaveTask") : t("saveTask"))}">${icon("spark")}</button>
        </div>
        <span class="task-card-category ${escapeHtml(task.category)} ${userPosted ? "user-posted" : ""}">${escapeHtml(userPosted ? t("youPosted") : taskCategoryLabel(task.category))}</span>
        <h3>${escapeHtml(title)}</h3>
        <p class="task-card-description">${escapeHtml(description)}</p>
        <div class="task-card-tags">${(task.skills || []).slice(0, 3).map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div>
        <div class="task-card-bottom">
          <div class="task-budget"><span>${t("budget")}</span><strong>${usd(task.budget)}</strong></div>
          <div>
            <div class="task-time">${icon("clock")}${escapeHtml(localized(task.delivery))}</div>
            <button class="card-detail-button" type="button" data-open-task="${escapeHtml(task.id)}">${escapeHtml(actionLabel)}${icon("arrow-right")}</button>
          </div>
        </div>
      </article>`;
  }

  function renderMarketplace() {
    const normalizedSearch = currentSearch.trim().toLocaleLowerCase();
    let visibleTasks = getAllTasks().filter((task) => {
      const matchesCategory = selectedFilter === "all" || task.category === selectedFilter;
      const searchable = [localized(task.title), localized(task.description), task.client, task.category, ...(task.skills || [])].join(" ").toLocaleLowerCase();
      const matchesSearch = !normalizedSearch || searchable.includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });

    visibleTasks = visibleTasks.sort((a, b) => state.sortNewest ? b.order - a.order : a.order - b.order);
    $("#taskCount").textContent = String(visibleTasks.length);
    $("#marketplaceTasks").innerHTML = visibleTasks.map(taskCardMarkup).join("");
    $("#taskEmptyState").hidden = visibleTasks.length !== 0;
    $("#sortTasks").innerHTML = `<span>${t(state.sortNewest ? "sortNewest" : "sortOldest")}</span>${icon("chevron-down")}`;
    $$(".filter-pill").forEach((button) => button.classList.toggle("is-selected", button.dataset.filter === selectedFilter));
  }

  function transactionData() {
    const baseTransactions = [
      {
        id: "income-1",
        title: { bn: "অনবোর্ডিং কপি অডিট", en: "Onboarding copy audit" },
        date: "Aug 26, 2026",
        status: "completed",
        amount: 140,
        direction: "in"
      },
      {
        id: "income-2",
        title: { bn: "ইমেইল লোকালাইজেশন রিভিউ", en: "Email localization review" },
        date: "Aug 22, 2026",
        status: "completed",
        amount: 88.5,
        direction: "in"
      },
      {
        id: "income-3",
        title: { bn: "বাংলা কনটেন্ট QA", en: "Bangla content QA" },
        date: "Aug 21, 2026",
        status: "review",
        amount: 74,
        direction: "in"
      }
    ];
    const requestTransactions = state.payoutRequests.map((request) => ({
      id: request.id,
      title: { bn: "পেআউট অনুরোধ", en: "Payout request" },
      date: request.date,
      status: "payout",
      amount: request.amount,
      direction: "out"
    }));
    return [...requestTransactions, ...baseTransactions];
  }

  function renderTransactions() {
    const rows = transactionData().map((item) => `
      <tr>
        <td><span class="transaction-title"><span class="transaction-icon ${item.direction === "out" ? "outgoing" : ""}">${icon(item.direction === "out" ? "wallet" : "briefcase")}</span>${escapeHtml(localized(item.title))}</span></td>
        <td>${escapeHtml(item.date)}</td>
        <td>${statusMarkup(item.status)}</td>
        <td class="transaction-amount ${item.direction === "out" ? "is-outgoing" : ""}">${item.direction === "out" ? "−" : "+"}${usd(item.amount)}</td>
      </tr>`).join("");
    $("#transactionRows").innerHTML = rows;
  }

  function renderAll() {
    applyTranslations();
    renderProfile();
    renderBalances();
    renderRecommendedTasks();
    renderActiveWork();
    renderMarketplace();
    renderTransactions();
    $("#currentYear").textContent = String(new Date().getFullYear());
  }

  function routeFromUrl() {
    const view = new URLSearchParams(window.location.search).get("view");
    return ROUTES.includes(view) ? view : "overview";
  }

  function setRoute(route, updateHistory = true) {
    const requestedRoute = ROUTES.includes(route) ? route : "overview";
    $$("[data-panel]").forEach((panel) => panel.classList.toggle("is-visible", panel.dataset.panel === requestedRoute));
    $$('[data-route]').forEach((element) => {
      const shouldActivate = element.dataset.route === requestedRoute;
      if (element.classList.contains("nav-link") || element.classList.contains("side-nav-item") || element.closest(".mobile-bottom-nav")) {
        element.classList.toggle("is-active", shouldActivate);
      }
    });
    const mobileMenu = $("#mobileMenu");
    if (mobileMenu) mobileMenu.hidden = true;
    if (updateHistory) {
      const url = new URL(window.location.href);
      if (requestedRoute === "overview") url.searchParams.delete("view");
      else url.searchParams.set("view", requestedRoute);
      window.history.pushState({ route: requestedRoute }, "", `${url.pathname}${url.search}${url.hash}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(title, message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast-icon">${icon("check-circle")}</span><p><strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span></p>`;
    $("#toastRegion").appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 260);
    }, 4300);
  }

  function showModalSuccess(title, text, route) {
    modalContext = { type: "success", route };
    const content = `
      <div class="modal-success">
        <span class="modal-success-icon">${icon("check-circle")}</span>
        <h2 id="modalTitle">${escapeHtml(title)}</h2>
        <p>${escapeHtml(text)}</p>
        <div class="modal-actions"><button class="button button-secondary" type="button" data-close-modal>${t("done")}</button>${route ? `<button class="button button-primary" type="button" data-success-route="${escapeHtml(route)}">${escapeHtml(route === "wallet" ? t("viewWallet") : t("viewMarketplace"))}${icon("arrow-right")}</button>` : ""}</div>
      </div>`;
    openModalMarkup(content, false);
  }

  function openModalMarkup(markup, wide = false) {
    const layer = $("#modalLayer");
    const card = $(".modal-card", layer);
    card.classList.toggle("modal-wide", wide);
    $("#modalContent").innerHTML = markup;
    layer.hidden = false;
    layer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-modal-open");
    window.setTimeout(() => {
      const focusable = $("button:not([disabled]), input, textarea, select", card);
      if (focusable) focusable.focus();
    }, 40);
  }

  function openModal(type, payload = {}, trigger = null) {
    lastFocusedElement = trigger || document.activeElement;
    modalContext = { type, ...payload };

    if (type === "task-detail") {
      const task = getTask(payload.taskId);
      if (!task) return;
      const applied = taskIsApplied(task.id);
      const userPosted = Boolean(task.isUserTask);
      const markup = `
        <p class="modal-kicker"><span class="online-indicator"></span>${escapeHtml(userPosted ? t("ownerTask") : task.client)}</p>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(localized(task.title))}</h2>
        <p class="modal-intro">${escapeHtml(localized(task.description))}</p>
        <div class="modal-task-overview"><span class="task-client-logo ${escapeHtml(task.logoTone || "teal")}">${escapeHtml(task.logo || "TW")}</span><div><h3>${escapeHtml(userPosted ? t("ownerTask") : task.client)}</h3><p>${icon("check-circle")}${escapeHtml(userPosted ? t("demo") : t("verified"))} · ${escapeHtml(localized(task.time || { bn: "এইমাত্র", en: "Just now" }))}</p></div><strong class="modal-task-budget">${usd(task.budget)}</strong></div>
        <div class="detail-grid"><div class="detail-stat"><span>${t("budget")}</span><strong>${usd(task.budget)}</strong></div><div class="detail-stat"><span>${t("delivery")}</span><strong>${escapeHtml(localized(task.delivery))}</strong></div><div class="detail-stat"><span>${t("proposals")}</span><strong>${userPosted ? "—" : String(task.proposals || 0)}</strong></div></div>
        <h3 class="modal-section-title">${t("taskScope")}</h3><p class="modal-body-copy">${escapeHtml(localized(task.scope || task.description))}</p>
        <h3 class="modal-section-title">${t("skillsNeeded")}</h3><div class="modal-skill-list">${(task.skills || []).map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div>
        <div class="modal-notice">${icon("shield")}<span>${t("taskFunded")}</span></div>
        <div class="modal-actions"><button class="button button-secondary" type="button" data-close-modal>${t("close")}</button>${userPosted ? "" : `<button class="button button-primary" type="button" data-modal-action="apply" data-task-id="${escapeHtml(task.id)}" ${applied ? "disabled" : ""}>${escapeHtml(applied ? t("taskApplied") : t("applyNow"))}${icon("arrow-right")}</button>`}</div>`;
      openModalMarkup(markup);
      return;
    }

    if (type === "proposal") {
      const task = getTask(payload.taskId);
      if (!task) return;
      const markup = `
        <p class="modal-kicker"><span class="online-indicator"></span>${t("proposalTitle")}</p>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(localized(task.title))}</h2>
        <p class="modal-intro">${t("proposalDescription")}</p>
        <form id="proposalForm" novalidate>
          <div class="modal-task-overview"><span class="task-client-logo ${escapeHtml(task.logoTone || "teal")}">${escapeHtml(task.logo || "TW")}</span><div><h3>${escapeHtml(task.client)}</h3><p>${t("budget")} · ${usd(task.budget)}</p></div><strong class="modal-task-budget">${escapeHtml(localized(task.delivery))}</strong></div>
          <div class="form-grid"><div class="form-field full-width"><label for="proposalNote">${t("coverLetter")}</label><textarea id="proposalNote" name="proposalNote" required minlength="20" placeholder="${escapeHtml(t("coverLetterPlaceholder"))}"></textarea></div><div class="form-field"><label for="proposalDays">${t("estimatedDelivery")}</label><div class="field-prefix"><span>#</span><input id="proposalDays" name="proposalDays" type="number" min="1" max="30" value="${escapeHtml(String(Math.max(1, parseInt(localized(task.delivery), 10) || 2)))}" /></div></div><div class="form-field"><label>${t("budget")}</label><input value="${usd(task.budget)}" disabled /></div></div>
          <p class="form-error" id="proposalError" aria-live="polite"></p>
          <div class="modal-safety-strip">${icon("shield")}<span>${t("proposalGuidance")}</span></div>
          <div class="modal-actions"><button class="button button-secondary" type="button" data-close-modal>${t("cancel")}</button><button class="button button-primary" type="submit">${t("submitProposal")}${icon("arrow-right")}</button></div>
        </form>`;
      openModalMarkup(markup);
      return;
    }

    if (type === "payout") {
      const available = state.profile.available;
      const accountNumber = state.profile.payoutMethod.startsWith("bKash") ? "01XXXXXXXXX" : "";
      const markup = `
        <p class="modal-kicker"><span class="online-indicator"></span>${t("verifiedLedger")}</p>
        <h2 class="modal-title" id="modalTitle">${t("payoutTitle")}</h2>
        <p class="modal-intro">${t("payoutDescription")}</p>
        <form id="payoutForm" novalidate>
          <h3 class="modal-section-title">${t("chooseMethod")}</h3>
          <div class="payout-methods" id="payoutMethods">
            <button class="payout-method is-selected" type="button" data-payout-method="bKash"><span class="payout-method-logo">bK</span><span><strong>${t("bKash")}</strong><small>Bangladesh</small></span></button>
            <button class="payout-method" type="button" data-payout-method="Wise"><span class="payout-method-logo wise">W</span><span><strong>${t("wise")}</strong><small>International</small></span></button>
            <button class="payout-method" type="button" data-payout-method="Bank"><span class="payout-method-logo bank">B</span><span><strong>${t("bank")}</strong><small>Local / international</small></span></button>
          </div>
          <input type="hidden" id="selectedPayoutMethod" name="method" value="bKash" />
          <div class="form-grid"><div class="form-field"><label for="payoutAmount">${t("amountToWithdraw")}</label><div class="field-prefix"><span>$</span><input id="payoutAmount" name="amount" type="number" min="20" max="${escapeHtml(String(available))}" step="0.01" placeholder="0.00" required /></div><p class="form-hint">${t("available")}: ${usd(available)} · ${t("minimumPayout")}</p></div><div class="form-field"><label for="payoutAccount">${t("payoutAccount")}</label><input id="payoutAccount" name="account" value="${escapeHtml(accountNumber)}" placeholder="${escapeHtml(t("payoutAccountPlaceholder"))}" required /></div></div>
          <div class="fee-breakdown"><div><span>${t("amountToWithdraw")}</span><strong id="payoutRequestedAmount">$0.00</strong></div><div><span>${t("processingFee")}</span><strong>$0.00</strong></div><div class="breakdown-total"><span>${t("totalRequest")}</span><strong id="payoutTotalAmount">$0.00</strong></div></div>
          <p class="form-error" id="payoutError" aria-live="polite"></p>
          <div class="modal-safety-strip">${icon("info")}<span>${t("payoutPreviewNotice")}</span></div>
          <div class="modal-actions"><button class="button button-secondary" type="button" data-close-modal>${t("cancel")}</button><button class="button button-primary" type="submit">${t("reviewRequest")}${icon("arrow-right")}</button></div>
        </form>`;
      openModalMarkup(markup);
      return;
    }

    if (type === "post-task") {
      const markup = `
        <p class="modal-kicker"><span class="online-indicator"></span>${t("clientModeKicker")}</p>
        <h2 class="modal-title" id="modalTitle">${t("postTaskTitle")}</h2>
        <p class="modal-intro">${t("postTaskDescription")}</p>
        <form id="postTaskForm" novalidate>
          <div class="form-grid"><div class="form-field full-width"><label for="taskTitle">${t("taskTitleLabel")}</label><input id="taskTitle" name="title" maxlength="88" required placeholder="${escapeHtml(t("taskTitlePlaceholder"))}" /></div><div class="form-field"><label for="taskCategory">${t("category")}</label><select id="taskCategory" name="category"><option value="research">${t("research")}</option><option value="design">${t("design")}</option><option value="writing">${t("writing")}</option><option value="support">${t("support")}</option></select></div><div class="form-field"><label for="taskBudget">${t("projectBudget")}</label><div class="field-prefix"><span>$</span><input id="taskBudget" name="budget" type="number" min="20" max="10000" step="1" required placeholder="120" /></div></div><div class="form-field"><label for="taskDeadline">${t("deadline")}</label><select id="taskDeadline" name="deadline"><option value="1">1 ${t("days")}</option><option value="2" selected>2 ${t("days")}</option><option value="3">3 ${t("days")}</option><option value="5">5 ${t("days")}</option><option value="7">7 ${t("days")}</option></select></div><div class="form-field"><label>${t("transparentFee")}</label><input value="10% · ${t("approved")}" disabled /></div><div class="form-field full-width"><label for="taskDescription">${t("taskDescriptionLabel")}</label><textarea id="taskDescription" name="description" required minlength="20" placeholder="${escapeHtml(t("taskDescriptionPlaceholder"))}"></textarea></div></div>
          <p class="form-error" id="postTaskError" aria-live="polite"></p>
          <div class="modal-notice">${icon("info")}<span>${t("platformFeeNotice")}</span></div>
          <div class="modal-actions"><button class="button button-secondary" type="button" data-close-modal>${t("cancel")}</button><button class="button button-primary" type="submit">${t("publishTask")}${icon("arrow-right")}</button></div>
        </form>`;
      openModalMarkup(markup, true);
      return;
    }

    if (type === "edit-profile") {
      const profile = state.profile;
      const markup = `
        <p class="modal-kicker"><span class="online-indicator"></span>${t("profileTitle")}</p>
        <h2 class="modal-title" id="modalTitle">${t("editProfileTitle")}</h2>
        <p class="modal-intro">${t("editProfileDescription")}</p>
        <form id="profileForm" novalidate><div class="form-grid"><div class="form-field"><label for="profileFullName">${t("fullName")}</label><input id="profileFullName" name="name" required maxlength="60" value="${escapeHtml(profile.name)}" /></div><div class="form-field"><label for="profileEmailInput">${t("email")}</label><input id="profileEmailInput" name="email" required type="email" maxlength="100" value="${escapeHtml(profile.email)}" /></div><div class="form-field full-width"><label for="profileRoleInput">${t("professionalTitle")}</label><input id="profileRoleInput" name="role" required maxlength="90" value="${escapeHtml(localized(profile.role))}" /></div><div class="form-field full-width"><label for="profileLocationInput">${t("location")}</label><input id="profileLocationInput" name="location" required maxlength="90" value="${escapeHtml(profile.location)}" /></div></div><p class="form-error" id="profileError" aria-live="polite"></p><div class="modal-actions"><button class="button button-secondary" type="button" data-close-modal>${t("cancel")}</button><button class="button button-primary" type="submit">${t("saveChanges")}${icon("check-circle")}</button></div></form>`;
      openModalMarkup(markup);
      return;
    }

    if (type === "notifications") {
      const markup = `
        <p class="modal-kicker"><span class="online-indicator"></span>${t("notifications")}</p>
        <h2 class="modal-title" id="modalTitle">${t("notifications")}</h2>
        <div class="notification-list">
          <article class="notification-item"><span class="notification-item-icon">${icon("check-circle")}</span><div><p>${state.language === "bn" ? "Sora Finance আপনার সর্বশেষ মাইলস্টোনটি দেখেছে।" : "Sora Finance viewed your latest milestone."}</p><small>${state.language === "bn" ? "২০ মিনিট আগে" : "20 minutes ago"}</small></div></article>
          <article class="notification-item"><span class="notification-item-icon peach">${icon("wallet")}</span><div><p>${state.language === "bn" ? "আপনার ওয়ালেট পেআউটের জন্য প্রস্তুত।" : "Your wallet is ready for a payout request."}</p><small>${state.language === "bn" ? "আজ" : "Today"}</small></div></article>
          <article class="notification-item"><span class="notification-item-icon lavender">${icon("spark")}</span><div><p>${state.language === "bn" ? "আপনার দক্ষতার সাথে ৩টি নতুন কাজ মিলেছে।" : "Three new projects match your skills."}</p><small>${state.language === "bn" ? "আজ" : "Today"}</small></div></article>
        </div>
        <div class="modal-actions"><button class="button button-primary" type="button" data-close-modal>${t("done")}</button></div>`;
      openModalMarkup(markup);
    }
  }

  function closeModal() {
    const layer = $("#modalLayer");
    if (layer.hidden) return;
    layer.hidden = true;
    layer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-modal-open");
    modalContext = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  function updatePayoutBreakdown() {
    const amountInput = $("#payoutAmount");
    if (!amountInput) return;
    const amount = Number(amountInput.value) || 0;
    $("#payoutRequestedAmount").textContent = usd(amount);
    $("#payoutTotalAmount").textContent = usd(amount);
  }

  function submitProposal(form) {
    const task = getTask(modalContext && modalContext.taskId);
    const error = $("#proposalError", form);
    if (!task) return;
    const noteInput = form.elements.namedItem("proposalNote");
    const daysInput = form.elements.namedItem("proposalDays");
    const note = String(noteInput && noteInput.value || "").trim();
    const days = Number(daysInput && daysInput.value) || 1;
    if (note.length < 20) {
      error.textContent = t("proposalValidation");
      if (noteInput) noteInput.focus();
      return;
    }
    if (taskIsApplied(task.id)) {
      error.textContent = t("applicationAlreadySent");
      return;
    }
    state.applications.unshift({
      id: `application-${Date.now()}`,
      taskId: task.id,
      title: task.title,
      budget: task.budget,
      days,
      note,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    });
    persistState();
    renderAll();
    showToast(t("applicationSent"), localized(task.title));
    showModalSuccess(t("applicationSent"), t("applicationSuccessText"), "marketplace");
  }

  function submitPayout(form) {
    const error = $("#payoutError", form);
    const amountInput = form.elements.namedItem("amount");
    const accountInput = form.elements.namedItem("account");
    const methodInput = form.elements.namedItem("method");
    const amount = Number(amountInput && amountInput.value);
    const account = String(accountInput && accountInput.value || "").trim();
    const method = String(methodInput && methodInput.value || "bKash");
    if (!Number.isFinite(amount) || amount < 20 || amount > state.profile.available || !account) {
      error.textContent = t("requestValidation");
      return;
    }
    state.profile.available = Math.round((state.profile.available - amount) * 100) / 100;
    state.payoutRequests.unshift({
      id: `payout-${Date.now()}`,
      amount,
      account,
      method,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    });
    persistState();
    renderAll();
    showToast(t("payoutRequested"), `${usd(amount)} · ${method}`);
    showModalSuccess(t("noRealTransfer"), t("payoutRequestSuccessText"), "wallet");
  }

  function submitPostTask(form) {
    const error = $("#postTaskError", form);
    const titleInput = form.elements.namedItem("title");
    const categoryInput = form.elements.namedItem("category");
    const budgetInput = form.elements.namedItem("budget");
    const deadlineInput = form.elements.namedItem("deadline");
    const descriptionInput = form.elements.namedItem("description");
    const title = String(titleInput && titleInput.value || "").trim();
    const category = String(categoryInput && categoryInput.value || "research");
    const budget = Number(budgetInput && budgetInput.value);
    const days = Number(deadlineInput && deadlineInput.value);
    const description = String(descriptionInput && descriptionInput.value || "").trim();
    if (!title || description.length < 20 || !Number.isFinite(budget) || budget < 20 || !Number.isFinite(days)) {
      error.textContent = t("postValidation");
      return;
    }
    const id = `your-task-${Date.now()}`;
    const task = {
      id,
      client: t("ownerTask"),
      logo: initials(state.profile.name),
      logoTone: "blue",
      category,
      title: { bn: title, en: title },
      description: { bn: description, en: description },
      scope: { bn: description, en: description },
      skills: [taskCategoryLabel(category), "Brief"],
      budget,
      delivery: { bn: `${days} দিন`, en: `${days} days` },
      shortDelivery: { bn: `${days} দিন`, en: `${days} days` },
      proposals: 0,
      time: { bn: "এইমাত্র", en: "Just now" },
      order: Math.max(...getAllTasks().map((existing) => Number(existing.order) || 0), 0) + 1,
      isUserTask: true
    };
    state.postedTasks.unshift(task);
    persistState();
    selectedFilter = "all";
    currentSearch = "";
    const search = $("#taskSearch");
    if (search) search.value = "";
    renderAll();
    showToast(t("taskPublished"), title);
    showModalSuccess(t("taskPublished"), t("postSuccessText"), "marketplace");
  }

  function submitProfile(form) {
    const error = $("#profileError", form);
    const nameInput = form.elements.namedItem("name");
    const emailInput = form.elements.namedItem("email");
    const roleInput = form.elements.namedItem("role");
    const locationInput = form.elements.namedItem("location");
    const name = String(nameInput && nameInput.value || "").trim();
    const email = String(emailInput && emailInput.value || "").trim();
    const role = String(roleInput && roleInput.value || "").trim();
    const location = String(locationInput && locationInput.value || "").trim();
    if (!name || !email || !role || !location || !/^\S+@\S+\.\S+$/.test(email)) {
      error.textContent = t("fieldRequired");
      return;
    }
    state.profile.name = name;
    state.profile.email = email;
    state.profile.role = { bn: role, en: role };
    state.profile.location = location;
    persistState();
    renderAll();
    closeModal();
    showToast(t("profileSaved"), name);
  }

  function handleModalSubmit(event) {
    const form = event.target;
    event.preventDefault();
    if (form.id === "proposalForm") submitProposal(form);
    if (form.id === "payoutForm") submitPayout(form);
    if (form.id === "postTaskForm") submitPostTask(form);
    if (form.id === "profileForm") submitProfile(form);
  }

  function toggleSaveTask(taskId) {
    const saved = state.savedTaskIds;
    if (saved.includes(taskId)) state.savedTaskIds = saved.filter((id) => id !== taskId);
    else state.savedTaskIds = [...saved, taskId];
    persistState();
    renderMarketplace();
    const currentTask = getTask(taskId);
    showToast(state.savedTaskIds.includes(taskId) ? t("saved") : t("unsaveTask"), localized(currentTask && currentTask.title));
  }

  function downloadStatement() {
    const rows = transactionData().map((item) => [
      localized(item.title),
      item.date,
      item.status,
      item.direction === "out" ? -item.amount : item.amount,
      "USD"
    ]);
    const csv = [
      ["TakaWorks preview wallet statement"],
      [`${t("statementDate")}: ${new Date().toLocaleDateString("en-US")}`],
      [],
      ["Transaction", "Date", "Status", "Amount", "Currency"],
      ...rows
    ].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "takaworks-preview-statement.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    showToast(t("downloadStatement"), t("downloadReady"));
  }

  function resetPreview() {
    state = clone(defaultState);
    selectedFilter = "all";
    currentSearch = "";
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (error) { /* no-op */ }
    renderAll();
    closeModal();
    showToast(t("resetPreview"), t("resetDone"));
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const closeTarget = event.target.closest("[data-close-modal]");
      if (closeTarget) {
        closeModal();
        return;
      }

      const routeTarget = event.target.closest("[data-route]");
      if (routeTarget) {
        event.preventDefault();
        const route = routeTarget.dataset.route;
        setRoute(route);
        if (route === "profile" && routeTarget.getAttribute("href") === "#safety") {
          window.setTimeout(() => $("#safety").scrollIntoView({ behavior: "smooth", block: "center" }), 120);
        }
        return;
      }

      const modalTarget = event.target.closest("[data-open-modal]");
      if (modalTarget) {
        openModal(modalTarget.dataset.openModal, {}, modalTarget);
        return;
      }

      const taskTarget = event.target.closest("[data-open-task]");
      if (taskTarget) {
        openModal("task-detail", { taskId: taskTarget.dataset.openTask }, taskTarget);
        return;
      }

      const saveTarget = event.target.closest("[data-save-task]");
      if (saveTarget) {
        toggleSaveTask(saveTarget.dataset.saveTask);
        return;
      }

      const modalAction = event.target.closest("[data-modal-action]");
      if (modalAction && modalAction.dataset.modalAction === "apply") {
        openModal("proposal", { taskId: modalAction.dataset.taskId }, modalAction);
        return;
      }

      const methodTarget = event.target.closest("[data-payout-method]");
      if (methodTarget) {
        $$('[data-payout-method]', $("#modalContent")).forEach((button) => button.classList.toggle("is-selected", button === methodTarget));
        const hiddenInput = $("#selectedPayoutMethod");
        if (hiddenInput) hiddenInput.value = methodTarget.dataset.payoutMethod;
        const account = $("#payoutAccount");
        if (account && !account.value) account.value = methodTarget.dataset.payoutMethod === "bKash" ? "01XXXXXXXXX" : "";
        return;
      }

      const successRoute = event.target.closest("[data-success-route]");
      if (successRoute) {
        const route = successRoute.dataset.successRoute;
        closeModal();
        setRoute(route);
        return;
      }

      const filterTarget = event.target.closest("[data-filter]");
      if (filterTarget) {
        selectedFilter = filterTarget.dataset.filter;
        renderMarketplace();
        return;
      }

      const notification = event.target.closest("#notificationButton");
      if (notification) {
        openModal("notifications", {}, notification);
        return;
      }

      const assessment = event.target.closest("#assessmentAction");
      if (assessment) {
        state.assessmentStarted = true;
        persistState();
        renderProfile();
        showToast(t("skillsAssessment"), t("assessmentStarted"));
        return;
      }

      const reset = event.target.closest("#resetPreview");
      if (reset) {
        if (window.confirm(state.language === "bn" ? "সব প্রিভিউ তথ্য রিসেট করতে চান?" : "Reset all preview data?")) resetPreview();
        return;
      }

      const filterButton = event.target.closest("#filterButton");
      if (filterButton) {
        const filters = $("#taskFilters");
        filters.hidden = !filters.hidden;
        showToast(t("filters"), filters.hidden ? t("filtersHidden") : t("filtersShown"));
        return;
      }

      const clear = event.target.closest("#clearTaskFilters");
      if (clear) {
        selectedFilter = "all";
        currentSearch = "";
        $("#taskSearch").value = "";
        renderMarketplace();
        return;
      }

      const sort = event.target.closest("#sortTasks");
      if (sort) {
        state.sortNewest = !state.sortNewest;
        persistState();
        renderMarketplace();
        return;
      }

      const mobileMenuButton = event.target.closest("#mobileMenuButton");
      if (mobileMenuButton) {
        const menu = $("#mobileMenu");
        menu.hidden = !menu.hidden;
        return;
      }

      const language = event.target.closest("#languageToggle");
      if (language) {
        state.language = state.language === "bn" ? "en" : "bn";
        persistState();
        renderAll();
        return;
      }

      const download = event.target.closest("#downloadStatement");
      if (download) {
        downloadStatement();
      }
    });

    $("#modalContent").addEventListener("submit", handleModalSubmit);
    $("#modalContent").addEventListener("input", (event) => {
      if (event.target.id === "payoutAmount") updatePayoutBreakdown();
    });

    $("#taskSearch").addEventListener("input", (event) => {
      currentSearch = event.target.value;
      renderMarketplace();
    });

    window.addEventListener("popstate", () => setRoute(routeFromUrl(), false));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !$("#modalLayer").hidden) closeModal();
    });
  }

  function initialize() {
    renderAll();
    bindEvents();
    setRoute(routeFromUrl(), false);
    const params = new URLSearchParams(window.location.search);
    const notice = params.get("notice");
    if (notice === "meaningful-work") {
      showToast(state.language === "bn" ? "নতুন TakaWorks অভিজ্ঞতা" : "New TakaWorks experience", state.language === "bn" ? "এখানে কেবল ক্লায়েন্ট-ফান্ডেড, দক্ষতাভিত্তিক কাজ দেখানো হয়।" : "Only client-funded, skill-based work is shown here.");
    }
  }

  initialize();
})();
