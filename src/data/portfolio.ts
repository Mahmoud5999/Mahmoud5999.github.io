const base = import.meta.env.BASE_URL;

/** يضيف BASE_URL لأي asset عشان الموقع يشتغل صح حتى لو اتنشر على subpath */
export const asset = (path: string) => `${base}${path}`;

export const profile = {
  nameAr: 'محمود محمد غانم',
  nameEn: 'Mahmoud Mohamed Ghanem',
  faculty: 'كلية تكنولوجيا الإدارة ونظم المعلومات — جامعة بورسعيد',
  cohort: '2027',
  studyYears: '2023 — 2027',
  email: 'mahmodghanem991@gmail.com',
  location: 'الغربية، مصر',
} as const;

export const socialLinks = {
  github: { label: 'github.com/Mahmoud5999', url: 'https://github.com/Mahmoud5999' },
  linkedin: {
    label: 'mahmoud-mohamed',
    url: 'https://www.linkedin.com/in/mahmoud-mohamed-9380712b9',
  },
  facebook: { label: 'محمود غانم', url: 'https://www.facebook.com/mahmod.ghanem.2025' },
  instagram: { label: 'gh3nem_m', url: 'https://www.instagram.com/gh3nem_m' },
} as const;

export const cvUrl = asset('cv.html');

export const navItems = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'عني' },
  { id: 'skills', label: 'مهاراتي' },
  { id: 'projects', label: 'مشاريعي' },
  { id: 'certs', label: 'شهادات' },
  { id: 'contact', label: 'تواصل' },
] as const;

export const skills = [
  { name: 'HTML', level: 'متقدم' },
  { name: 'CSS', level: 'متقدم' },
  { name: 'JavaScript / React', level: 'أساسيات' },
  { name: 'TypeScript', level: 'أساسيات' },
  { name: 'Montage', level: 'مونتاج فيديو' },
  { name: 'Excel', level: 'متقن' },
  { name: 'Word', level: 'متقن' },
  { name: 'AI Tools', level: 'أدوات ذكاء اصطناعي' },
];

export const futureSkills = [
  { name: 'Cybersecurity', ar: 'الأمن السيبراني' },
  { name: 'Advanced Montage', ar: 'مونتاج احترافي' },
];

export type Project = {
  id: string;
  title: string;
  year?: string;
  desc: string;
  tech: string[];
  live?: boolean;
};

export const projects: Project[] = [
  {
    id: '001',
    title: 'موقعي الشخصي — أول مشروع',
    year: '2026',
    live: true,
    desc: 'ده أول موقع أعمله من الصفر. هدفه بسيط: أعرض نفسي ومهاراتي وأبدأ أبني portfolio حقيقي. ثيم داكن وفاتح، عربي RTL، Minimal.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: '002',
    title: 'مشروع كورس Internet Applications',
    year: '2024',
    desc: 'موقع ثابت (Static Website) بـ HTML و CSS كجزء من مشروع الكلية. التركيز كان على واجهة نظيفة ومنظمة سهلة الاستخدام، مع استخدام flexbox والتنسيق المتقدم للنصوص.',
    tech: ['HTML', 'CSS'],
  },
  {
    id: '003',
    title: 'مقاطع مونتاج',
    desc: 'فيديوهات قصيرة معدّة لأغراض إعلانية وتعليمية — مونتاج، موشن بسيط، واختيار موسيقى يناسب المحتوى.',
    tech: ['Montage'],
  },
  {
    id: '004',
    title: 'معالجة بيانات بـ Excel',
    desc: 'جداول وتقارير متقدمة: صيغ شرطية، Pivot Tables، وعرض بيانات واضح وسهل المتابعة.',
    tech: ['Excel'],
  },
];

export const certifications = [
  {
    name: 'HCIA-AI',
    org: 'Huawei',
    desc: 'Huawei Certified ICT Associate, Artificial Intelligence — أساسيات الذكاء الاصطناعي والتعلم الآلي ومنصات تطوير هواوي.',
  },
  {
    name: 'Digital Marketing Fundamentals',
    org: 'كورس الكلية',
    desc: 'أساسيات التسويق الرقمي: تسويق اجتماعي، SEO، محتوى، إيميل، إعلانات مدفوعة وتحليلات تسويقية.',
  },
];
