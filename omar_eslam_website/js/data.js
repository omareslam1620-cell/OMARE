/* ============================================================
   Omar Eslam Code Studio — Mock data layer
   Mirrors the same demo dataset as the Flutter app so both
   versions feel identical. Swap DB.* functions for real API /
   Firestore calls when going to production.
   ============================================================ */

const LANGUAGES = [
  { id: 'python', name: 'Python', icon: 'data_object', color: '#3776AB', lessons: 42, courses: 5 },
  { id: 'html', name: 'HTML', icon: 'html', color: '#E44D26', lessons: 18, courses: 3 },
  { id: 'css', name: 'CSS', icon: 'css', color: '#1572B6', lessons: 24, courses: 3 },
  { id: 'javascript', name: 'JavaScript', icon: 'javascript', color: '#C9A400', lessons: 36, courses: 6 },
  { id: 'cpp', name: 'C++', icon: 'memory', color: '#00599C', lessons: 30, courses: 4 },
  { id: 'csharp', name: 'C#', icon: 'code', color: '#9B4F96', lessons: 28, courses: 4 },
  { id: 'java', name: 'Java', icon: 'coffee', color: '#EA2D2E', lessons: 34, courses: 5 },
  { id: 'dart', name: 'Dart', icon: 'circle', color: '#0175C2', lessons: 20, courses: 2 },
  { id: 'flutter', name: 'Flutter', icon: 'flutter_dash', color: '#02569B', lessons: 32, courses: 4 },
  { id: 'sql', name: 'SQL', icon: 'database', color: '#4479A1', lessons: 16, courses: 2 },
];

function demoLessons(prefix) {
  return [
    { id: 'l1', title: `${prefix} عن مقدمة`, duration: '8:12', type: 'video', status: 'completed' },
    { id: 'l2', title: `${prefix} تثبيت`, duration: '5:24', type: 'reading', status: 'completed' },
    { id: 'l3', title: 'المتغيرات وأنواع البيانات', duration: '12:45', type: 'interactive', status: 'completed' },
    { id: 'l4', title: 'العمليات الحسابية', duration: '6:30', type: 'interactive', status: 'completed' },
    { id: 'l5', title: 'إدخال وإخراج البيانات', duration: '7:10', type: 'video', status: 'unlocked' },
    { id: 'l6', title: `${prefix} في الشروط`, duration: '10:20', type: 'interactive', status: 'locked' },
    { id: 'l7', title: 'الحلقات التكرارية', duration: '13:15', type: 'challenge', status: 'locked' },
  ];
}

