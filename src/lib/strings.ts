// كل نصوص الواجهة بالعامية المصرية في مكان واحد.
// لو حابب تغيّر أي كلمة، غيّرها من هنا وهتتغير في كل التطبيق.

import type { RsvpStatus } from "@/types";

export const t = {
  appTitle: "قايمة معازيم الفرح",
  appSubtitle: "أنا وهي بنجهّز اللستة مع بعض ❤️",

  // شاشة الرقم السري
  pin: {
    title: "اكتب الرقم السري",
    subtitle: "التطبيق بينا إحنا الاتنين بس 😉",
    placeholder: "الرقم السري",
    submit: "يالا ندخل",
    wrong: "الرقم غلط.. جرّب تاني",
    show: "إظهار",
    hide: "إخفاء",
  },

  // الجوانب
  sides: {
    groom: "لستة العريس",
    bride: "لستة العروسة",
    groomShort: "العريس",
    brideShort: "العروسة",
    both: "الكل",
  },

  // الملخص
  summary: {
    guests: "معازيم",
    heads: "إجمالي العدد",
    goal: "سعة القاعة",
    goalEdit: "عدّل الهدف",
    remaining: "فاضل",
    over: "زيادة عن الهدف",
    of: "من",
  },

  // حالة الحضور
  rsvp: {
    label: "الحضور",
    pending: "لسه",
    yes: "هييجي",
    no: "مش هييجي",
  },

  // الفورم
  form: {
    addTitle: "زوّد معزوم",
    editTitle: "تعديل بيانات المعزوم",
    name: "الاسم",
    namePlaceholder: "مثلاً: عمو سمير",
    side: "مين اللي عازمه؟",
    group: "العيلة / المجموعة",
    groupPlaceholder: "مثلاً: عيلة خالو",
    partySize: "عدد الأفراد",
    partyHint: "هو + اللي معاه (الزوجة والولاد)",
    phone: "التليفون",
    phonePlaceholder: "اختياري",
    notes: "ملاحظات",
    notesPlaceholder: "أي حاجة تحب تفتكرها",
    save: "حفظ",
    add: "ضيف",
    cancel: "إلغا",
    nameRequired: "لازم تكتب الاسم الأول",
  },

  // تحذير التكرار
  dup: {
    title: "الاسم ده موجود قبل كده 🤔",
    body: "لقينا حد بنفس الاسم في اللستة. متأكد إنه شخص تاني ومش هتعزم نفس الشخص مرتين؟",
    onSide: "موجود في",
    group: "المجموعة",
    party: "العدد",
    addAnyway: "لأ ده شخص تاني، ضيفه برضه",
    cancel: "آه صح، بلاش",
  },

  // كارت المعزوم
  card: {
    edit: "عدّل",
    delete: "امسح",
    people: "أفراد",
    person: "فرد",
    noPhone: "من غير تليفون",
  },

  // مسح
  del: {
    title: "تمسح المعزوم ده؟",
    body: "هيتشال من اللستة، بس تقدر تتراجع بعدها على طول.",
    confirm: "امسح",
    cancel: "بلاش",
    toast: "اتمسح",
    undo: "تراجع",
  },

  // مجموعات
  groups: {
    ungrouped: "من غير مجموعة",
  },

  // البحث والأدوات
  tools: {
    searchPlaceholder: "دوّر على حد بالاسم…",
    empty: "مفيش حد هنا لسه",
    emptyHint: "دوس على زر (زوّد معزوم) وابدأ اللستة 👇",
    noResults: "مفيش نتايج للبحث ده",
    export: "نزّل اللستة (Excel)",
    print: "اطبع",
    exportAll: "الكل",
  },

  // CSV headers
  csv: {
    name: "الاسم",
    side: "الناحية",
    group: "المجموعة",
    partySize: "عدد الأفراد",
    phone: "التليفون",
    rsvp: "الحضور",
    notes: "ملاحظات",
  },

  loading: "بنحمّل اللستة…",
  errorLoad: "حصلت مشكلة في تحميل اللستة",
} as const;

export const RSVP_ORDER: RsvpStatus[] = ["yes", "pending", "no"];
