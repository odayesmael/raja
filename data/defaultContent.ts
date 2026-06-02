import { ContentItem, ContentType, PublishStatus } from '../types';

export const DEFAULT_CONTENT: ContentItem[] = [
  {
    id: 'content_default_1',
    title: 'تراتيل الرمال',
    titleEn: 'Hymns of the Sands',
    type: ContentType.NOVEL,
    description: 'رواية ملحمية تستكشف الهوية التونسية عبر أجيال متعاقبة، تمزج بين الواقعية السحرية والتاريخ العريق.',
    descriptionEn: 'An epic novel exploring Tunisian identity across successive generations, blending magical realism with ancient history.',
    coverImage: 'https://images.unsplash.com/photo-1543004218-29471f349dd5?q=80&w=2000',
    author: 'رجاء شعباني',
    year: 2026,
    rating: 4.9,
    tags: ['رواية', 'تاريخ', 'سحرية'],
    tagsEn: ['Novel', 'History', 'Magical'],
    pages: [
      'كانت الشمس تميل للغروب فوق شواطئ قرطاج، ترسم ظلالاً طويلة لمستقبل مجهول...',
      'في هذا المكان، تلتقي صرخات الماضي بهمسا الحاضر، لتصنع نسيجاً لا ينقطع من الحكايات.',
      'رجاء لم تكن تعلم أن الحقيبة التي وجدتها تحت الدرج ستقلب موازين حياتها تماماً.'
    ],
    pagesEn: [
      'The sun was tilting toward sunset over the shores of Carthage, casting long shadows of an unknown future...',
      'In this place, the cries of the past meet the whispers of the present, weaving an endless tapestry of stories.',
      'Raja did not know that the bag she found under the stairs would completely turn her life upside down.'
    ],
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
    status: PublishStatus.PUBLISHED
  },
  {
    id: 'content_default_2',
    title: 'سوسيولوجيا الهامش',
    titleEn: 'Sociology of the Margin',
    type: ContentType.RESEARCH,
    description: 'دراسة نقدية في تحولات المجتمع التونسي المعاصر وصوت الفئات غير الممثلة في المشهد العام.',
    descriptionEn: 'A critical study on the transformations of contemporary Tunisian society and the voice of unrepresented groups in the public sphere.',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=2000',
    author: 'رجاء شعباني',
    year: 2025,
    rating: 4.8,
    tags: ['بحث', 'اجتماع', 'تونس'],
    tagsEn: ['Research', 'Sociology', 'Tunisia'],
    pages: [
      'مقدمة البحث: إن التغيرات الهيكلية التي شهدتها العقود الأخيرة تستوجب إعادة نظر جذرية في مفهوم "الهامش"...',
      'الفصل الأول: تحليل ديمغرافي للقوى العاملة في المناطق الداخلية...',
      'خلاصة الدراسة: لا بد من عقد اجتماعي جديد يعيد الاعتبار لكل صوت.'
    ],
    pagesEn: [
      'Introduction: The structural changes witnessed in recent decades require a radical reconsideration of the concept of "the margin"...',
      'Chapter One: Demographic analysis of the workforce in interior regions...',
      'Conclusion: A new social contract is needed that restores dignity to every voice.'
    ],
    createdAt: new Date('2025-06-20'),
    updatedAt: new Date('2025-06-20'),
    status: PublishStatus.PUBLISHED
  },
  {
    id: 'content_default_3',
    title: 'أوراق الياسمين',
    titleEn: 'Jasmine Papers',
    type: ContentType.ARTICLE,
    description: 'مجموعة من المقالات الفلسفية التي تتناول مفهوم الحرية والجمال في عالم رقمي متسارع.',
    descriptionEn: 'A collection of philosophical articles exploring the concepts of freedom and beauty in a fast-paced digital world.',
    coverImage: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=2000',
    author: 'رجاء شعباني',
    year: 2024,
    rating: 4.7,
    tags: ['فلسفة', 'مقالات', 'رقمي'],
    tagsEn: ['Philosophy', 'Articles', 'Digital'],
    pages: [
      'المقال الأول: حين تذبل الحقيقة في مرآة الشاشات الباردة...',
      'لماذا نحتاج للعودة إلى الطبيعة في عصر الذكاء الاصطناعي؟'
    ],
    pagesEn: [
      'Article One: When truth withers in the mirror of cold screens...',
      'Why do we need to return to nature in the age of artificial intelligence?'
    ],
    createdAt: new Date('2024-09-10'),
    updatedAt: new Date('2024-09-10'),
    status: PublishStatus.PUBLISHED
  },
  {
    id: 'content_default_4',
    title: 'ظلال الأندلس',
    titleEn: 'Shadows of Andalusia',
    type: ContentType.NOVEL,
    description: 'رحلة عبر الزمن تستعيد أمجاداً منسية وتقدم رؤية معاصرة للتعايش والحضارة.',
    descriptionEn: 'A journey through time that revives forgotten glories and offers a contemporary vision of coexistence and civilization.',
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2000',
    author: 'رجاء شعباني',
    year: 2023,
    rating: 4.9,
    tags: ['تاريخ', 'أندلس', 'رواية'],
    tagsEn: ['History', 'Andalusia', 'Novel'],
    pages: ['بداية الحكاية تبدأ من قرطبة، حيث كان العلم نوراً يضيء دروب العالم المظلم...'],
    pagesEn: ['The story begins in Córdoba, where knowledge was a light illuminating the paths of a dark world...'],
    createdAt: new Date('2023-03-05'),
    updatedAt: new Date('2023-03-05'),
    status: PublishStatus.PUBLISHED
  },
  {
    id: 'content_default_5',
    title: 'المغرب لا يحتضن كأس أفريقيا فقط بل ذاكرتنا',
    titleEn: 'Morocco Hosts Not Just the Africa Cup, But Our Memory',
    type: ContentType.ARTICLE,
    description: 'مقالة نقدية تحليلية حول البعد الثقافي والذاكرة المغاربية المشتركة من خلال المحافل الرياضية.',
    descriptionEn: 'A critical analytical article on the cultural dimension and shared Maghreb memory through sporting events.',
    coverImage: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=2000',
    author: 'رجاء شعباني',
    year: 2025,
    rating: 5.0,
    tags: ['ذاكرة', 'المغرب الكبير', 'رياضة وثقافة'],
    tagsEn: ['Memory', 'Greater Maghreb', 'Sports & Culture'],
    externalUrl: 'https://arabi21.com/story/1728113/%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8-%D9%84%D8%A7-%D9%8A%D8%AD%D8%AA%D8%B6%D9%86-%D9%83%D8%A3%D8%B3-%D8%A3%D9%81%D8%B1%D9%8A%D9%82%D9%8A%D8%A7-%D9%81%D9%82%D8%B7-%D8%A8%D9%84-%D9%8A%D8%AD%D8%AA%D8%B6%D9%86-%D8%B0%D8%A7%D9%83%D8%B1%D8%AA%D9%86%D8%A7-%D8%A7%D9%84%D9%85%D8%BA%D8%A7%D8%B1%D8%A8%D9%8A%D8%A9',
    sourceName: 'Arabi 21',
    pages: [
      'المغرب اليوم ليس مجرد ساحة رياضية، بل هو جسر يربط ذاكرتنا الجماعية التونسية والجزائرية والمغربية...',
      'إن احتضان كأس أفريقيا يتجاوز التنظيم اللوجستي إلى استحضار روح "المغرب الكبير" في وعي الجيل الجديد.',
      'رجاء شعباني تحلل كيف تتحول الكرة من مجرد لعبة إلى أداة سوسيولوجية لاستعادة الهوية.'
    ],
    pagesEn: [
      'Morocco today is not just a sports arena, but a bridge connecting our collective Tunisian, Algerian, and Moroccan memory...',
      'Hosting the Africa Cup goes beyond logistical organization to evoke the spirit of the "Greater Maghreb" in the consciousness of the new generation.',
      'Raja Chaabani analyzes how football transforms from a mere game into a sociological tool for reclaiming identity.'
    ],
    createdAt: new Date('2025-01-20'),
    updatedAt: new Date('2025-01-20'),
    status: PublishStatus.PUBLISHED
  }
];