const COURSES = [
  { id: 'python-beginners', title: 'Python للمبتدئين', subtitle: 'تعلم الأساسيات من الصفر حتى الاحتراف',
    description: 'دورة شاملة لتعلم لغة Python من الصفر حتى الاحتراف. ستتعلم أساسيات البرمجة، الشروط، أنواع البيانات، الحلقات، الدوال والمزيد من الأمثلة العملية.',
    languageId: 'python', color: '#3776AB', icon: 'data_object', level: 'beginner',
    hours: 8, lessonsCount: 24, rating: 4.8, students: 12400, popular: true, progress: 0.24, completedLessons: 6,
    price: 19.99, originalPrice: 34.99,
    learn: ['شروحات مبسطة', 'تمارين عملية بعد كل درس', 'مشاريع حقيقية', 'شهادة إتمام الدورة'],
    lessons: demoLessons('Python') },
  { id: 'html-basics', title: 'أساسيات HTML5', subtitle: 'ابنِ صفحات الويب من الصفر',
    description: 'تعلم بناء هيكل صفحات الويب باستخدام أحدث معايير HTML5 مع أمثلة تطبيقية.',
    languageId: 'html', color: '#E44D26', icon: 'html', level: 'beginner',
    hours: 5, lessonsCount: 18, rating: 4.6, students: 8900, popular: false, progress: 0.6, completedLessons: 11,
    price: 0, originalPrice: null,
    learn: ['الوسوم الأساسية', 'النماذج والجداول', 'الوسائط المتعددة', 'أفضل الممارسات'],
    lessons: demoLessons('HTML') },
  { id: 'css-mastery', title: 'احتراف CSS3', subtitle: 'تصميمات عصرية ومتجاوبة',
    description: 'من التنسيق الأساسي إلى Flexbox و Grid والانيميشن المتقدم.',
    languageId: 'css', color: '#1572B6', icon: 'css', level: 'intermediate',
    hours: 7, lessonsCount: 22, rating: 4.7, students: 7300, popular: false, progress: 0, completedLessons: 0,
    price: 14.99, originalPrice: null,
    learn: ['Flexbox & Grid', 'Responsive Design', 'Animations', 'CSS Variables'],
    lessons: demoLessons('CSS') },
  { id: 'js-complete', title: 'JavaScript الشامل', subtitle: 'من الصفر إلى الاحتراف',
    description: 'دورة متكاملة تغطي أساسيات JavaScript وحتى المفاهيم المتقدمة كـ Async/Await و DOM.',
    languageId: 'javascript', color: '#C9A400', icon: 'javascript', level: 'intermediate',
    hours: 11, lessonsCount: 36, rating: 4.9, students: 15600, popular: true, progress: 0, completedLessons: 0,
    price: 24.99, originalPrice: 39.99,
    learn: ['DOM Manipulation', 'ES6+', 'Async/Await', 'مشاريع تفاعلية'],
    lessons: demoLessons('JavaScript') },
  { id: 'cpp-foundations', title: 'أساسيات ++C', subtitle: 'البرمجة الكائنية من الصفر',
    description: 'تعلم أساسيات لغة C++ والبرمجة الكائنية والذاكرة والمؤشرات.',
    languageId: 'cpp', color: '#00599C', icon: 'memory', level: 'advanced',
    hours: 14, lessonsCount: 30, rating: 4.5, students: 4200, popular: false, progress: 0, completedLessons: 0,
    price: 29.99, originalPrice: null,
    learn: ['OOP', 'Pointers & Memory', 'STL', 'مشاريع نظم'],
    lessons: demoLessons('C++') },
  { id: 'csharp-dotnet', title: 'C# و .NET', subtitle: 'بناء تطبيقات احترافية',
    description: 'تعلم C# لبناء تطبيقات سطح مكتب وويب باستخدام .NET.',
    languageId: 'csharp', color: '#9B4F96', icon: 'code', level: 'intermediate',
    hours: 10, lessonsCount: 28, rating: 4.6, students: 3800, popular: false, progress: 0, completedLessons: 0,
    price: 24.99, originalPrice: null,
    learn: ['OOP في C#', 'LINQ', 'ASP.NET Core', 'مشاريع عملية'],
    lessons: demoLessons('C#') },
  { id: 'java-core', title: 'Java الأساسية', subtitle: 'أساس تطوير تطبيقات الأندرويد',
    description: 'تعلم أساسيات Java القوية والمستخدمة في تطوير الأندرويد والأنظمة الكبرى.',
    languageId: 'java', color: '#EA2D2E', icon: 'coffee', level: 'beginner',
    hours: 12, lessonsCount: 34, rating: 4.7, students: 9100, popular: false, progress: 0, completedLessons: 0,
    price: 22.99, originalPrice: null,
    learn: ['OOP', 'Collections', 'Exception Handling', 'مشاريع تطبيقية'],
    lessons: demoLessons('Java') },
  { id: 'dart-essentials', title: 'أساسيات Dart', subtitle: 'الخطوة الأولى نحو Flutter',
    description: 'تعلم لغة Dart الحديثة استعداداً لبناء تطبيقات Flutter.',
    languageId: 'dart', color: '#0175C2', icon: 'circle', level: 'beginner',
    hours: 6, lessonsCount: 20, rating: 4.8, students: 6700, popular: false, progress: 0, completedLessons: 0,
    price: 0, originalPrice: null,
    learn: ['Null Safety', 'Async Programming', 'OOP في Dart', 'تمارين عملية'],
    lessons: demoLessons('Dart') },
  { id: 'flutter-apps', title: 'تطوير تطبيقات Flutter', subtitle: 'ابنِ تطبيقك الأول',
    description: 'دورة شاملة لبناء تطبيقات جوال احترافية بإطار عمل Flutter.',
    languageId: 'flutter', color: '#02569B', icon: 'flutter_dash', level: 'advanced',
    hours: 16, lessonsCount: 32, rating: 4.9, students: 11200, popular: true, progress: 0, completedLessons: 0,
    price: 29.99, originalPrice: 44.99,
    learn: ['Widgets', 'State Management', 'Firebase Integration', 'نشر التطبيقات'],
    lessons: demoLessons('Flutter') },
  { id: 'sql-databases', title: 'قواعد البيانات SQL', subtitle: 'إدارة والاستعلام عن البيانات',
    description: 'تعلم كتابة استعلامات SQL وتصميم قواعد البيانات العلائقية.',
    languageId: 'sql', color: '#4479A1', icon: 'database', level: 'beginner',
    hours: 6, lessonsCount: 16, rating: 4.6, students: 5300, popular: false, progress: 0, completedLessons: 0,
    price: 12.99, originalPrice: null,
    learn: ['SELECT & JOIN', 'تصميم الجداول', 'Indexes', 'استعلامات متقدمة'],
    lessons: demoLessons('SQL') },
];

