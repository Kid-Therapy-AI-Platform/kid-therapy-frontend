export const DATA = {
  profile: {
    parentName: "أحمد حسن",
    childName: "عمر",
    childAge: 6,
    level: 2,
    fear: "الظلام",
  },
  assessment: {
    score: 68,
    severity: "متوسط",
    assessedAt: "2026-11-20T10:00:00Z",
    aiSummary:
      "أظهر التقييم المسجّل مستوى خوف متوسطًا من الظلام. هذا الملخص يعتمد على إجابات التقييم فقط.",
  },
  attempts: [
    { step: 1, fearScore: 8, date: "2026-11-21" },
    { step: 2, fearScore: 7, date: "2026-11-23" },
    { step: 3, fearScore: 7, date: "2026-11-26" },
    { step: 4, fearScore: 5, date: "2026-11-29" },
    { step: 5, fearScore: 6, date: "2026-12-01" },
    { step: 6, fearScore: 4, date: "2026-12-03" },
  ],
  steps: [
    { id: 1, title: "الحديث عن الظلام", completedAt: "2026-11-21" },
    { id: 2, title: "إطفاء ضوء واحد", completedAt: "2026-11-26" },
    { id: 3, title: "الجلوس في غرفة خافتة", completedAt: "2026-12-01" },
    {
      id: 4,
      title: "الدخول لغرفة مظلمة مع ولي الأمر",
      completedAt: "2026-12-03",
    },
  ],
  stars: {
    total: 12,
    items: [
      { reason: "إكمال خطوة", amount: 4, date: "2026-12-03" },
      { reason: "محاولة جديدة", amount: 3, date: "2026-12-01" },
      { reason: "إكمال خطوة", amount: 5, date: "2026-11-29" },
    ],
  },
};

export const fmt = (d, opts = { day: "numeric", month: "short" }) =>
  new Date(d).toLocaleDateString("ar-EG-u-nu-latn", opts);
