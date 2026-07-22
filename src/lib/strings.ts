// All user-facing UI text (Egyptian Arabic) lives here in one place.
// Change any wording here and it updates everywhere in the app.

export const t = {
  appTitle: "قايمة معازيم الفرح",
  appSubtitle: "أنا وهي بنجهّز اللستة مع بعض ❤️",

  // PIN screen
  pin: {
    title: "اكتب الرقم السري",
    subtitle: "التطبيق بينا إحنا الاتنين بس 😉",
    placeholder: "الرقم السري",
    submit: "يالا ندخل",
    wrong: "الرقم غلط.. جرّب تاني",
    show: "إظهار",
    hide: "إخفاء",
  },

  // Sides
  sides: {
    groom: "لستة العريس",
    bride: "لستة العروسة",
    groomShort: "العريس",
    brideShort: "العروسة",
    both: "الكل",
  },

  // Summary
  summary: {
    guests: "معازيم",
    heads: "إجمالي العدد",
    goal: "سعة القاعة",
    goalEdit: "عدّل الهدف",
    remaining: "فاضل",
    over: "زيادة عن الهدف",
    of: "من",
  },

  // Add/edit form
  form: {
    addTitle: "زوّد معزوم",
    editTitle: "تعديل بيانات المعزوم",
    name: "الاسم",
    namePlaceholder: "مثلاً: مجدي موريس",
    side: "مين اللي عازمه؟",
    group: "العيلة / المجموعة",
    groupPlaceholder: "اختر المجموعة",
    partySize: "عدد الأفراد",
    partyHint: "هو + اللي معاه (الزوجة والولاد)",
    save: "حفظ",
    add: "ضيف",
    cancel: "إلغاء",
    nameRequired: "لازم تكتب الاسم الأول",
  },

  // Duplicate-name warning
  dup: {
    title: "الاسم ده موجود قبل كده 🤔",
    body: "لقينا حد بنفس الاسم في اللستة. متأكد إنه شخص تاني ومش هتعزم نفس الشخص مرتين؟",
    titleSimilar: "فيه اسم شبهه قوي 🤔",
    bodySimilar:
      "لقينا اسم قريب جدًا من ده في اللستة، يمكن يكون نفس الشخص بس متكتب بشكل مختلف شوية. متأكد إنه شخص تاني؟",
    onSide: "موجود في",
    group: "المجموعة",
    party: "العدد",
    addAnyway: "لأ ده شخص تاني، ضيفه برضه",
    cancel: "آه صح، بلاش",
  },

  // Guest card
  card: {
    edit: "عدّل",
    delete: "امسح",
    people: "أفراد",
    person: "فرد",
  },

  // Delete
  del: {
    title: "تمسح المعزوم ده؟",
    body: "هيتشال من اللستة، بس تقدر تتراجع بعدها على طول.",
    confirm: "امسح",
    cancel: "بلاش",
    toast: "اتمسح",
    undo: "تراجع",
  },

  // Groups
  groups: {
    ungrouped: "من غير مجموعة",
    choices: ["عيلة الأم", "عيلة الأب", "الأصدقاء"],
  },

  // Search & tools
  tools: {
    searchPlaceholder: "دوّر على حد بالاسم…",
    empty: "مفيش حد هنا لسه",
    emptyHint: "دوس على زر (زوّد معزوم) وابدأ اللستة 👇",
    noResults: "مفيش نتايج للبحث ده",
  },

  // PDF / print export — a list for preparing the invitation cards
  pdf: {
    download: "نزّل PDF للدعوات",
    title: "قايمة المعازيم لتجهيز الدعوات",
    intro:
      "كل سطر = دعوة واحدة. «عدد الأفراد» هو عدد الأشخاص اللي الدعوة تشملهم.",
    invitations: "عدد الدعوات",
    heads: "إجمالي الأفراد",
    colNum: "م",
    colName: "الاسم",
    colParty: "عدد الأفراد",
    generatedAt: "القايمة اتطبعت في",
  },

  loading: "بنحمّل اللستة…",
  errorLoad: "حصلت مشكلة في تحميل اللستة",
} as const;