const ACHIEVEMENTS = [
  { id: 'first_lesson', title: 'الخطوة الأولى', desc: 'أكمل أول درس لك', icon: 'flag', color: '#1348C7', earned: true },
  { id: 'week_streak', title: 'أسبوع من التتابع', desc: '7 أيام متتالية من التعلم', icon: 'local_fire_department', color: '#FF8A1E', earned: true },
  { id: 'first_course', title: 'دورة مكتملة', desc: 'أكمل أول دورة كاملة', icon: 'school', color: '#17B26A', earned: true },
  { id: 'quiz_master', title: 'سيد الاختبارات', desc: 'اجتز 10 اختبارات بنجاح', icon: 'quiz', color: '#2E90FA', earned: false, progress: 0.6 },
  { id: 'code_warrior', title: 'محارب الكود', desc: 'حل 20 تحدياً برمجياً', icon: 'terminal', color: '#9B4F96', earned: false, progress: 0.3 },
  { id: 'polyglot', title: 'متعدد اللغات', desc: 'ابدأ التعلم في 5 لغات مختلفة', icon: 'language', color: '#EA2D2E', earned: false, progress: 0.4 },
  { id: 'month_streak', title: 'شهر كامل 🔥', desc: '30 يوم متتالي من التعلم', icon: 'whatshot', color: '#F04438', earned: false, progress: 0.23 },
  { id: 'early_bird', title: 'الطائر المبكر', desc: 'تعلم قبل الساعة 8 صباحاً 5 مرات', icon: 'wb_sunny', color: '#F79009', earned: false, progress: 0.8 },
];

const CERTIFICATES = [
  { id: 'cert1', course: 'أساسيات HTML5', date: '12 يونيو 2026', color: '#E44D26' },
  { id: 'cert2', course: 'Python للمبتدئين', date: '2 يوليو 2026', color: '#3776AB' },
];

const NOTIFICATIONS = [
  { id: 'n1', title: 'حافظ على تتابعك! 🔥', body: 'لا تنسَ إكمال درسك اليومي للحفاظ على تتابع 7 أيام.', type: 'streak', hoursAgo: 2, read: false },
  { id: 'n2', title: 'إنجاز جديد! 🏆', body: 'حصلت على شارة "أسبوع من التتابع". أحسنت!', type: 'achievement', hoursAgo: 6, read: false },
  { id: 'n3', title: 'درس جديد متاح', body: 'تمت إضافة درس جديد في دورة JavaScript الشامل.', type: 'course', hoursAgo: 26, read: true },
  { id: 'n4', title: 'تذكير بالتعلم', body: 'مرت 3 أيام منذ آخر جلسة تعلم. عد الآن!', type: 'reminder', hoursAgo: 50, read: true },
];

