// כל הנתונים כאן לדוגמה, חוץ משניים:
// 1. האירוע של 30.11 ב-10:00 "איך לנהל פרויקט שלם עם Claude Code".
// 2. המפגש הבא, שבוע בדיוק אחריו (7.12 ב-10:00), שאליו סופרים לאחור.
const COMMUNITY = {
  // "היום" של ההדגמה: העמוד מתחיל את השעון ב-30.11.2026 בשעה 10:00
  demoNow: "2026-11-30T10:00:00",
  nextMeetingId: "e-next",

  fields: {
    automation: { label: "אוטומציה", icon: "M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" },
    ai:         { label: "בינה מלאכותית", icon: "M9 3h6v3H9zM5 6h14v12H5zM9 11h.01M15 11h.01M9 15h6M12 18v3" },
    dev:        { label: "פיתוח", icon: "M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" },
    design:     { label: "עיצוב", icon: "M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3" },
    marketing:  { label: "שיווק דיגיטלי", icon: "M3 11v2l13 5V6L3 11zM16 9h2a3 3 0 0 1 0 6h-2M6 13l1 6h3l-1-5" },
    pm:         { label: "ניהול פרויקטים", icon: "M4 5h16v15H4zM4 9h16M9 3v4M15 3v4M8 13h3M8 16h6" }
  },

  events: [
    { id: "e1", date: "2026-11-03", time: "19:30", title: "ערב היכרות: אוטומציות קטנות שחוסכות שעות", place: "זום" },
    { id: "e2", date: "2026-11-10", time: "20:00", title: "סדנת Make למתחילות", place: "תל אביב" },
    { id: "e3", date: "2026-11-17", time: "19:00", title: "בונות בוט שירות לקוחות", place: "זום" },
    { id: "e4", date: "2026-11-24", time: "10:00", title: "בוקר נטוורקינג וקפה", place: "ירושלים" },
    { id: "e-today", date: "2026-11-30", time: "10:00", title: "איך לנהל פרויקט שלם עם Claude Code", place: "זום", real: true },
    { id: "e-next", date: "2026-12-07", time: "10:00", title: "המפגש הבא של הקהילה", place: "זום", real: true },
    { id: "e5", date: "2026-12-14", time: "19:30", title: "טבלאות חכמות ב-Airtable", place: "בני ברק" },
    { id: "e6", date: "2026-12-21", time: "20:00", title: "מעבדת פרומפטים: כותבות הנחיות טובות", place: "זום" },
    { id: "e7", date: "2026-12-28", time: "10:00", title: "סיכום שנה: מה בנינו ומה הלאה", place: "פתח תקווה" }
  ],

  members: [
    { name: "רות כהן", field: "automation", city: "ירושלים", skills: ["Make", "Zapier", "Google Sheets"] },
    { name: "מיכל לוי", field: "ai", city: "בני ברק", skills: ["Claude", "פרומפטים", "סוכנים"] },
    { name: "שירה אברהם", field: "dev", city: "פתח תקווה", skills: ["JavaScript", "Python", "API"] },
    { name: "נעמה פרידמן", field: "design", city: "מודיעין עילית", skills: ["Figma", "UX", "מיתוג"] },
    { name: "אסתר מזרחי", field: "marketing", city: "אשדוד", skills: ["דיוור", "תוכן", "אנליטיקס"] },
    { name: "חנה רוזן", field: "pm", city: "בית שמש", skills: ["Monday", "אפיון", "ניהול צוות"] },
    { name: "יעל גרין", field: "automation", city: "חיפה", skills: ["n8n", "Webhooks", "CRM"] },
    { name: "דבורה שטרן", field: "ai", city: "ירושלים", skills: ["סיכום מסמכים", "Claude Code", "אוטומציה"] },
    { name: "לאה ברגר", field: "dev", city: "רחובות", skills: ["React", "HTML/CSS", "GitHub"] },
    { name: "תמר וייס", field: "design", city: "אלעד", skills: ["Canva", "מצגות", "אינפוגרפיקה"] },
    { name: "שרה כץ", field: "marketing", city: "נתניה", skills: ["דפי נחיתה", "SEO", "וואטסאפ עסקי"] },
    { name: "רבקה אוחיון", field: "pm", city: "באר שבע", skills: ["Airtable", "תהליכי עבודה", "הדרכה"] },
    { name: "בתיה שפירא", field: "automation", city: "ביתר עילית", skills: ["Make", "Airtable", "חשבוניות"] },
    { name: "אורית דהן", field: "ai", city: "קריית גת", skills: ["צ'אטבוטים", "תמלול", "פרומפטים"] }
  ],

  // טיפ אחד לכל יום, מתחלף לפי התאריך
  tips: [
    "טיפ: לפני שבונים אוטומציה, כותבים במשפט אחד מה היא חוסכת.",
    "טיפ: תהליך שחוזר שלוש פעמים בשבוע שווה אוטומציה.",
    "טיפ: תנו ל-Claude דוגמה אחת טובה, והתוצאה תשתפר מאוד.",
    "טיפ: שמרו כל אוטומציה עם שם ברור ותיאור קצר.",
    "טיפ: בדקו כל תהליך חדש על נתוני דוגמה לפני שמפעילים באמת.",
    "טיפ: אפיון קצר וברור חוסך שעות של תיקונים.",
    "טיפ: שאלה טובה בקהילה עוזרת גם לחברה הבאה."
  ]
};
