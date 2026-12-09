export const school = {
  whatsappNumber: '20XXXXXXXXXX',
  districtMap: 'https://maps.google.com/maps?q=New%20Cairo%2C%20Egypt&t=&z=12&ie=UTF8&iwloc=&output=embed',
  sessions: '2027–2028',
  ages: { min: 2, max: 19 },
  photoLicense: 'https://www.pexels.com/license/',
  facts: [4, 2, 12],
  reasonsPhotos: ['library', 'science', 'art'],
  gallery: ['library', 'classroom', 'art', 'science'],
  photos: {
    hero: 256395, programs: 8617942, admissions: 289737, campus: 1370292, news: 19598120, contact: 207691,
    library: 1370292, classroom: 256395, art: 19598120, science: 2280571,
  },
  stages: [
    { key: 'kg', tuition: 68000, grades: ['KG1', 'KG2'] },
    { key: 'primary', tuition: 79000, grades: [1, 2, 3, 4, 5, 6] },
    { key: 'preparatory', tuition: 91000, grades: [7, 8, 9] },
    { key: 'secondary', tuition: 105000, grades: [10, 11, 12] },
  ],
};

export const content = {
  ar: {
    school: 'مدرسة هورايزن للغات', brand: 'هورايزن', subbrand: 'مدرسة للغات',
    description: 'مدرسة دولية خاصة في القاهرة، من رياض الأطفال إلى الثانوية.',
    nav: { home: 'الرئيسية', programs: 'المراحل الدراسية', admissions: 'القبول', campus: 'الحرم والأنشطة', news: 'الأخبار والفعاليات', contact: 'تواصل معنا' },
    locale: 'English', menu: 'القائمة', skip: 'انتقل إلى المحتوى', navigation: 'التنقل الرئيسي',
    apply: 'قدّم طلب التحاق', explore: 'تعرّف على المراحل', location: 'القاهرة الجديدة، مصر', photos: 'صور توضيحية من Pexels', copyright: 'مدرسة هورايزن للغات',
    home: {
      eyebrow: 'مدرسة دولية خاصة في القاهرة',
      title: 'مدرسة هورايزن', accent: 'للغات',
      intro: 'من أول يوم في الروضة إلى آخر يوم في الثانوية، يتعلّم طلابنا بالعربية والإنجليزية ويجدون وقتًا للعلوم والفنون والرياضة.',
      open: 'طلبات الالتحاق', year: 'العام الدراسي',
      stats: ['مراحل دراسية', 'لغتا التعلّم', 'صفًا بعد الروضة'],
      why: 'لماذا تختار هورايزن؟',
      values: [
        ['التعلّم بلغتين', 'يستخدم الطلاب العربية والإنجليزية في القراءة والنقاش وعرض مشروعاتهم.'],
        ['التجربة جزء من الدرس', 'يختبر الطلاب أفكارهم في المعمل، ويكتبون ما لاحظوه ويتناقشون في النتائج.'],
        ['وقت للفنون والحركة', 'يختار الطلاب أنشطة بعد اليوم الدراسي، من الرسم والمسرح إلى الألعاب الجماعية.'],
      ],
    },
    pages: {
      programs: ['المراحل الدراسية', 'أربع مراحل من الروضة إلى الثانوية، مع الرسوم الدراسية السنوية لكل مرحلة.'],
      admissions: ['القبول في هورايزن', 'ابدأ بطلب التحاق، ثم نسّق مع فريق القبول موعدًا للتعرّف على المدرسة.'],
      campus: ['الحرم والأنشطة', 'بين المكتبة والمعمل وغرف الفنون، يجد كل طالب مساحة للقراءة والتجربة والعمل مع زملائه.'],
      news: ['الأخبار والفعاليات', 'مواعيد مقترحة للقاءات الأسر وفعاليات الطلاب خلال العام الدراسي.'],
      contact: ['تواصل مع هورايزن', 'راسل فريق القبول للاستفسار عن المراحل الدراسية أو ترتيب زيارة.'],
    },
    program: {
      title: 'الرسوم الدراسية السنوية', currency: 'جنيه مصري / سنويًا',
      note: 'الرسوم تقديرية لهذا العرض ولا تشمل النقل أو الزي المدرسي.',
      stages: [
        ['رياض الأطفال', 'الروضة الأولى والثانية', 'اللعب والقصص والرسم مدخل إلى القراءة والحساب باللغتين.'],
        ['المرحلة الابتدائية', 'الصفوف ١–٦', 'قراءة يومية وحساب وتجارب علمية بسيطة داخل الفصل.'],
        ['المرحلة الإعدادية', 'الصفوف ٧–٩', 'مشروعات بحثية وعمل معملي وعروض شفوية فردية وجماعية.'],
        ['المرحلة الثانوية', 'الصفوف ١٠–١٢', 'دراسة المواد بتعمّق، مع إرشاد لاختيار التخصص الجامعي.'],
      ],
    },
    admissions: {
      stepsTitle: 'خطوات الالتحاق', formTitle: 'طلب الالتحاق',
      steps: [
        ['أرسل بيانات الطالب', 'اذكر اسم ولي الأمر وعمر الطالب والمرحلة المطلوبة.'],
        ['رتّب زيارة', 'يتواصل فريق القبول معك لتحديد موعد لجولة ومقابلة.'],
        ['استكمل التقييم والمستندات', 'يحدد الفريق التقييم المناسب للمرحلة ويشارك معك قائمة المستندات.'],
        ['أكّد التسجيل', 'بعد القبول، يوضح لك الفريق خطوات تأكيد المقعد وسداد الرسوم.'],
      ],
      fields: ['اسم ولي الأمر', 'عمر الطالب بالسنوات', 'الصف المطلوب'],
      choose: 'اختر الصف', grade: 'الصف', kg: { KG1: 'الروضة الأولى', KG2: 'الروضة الثانية' }, nameError: 'أدخل اسم ولي الأمر.', submit: 'افتح الطلب في واتساب',
      message: 'مرحبًا، أود الاستفسار عن الالتحاق بمدرسة هورايزن للغات.',
      preview: 'الرقم تجريبي. يمكنك معاينة الرسالة في واتساب واختيار المستلم هناك.',
    },
    campus: { title: 'مساحات التعلّم والأنشطة' },
    news: {
      title: 'على تقويم المدرسة',
      items: [
        ['١٦ يناير ٢٠٢٧', 'يوم مفتوح للأسر', 'جولة تعريفية ولقاء مع فريق القبول لمناقشة اختيار المرحلة الدراسية.'],
        ['٢٠ فبراير ٢٠٢٧', 'معرض العلوم', 'يعرض الطلاب تجاربهم ويشرحون للأسر كيف اختبروا أفكارهم.'],
        ['٢٠ مارس ٢٠٢٧', 'لقاء القراءة باللغتين', 'قراءات قصيرة بالعربية والإنجليزية يقدّمها طلاب المرحلة الابتدائية.'],
      ],
    },
    contact: { title: 'موقع المدرسة والتواصل', whatsapp: 'راسلنا عبر واتساب', map: 'خريطة القاهرة الجديدة', area: 'تعرض الخريطة منطقة القاهرة الجديدة بصفة عامة. يُحدّد عنوان الحرم عند تأكيد الزيارة.' },
    alt: { hero: 'صفوف من المقاعد في فصل دراسي', programs: 'معلّم أمام سبورة', admissions: 'كتب ودفاتر على طاولة', campus: 'ممر بين رفوف الكتب', news: 'يد ترسم بالألوان', contact: 'قاعة بمقاعد خشبية', library: 'رفوف كتب في مكتبة', classroom: 'مقاعد في فصل دراسي', art: 'نشاط للرسم بالألوان', science: 'أدوات زجاجية في المعمل' },
  },
  en: {
    school: 'Horizon Language School', brand: 'Horizon', subbrand: 'Language School',
    description: 'A private international school in Cairo, from kindergarten through secondary.',
    nav: { home: 'Home', programs: 'Programs', admissions: 'Admissions', campus: 'Campus & Activities', news: 'News & Events', contact: 'Contact' },
    locale: 'العربية', menu: 'Menu', skip: 'Skip to content', navigation: 'Main navigation',
    apply: 'Start an application', explore: 'Explore programs', location: 'New Cairo, Egypt', photos: 'Illustrative photography from Pexels', copyright: 'Horizon Language School',
    home: {
      eyebrow: 'Private international school in Cairo',
      title: 'Horizon', accent: 'Language School',
      intro: 'From the first day of kindergarten through the end of secondary school, students learn in Arabic and English and make time for science, art and sport.',
      open: 'Applications', year: 'Academic year',
      stats: ['School stages', 'Languages of instruction', 'Grades after KG'],
      why: 'Why families choose Horizon',
      values: [
        ['Learning in two languages', 'Students use Arabic and English to read, discuss ideas and present what they make.'],
        ['Practical science', 'In the lab, students test an idea, record what they observe and discuss the results.'],
        ['Time for art and sport', 'After-school options range from drawing and theatre to team games.'],
      ],
    },
    pages: {
      programs: ['School programs', 'Four stages from kindergarten to secondary school, with annual tuition for each stage.'],
      admissions: ['Admissions at Horizon', 'Start an application, then arrange a visit with the admissions team to get to know the school.'],
      campus: ['Campus & activities', 'From the library and lab to the art room, students have space to read, experiment and work together.'],
      news: ['News & events', 'Proposed dates for family visits and student events throughout the school year.'],
      contact: ['Contact Horizon', 'Message the admissions team to ask about programs or arrange a visit.'],
    },
    program: {
      title: 'Annual tuition', currency: 'EGP per year',
      note: 'Illustrative tuition for this demo. Transport and uniforms are separate.',
      stages: [
        ['Kindergarten', 'KG1 and KG2', 'Play, stories and drawing introduce reading and number skills in both languages.'],
        ['Primary', 'Grades 1–6', 'Daily reading and maths alongside simple classroom science experiments.'],
        ['Preparatory', 'Grades 7–9', 'Research projects, lab work and individual and group presentations.'],
        ['Secondary', 'Grades 10–12', 'In-depth subject study and guidance on university choices.'],
      ],
    },
    admissions: {
      stepsTitle: 'Application steps', formTitle: 'School application',
      steps: [
        ['Share your child’s details', 'Include the parent’s name, your child’s age and the school stage you are applying for.'],
        ['Arrange a visit', 'The admissions team will get in touch to schedule a tour and conversation.'],
        ['Complete the assessment and paperwork', 'The team will explain the assessment for your child’s stage and share a document checklist.'],
        ['Confirm enrolment', 'After acceptance, the team will explain how to confirm your place and pay tuition.'],
      ],
      fields: ['Parent’s name', 'Child’s age in years', 'Requested grade'],
      choose: 'Choose a grade', grade: 'Grade', kg: { KG1: 'KG1', KG2: 'KG2' }, nameError: 'Enter the parent’s name.', submit: 'Open application in WhatsApp',
      message: 'Hello, I would like to ask about admission to Horizon Language School.',
      preview: 'The school number is a placeholder. You can preview the message in WhatsApp and choose a recipient there.',
    },
    campus: { title: 'Spaces for learning and activities' },
    news: {
      title: 'On the school calendar',
      items: [
        ['16 January 2027', 'Family open day', 'Tour the school and meet the admissions team to discuss the right stage for your child.'],
        ['20 February 2027', 'Science fair', 'Students show families their experiments and explain how they tested their ideas.'],
        ['20 March 2027', 'Bilingual reading afternoon', 'Primary students share short readings in Arabic and English.'],
      ],
    },
    contact: { title: 'Location and contact', whatsapp: 'Message us on WhatsApp', map: 'Map of New Cairo', area: 'The map shows the New Cairo area. The campus address is shared when a visit is confirmed.' },
    alt: { hero: 'Rows of desks in a school classroom', programs: 'Teacher in front of a chalkboard', admissions: 'Books and notebooks on a table', campus: 'Aisle between library shelves', news: 'Hand painting with a brush', contact: 'Hall with rows of wooden seats', library: 'Bookshelves in a library', classroom: 'Desks in a classroom', art: 'Painting activity', science: 'Glassware in a science lab' },
  },
};