const QUIZ_QUESTIONS = [
  { q: 'ما هي الدالة المستخدمة لطباعة نص في Python؟', options: ['echo()', 'print()', 'console.log()', 'printf()'], correct: 1,
    explain: 'دالة print() هي الطريقة القياسية لطباعة المخرجات في Python.' },
  { q: 'أي مما يلي نوع بيانات صحيح في Python؟', options: ['int', 'varchar', 'number', 'text'], correct: 0,
    explain: 'int هو نوع بيانات الأعداد الصحيحة في Python.' },
  { q: 'كيف تكتب حلقة for تكرر 5 مرات؟', options: ['for i in range(5):', 'loop(5):', 'for(i=0;i<5;i++)', 'repeat 5:'], correct: 0,
    explain: 'تستخدم range(5) لإنشاء تسلسل من 5 عناصر (0 إلى 4).' },
  { q: 'ما ناتج: 3 + 2 * 2 ؟', options: ['10', '7', '12', '9'], correct: 1,
    explain: 'حسب أولوية العمليات، الضرب يُنفذ أولاً: 2*2=4 ثم 3+4=7.' },
];

const CHALLENGES = [
  { id: 'c1', title: 'اطبع جدول الضرب', desc: 'اكتب دالة Python تطبع جدول الضرب لأي رقم.', lang: 'python', difficulty: 'سهل', xp: 50,
    code: 'def multiplication_table(n):\n    # اكتب الكود هنا\n    pass' },
  { id: 'c2', title: 'تحقق من الأعداد الأولية', desc: 'اكتب دالة JavaScript تتحقق ما إذا كان الرقم أولياً.', lang: 'javascript', difficulty: 'متوسط', xp: 60,
    code: 'function isPrime(n) {\n  // اكتب الكود هنا\n}' },
  { id: 'c3', title: 'بطاقة CSS متجاوبة', desc: 'صمم بطاقة منتج متجاوبة باستخدام Flexbox.', lang: 'css', difficulty: 'سهل', xp: 40,
    code: '.card {\n  /* اكتب الكود هنا */\n}' },
  { id: 'c4', title: 'استعلام SQL متقدم', desc: 'اجلب أفضل 5 طلاب حسب مستوى الخبرة.', lang: 'sql', difficulty: 'متوسط', xp: 55,
    code: 'SELECT ...' },
];

const CODE_STARTERS = {
  python: 'name = "Omar"\nprint(f"Hello, {name}!")\n\nfor i in range(3):\n    print("Learning Python 🐍", i)',
  html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Hello, Code Studio!</h1>\n  </body>\n</html>',
  css: '.card {\n  border-radius: 16px;\n  background: linear-gradient(135deg, #1348C7, #3B6BFF);\n  padding: 20px;\n}',
  javascript: 'const greet = (name) => `Hello, ${name}!`;\nconsole.log(greet("Omar"));',
  cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, C++!" << endl;\n    return 0;\n}',
  csharp: 'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, C#!");\n    }\n}',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}',
  dart: 'void main() {\n  final name = "Omar";\n  print("Hello, $name!");\n}',
  sql: "SELECT name, level FROM students WHERE level > 10 ORDER BY level DESC;",
};

const DB = {
  getCourse: (id) => COURSES.find(c => c.id === id),
  coursesByLanguage: (langId) => COURSES.filter(c => c.languageId === langId),
  popularCourses: () => COURSES.filter(c => c.popular),
  inProgressCourses: () => COURSES.filter(c => c.progress > 0 && c.progress < 1),
  search: (q) => {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return COURSES.filter(c => c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q) || c.languageId.includes(q));
  },
  levelLabel: (lvl) => ({ beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' }[lvl] || lvl),
};
