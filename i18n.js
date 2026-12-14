/* i18n.js — Многоязычная поддержка портфолио */
(function () {
  'use strict';

  const LANGS = [
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'kk', name: 'Қазақша', flag: '🇰🇿' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  const T = {
    'Главная': { en: 'Home', fr: 'Accueil', de: 'Start', es: 'Inicio', kk: 'Басты бет', zh: '主页', ja: 'ホーム', ko: '홈', hi: 'होम', ar: 'الرئيسية' },
    'Задания': { en: 'Tasks', fr: 'Tâches', de: 'Aufgaben', es: 'Tareas', kk: 'Тапсырмалар', zh: '任务', ja: '課題', ko: '과제', hi: 'कार्य', ar: 'المهام' },
    'База данных и отзывы': { en: 'Database & Reviews', fr: 'Base de données et avis', de: 'Datenbank & Bewertungen', es: 'Base de datos y reseñas', kk: 'Дерекқор және пікірлер', zh: '数据库与评论', ja: 'データベースとレビュー', ko: '데이터베이스 및 리뷰', hi: 'डेटाबेस और समीक्षाएं', ar: 'قاعدة البيانات والمراجعات' },
    'Устройство и обслуживание ПК': { en: 'PC Hardware & Maintenance', fr: 'Matériel PC et maintenance', de: 'PC-Hardware & Wartung', es: 'Hardware de PC y mantenimiento', kk: 'ДК құрылғысы және қызмет көрсету', zh: '电脑硬件与维护', ja: 'PCハードウェアとメンテナンス', ko: 'PC 하드웨어 및 유지보수', hi: 'पीसी हार्डवेयर और रखरखाव', ar: 'أجهزة الكمبيوتر والصيانة' },
    '3D-проект': { en: '3D Project', fr: 'Projet 3D', de: '3D-Projekt', es: 'Proyecto 3D', kk: '3D-жоба', zh: '3D项目', ja: '3Dプロジェクト', ko: '3D 프로젝트', hi: '3D प्रोजेक्ट', ar: 'مشروع ثلاثي الأبعاد' },
    'UX/UI-принципы': { en: 'UX/UI Principles', fr: 'Principes UX/UI', de: 'UX/UI-Prinzipien', es: 'Principios UX/UI', kk: 'UX/UI принциптері', zh: 'UX/UI原则', ja: 'UX/UIの原則', ko: 'UX/UI 원칙', hi: 'UX/UI सिद्धांत', ar: 'مبادئ UX/UI' },
    'HTML и CSS': { en: 'HTML and CSS', fr: 'HTML et CSS', de: 'HTML und CSS', es: 'HTML y CSS', kk: 'HTML және CSS', zh: 'HTML 和 CSS', ja: 'HTMLとCSS', ko: 'HTML과 CSS', hi: 'HTML और CSS', ar: 'HTML و CSS' },
    'Интерактивность': { en: 'Interactivity', fr: 'Interactivité', de: 'Interaktivität', es: 'Interactividad', kk: 'Интерактивтілік', zh: '交互性', ja: 'インタラクティブ性', ko: '상호작용', hi: 'इंटरैक्टिविटी', ar: 'التفاعلية' },
    'Смертельная битва': { en: 'Mortal Kombat', fr: 'Mortal Kombat', de: 'Mortal Kombat', es: 'Mortal Kombat', kk: 'Өліммен күрес', zh: '真人快打', ja: 'モータルコンバット', ko: '모탈 컴뱃', hi: 'मॉर्टल कॉम्बैट', ar: 'مورتال كومبات' },
    'Портфолио практических работ': { en: 'Portfolio of Practical Works', fr: 'Portfolio de travaux pratiques', de: 'Portfolio praktischer Arbeiten', es: 'Portafolio de trabajos prácticos', kk: 'Практикалық жұмыстар портфолиосы', zh: '实践作品集', ja: '実習作品ポートフォリオ', ko: '실습 작품 포트폴리오', hi: 'व्यावहारिक कार्यों का पोर्टफोलियो', ar: 'محفظة الأعمال العملية' },
    'Учебное портфолио · Web-дизайн': { en: 'Educational Portfolio · Web Design', fr: 'Portfolio éducatif · Web design', de: 'Bildungsportfolio · Webdesign', es: 'Portafolio educativo · Diseño web', kk: 'Оқу портфолиосы · Web-дизайн', zh: '教育作品集 · 网页设计', ja: '教育ポートフォリオ · Webデザイン', ko: '교육 포트폴리오 · 웹 디자인', hi: 'शैक्षिक पोर्टफोलियो · वेब डिज़ाइन', ar: 'محفظة تعليمية · تصميم الويب' },
    'Обслуживание компьютерной техники, веб-разработка, дизайн в Figma и 3D-сцены в Blender — всё в одном месте.': {
      en: 'Computer hardware maintenance, web development, Figma design and Blender 3D scenes — all in one place.',
      fr: 'Maintenance du matériel informatique, développement web, design Figma et scènes 3D Blender — tout en un seul endroit.',
      de: 'Computer-Hardware-Wartung, Webentwicklung, Figma-Design und Blender-3D-Szenen — alles an einem Ort.',
      es: 'Mantenimiento de hardware, desarrollo web, diseño en Figma y escenas 3D en Blender — todo en un solo lugar.',
      kk: 'Компьютерлік техниканы қызмет көрсету, веб-әзірлеу, Figma-дағы дизайн және Blender-дегі 3D-сценалар — бәрі бір жерде.',
      zh: '电脑硬件维护、网页开发、Figma设计和Blender 3D场景——尽在一处。',
      ja: 'コンピューターハードウェアのメンテナンス、ウェブ開発、Figmaデザイン、Blender 3Dシーン — すべてが一箇所に。',
      ko: '컴퓨터 하드웨어 유지보수, 웹 개발, Figma 디자인 및 Blender 3D 장면 — 모두 한 곳에.',
      hi: 'कंप्यूटर हार्डवेयर रखरखाव, वेब विकास, Figma डिज़ाइन और Blender 3D दृश्य — सब एक ही जगह पर।',
      ar: 'صيانة أجهزة الكمبيوتر، تطوير الويب، تصميم Figma ومشاهد Blender ثلاثية الأبعاد — كل ذلك في مكان واحد.'
    },
    'Смотреть работы': { en: 'View Works', fr: 'Voir les travaux', de: 'Arbeiten ansehen', es: 'Ver trabajos', kk: 'Жұмыстарды қарау', zh: '查看作品', ja: '作品を見る', ko: '작품 보기', hi: 'कार्य देखें', ar: 'عرض الأعمال' },
    'Об авторе': { en: 'About the Author', fr: "À propos de l'auteur", de: 'Über den Autor', es: 'Sobre el autor', kk: 'Автор туралы', zh: '关于作者', ja: '作者について', ko: '저자 소개', hi: 'लेखक के बारे में', ar: 'عن المؤلف' },
    'Бектас Арнур': { en: 'Bektas Arnur', fr: 'Bektas Arnur', de: 'Bektas Arnur', es: 'Bektas Arnur', kk: 'Бектас Арнур', zh: '贝克塔斯·阿尔努尔', ja: 'ベクタス・アルヌール', ko: '벡타스 아르누르', hi: 'बेक्तास अर्नुर', ar: 'بيكتاس أرنور' },
    ', студент 2 курса, специальность «Web-дизайн». Интересуюсь техникой и ПК-комплектующими.': {
      en: ', 2nd year student, specialty "Web Design". Interested in technology and PC components.',
      fr: ', étudiant de 2e année, spécialité « Web design ». Intéressé par la technique et les composants PC.',
      de: ', Student im 2. Jahr, Fachrichtung „Webdesign“. Interessiere mich für Technik und PC-Komponenten.',
      es: ', estudiante de 2º curso, especialidad «Diseño web». Interesado en tecnología y componentes de PC.',
      kk: ', 2-курс студенті, «Web-дизайн» мамандығы. Техника мен ДК-комплектующиелеріне қызығамын.',
      zh: '，二年级学生，专业为“网页设计”。对技术和电脑配件感兴趣。',
      ja: '、2年生、専門は「Webデザイン」。技術とPCコンポーネントに興味があります。',
      ko: ', 2학년 학생, 전공은 "웹 디자인". 기술과 PC 부품에 관심이 있습니다.',
      hi: ', द्वितीय वर्ष का छात्र, विशेषता "वेब डिज़ाइन"। तकनीक और पीसी घटकों में रुचि है।',
      ar: '، طالب في السنة الثانية، تخصص "تصميم الويب". مهتم بالتقنية ومكونات الكمبيوتر.'
    },
    'О портфолио': { en: 'About the Portfolio', fr: 'À propos du portfolio', de: 'Über das Portfolio', es: 'Sobre el portafolio', kk: 'Портфолио туралы', zh: '关于作品集', ja: 'ポートフォリオについて', ko: '포트폴리오 소개', hi: 'पोर्टफोलियो के बारे में', ar: 'عن المحفظة' },
    'Портфолио практических работ по обслуживанию компьютерной техники, веб-разработке и дизайну. Выберите раздел ниже: от схемы системной платы и диагностики ПК до электронного журнала на JavaScript, макетов в Figma и 3D-сцены в Blender.': {
      en: 'Portfolio of practical works on computer hardware maintenance, web development and design. Choose a section below: from motherboard schematics and PC diagnostics to a JavaScript electronic journal, Figma mockups and a Blender 3D scene.',
      fr: 'Portfolio de travaux pratiques sur la maintenance du matériel informatique, le développement web et le design. Choisissez une section ci-dessous : du schéma de carte mère et du diagnostic PC au journal électronique JavaScript, maquettes Figma et scène 3D Blender.',
      de: 'Portfolio praktischer Arbeiten zu Computer-Hardware-Wartung, Webentwicklung und Design. Wählen Sie einen Abschnitt unten: vom Mainboard-Schema und PC-Diagnose bis zum elektronischen Journal in JavaScript, Figma-Mockups und Blender-3D-Szene.',
      es: 'Portafolio de trabajos prácticos sobre mantenimiento de hardware, desarrollo web y diseño. Elige una sección a continuación: desde el esquema de la placa base y el diagnóstico de PC hasta el diario electrónico en JavaScript, maquetas en Figma y escena 3D en Blender.',
      kk: 'Компьютерлік техниканы қызмет көрсету, веб-әзірлеу және дизайн бойынша практикалық жұмыстар портфолиосы. Төмендегі бөлімді таңдаңыз: жүйелік плата схемасы мен ДК диагностикасынан JavaScript электрондық журналына, Figma макеттеріне және Blender 3D-сценасына дейін.',
      zh: '关于电脑硬件维护、网页开发和设计的实践作品集。请选择下方部分：从主板电路图和电脑诊断到JavaScript电子日志、Figma原型和Blender 3D场景。',
      ja: 'コンピューターハードウェアのメンテナンス、ウェブ開発、デザインに関する実習作品ポートフォリオ。以下のセクションを選択してください：マザーボードの回路図やPC診断から、JavaScriptの電子ジャーナル、Figmaモックアップ、Blender 3Dシーンまで。',
      ko: '컴퓨터 하드웨어 유지보수, 웹 개발 및 디자인에 대한 실습 작품 포트폴리오. 아래 섹션을 선택하세요: 메인보드 회로도와 PC 진단부터 JavaScript 전자 저널, Figma 목업 및 Blender 3D 장면까지.',
      hi: 'कंप्यूटर हार्डवेयर रखरखाव, वेब विकास और डिज़ाइन पर व्यावहारिक कार्यों का पोर्टफोलियो। नीचे एक अनुभाग चुनें: मदरबोर्ड स्कीमैटिक्स और पीसी डायग्नोस्टिक्स से लेकर जावास्क्रिप्ट इलेक्ट्रॉनिक जर्नल, Figma मॉकअप और Blender 3D दृश्य तक।',
      ar: 'محفظة أعمال عملية حول صيانة أجهزة الكمبيوتر وتطوير الويب والتصميم. اختر قسمًا أدناه: من مخططات اللوحة الأم وتشخيص الكمبيوتر إلى دفتر يوميات إلكتروني بلغة JavaScript ونماذج Figma ومشهد Blender ثلاثي الأبعاد.'
    },
    'заданий по ПК': { en: 'PC tasks', fr: 'tâches PC', de: 'PC-Aufgaben', es: 'tareas de PC', kk: 'ДК бойынша тапсырмалар', zh: '电脑任务', ja: 'PC課題', ko: 'PC 과제', hi: 'पीसी कार्य', ar: 'مهام الكمبيوتر' },
    'работ по JavaScript': { en: 'JavaScript works', fr: 'travaux JavaScript', de: 'JavaScript-Arbeiten', es: 'trabajos de JavaScript', kk: 'JavaScript бойынша жұмыстар', zh: 'JavaScript作品', ja: 'JavaScript作品', ko: 'JavaScript 작품', hi: 'JavaScript कार्य', ar: 'أعمال JavaScript' },
    'макета в Figma': { en: 'Figma mockup', fr: 'maquette Figma', de: 'Figma-Mockup', es: 'maqueta de Figma', kk: 'Figma-дағы макет', zh: 'Figma原型', ja: 'Figmaモックアップ', ko: 'Figma 목업', hi: 'Figma मॉकअप', ar: 'نموذج Figma' },
    '3D-сцена в Blender': { en: '3D scene in Blender', fr: 'scène 3D dans Blender', de: '3D-Szene in Blender', es: 'escena 3D en Blender', kk: 'Blender-дегі 3D-сцена', zh: 'Blender中的3D场景', ja: 'Blenderの3Dシーン', ko: 'Blender의 3D 장면', hi: 'Blender में 3D दृश्य', ar: 'مشهد ثلاثي الأبعاد في Blender' },
    'Диагностика ПК': { en: 'PC Diagnostics', fr: 'Diagnostic PC', de: 'PC-Diagnose', es: 'Diagnóstico de PC', kk: 'ДК диагностикасы', zh: '电脑诊断', ja: 'PC診断', ko: 'PC 진단', hi: 'पीसी डायग्नोस्टिक्स', ar: 'تشخيص الكمبيوتر' },
    'УЧЕБНОЕ ПОРТФОЛИО · WEB-ДИЗАЙН': { en: 'EDUCATIONAL PORTFOLIO · WEB DESIGN', fr: 'PORTFOLIO ÉDUCATIF · WEB DESIGN', de: 'BILDUNGSPORTFOLIO · WEBDESIGN', es: 'PORTAFOLIO EDUCATIVO · DISEÑO WEB', kk: 'ОҚУ ПОРТФОЛИОСЫ · WEB-ДИЗАЙН', zh: '教育作品集 · 网页设计', ja: '教育ポートフォリオ · WEBデザイン', ko: '교육 포트폴리오 · 웹 디자인', hi: 'शैक्षिक पोर्टफोलियो · वेब डिज़ाइन', ar: 'محفظة تعليمية · تصميم الويب' },
    'Добро пожаловать в моё портфолио': { en: 'Welcome to my portfolio', fr: 'Bienvenue dans mon portfolio', de: 'Willkommen in meinem Portfolio', es: 'Bienvenido a mi portafolio', kk: 'Менің портфолиома қош келдіңіз', zh: '欢迎来到我的作品集', ja: '私のポートフォリオへようこそ', ko: '내 포트폴리오에 오신 것을 환영합니다', hi: 'मेरे पोर्टफोलियो में आपका स्वागत है', ar: 'مرحبًا بك في محفظتي' },
    'Здесь собраны результаты обучения: практические материалы, интерактивные примеры, дизайн-макеты и 3D-проект. Выберите интересующий раздел в меню «Задания».': {
      en: 'Here are the results of my studies: practical materials, interactive examples, design mockups and a 3D project. Choose the section you are interested in in the "Tasks" menu.',
      fr: 'Voici les résultats de mes études : matériels pratiques, exemples interactifs, maquettes de design et projet 3D. Choisissez la section qui vous intéresse dans le menu « Tâches ».',
      de: 'Hier sind die Ergebnisse meines Studiums: praktische Materialien, interaktive Beispiele, Design-Mockups und ein 3D-Projekt. Wählen Sie den gewünschten Abschnitt im Menü „Aufgaben“.',
      es: 'Aquí están los resultados de mis estudios: materiales prácticos, ejemplos interactivos, maquetas de diseño y un proyecto 3D. Elige la sección que te interese en el menú «Tareas».',
      kk: 'Мұнда оқу нәтижелері жинақталған: практикалық материалдар, интерактивті мысалдар, дизайн-макеттер және 3D-жоба. «Тапсырмалар» мәзірінен қызықтыратын бөлімді таңдаңыз.',
      zh: '这里汇集了我的学习成果：实践材料、交互示例、设计原型和3D项目。请在“任务”菜单中选择您感兴趣的部分。',
      ja: 'ここには学習の成果が集められています：実践的な資料、インタラクティブな例、デザインモックアップ、3Dプロジェクト。「課題」メニューから興味のあるセクションを選択してください。',
      ko: '여기에 학습 결과가 모여 있습니다: 실습 자료, 상호작용 예제, 디자인 목업 및 3D 프로젝트. "과제" 메뉴에서 관심 있는 섹션을 선택하세요.',
      hi: 'यहाँ अध्ययन के परिणाम एकत्र किए गए हैं: व्यावहारिक सामग्री, इंटरैक्टिव उदाहरण, डिज़ाइन मॉकअप और 3D प्रोजेक्ट। "कार्य" मेनू में अपनी रुचि का अनुभाग चुनें।',
      ar: 'هنا تم جمع نتائج الدراسة: مواد عملية، أمثلة تفاعلية، نماذج تصميم ومشروع ثلاثي الأبعاد. اختر القسم الذي يهمك في قائمة "المهام".'
    },
    'Перейти к учебным работам': { en: 'Go to educational works', fr: 'Aller aux travaux éducatifs', de: 'Zu den Bildungsarbeiten', es: 'Ir a los trabajos educativos', kk: 'Оқу жұмыстарына өту', zh: '前往教育作品', ja: '教育作品へ', ko: '교육 작품으로 이동', hi: 'शैक्षिक कार्यों पर जाएँ', ar: 'الانتقال إلى الأعمال التعليمية' },
    'Всего практических работ': { en: 'Total practical works', fr: 'Total des travaux pratiques', de: 'Gesamtzahl praktischer Arbeiten', es: 'Total de trabajos prácticos', kk: 'Барлық практикалық жұмыстар', zh: '实践作品总数', ja: '実習作品の合計', ko: '총 실습 작품', hi: 'कुल व्यावहारिक कार्य', ar: 'إجمالي الأعمال العملية' },
    'Заданий добавлено на сайт': { en: 'Tasks added to the site', fr: 'Tâches ajoutées au site', de: 'Aufgaben zur Website hinzugefügt', es: 'Tareas añadidas al sitio', kk: 'Сайтқа қосылған тапсырмалар', zh: '已添加到网站的任务', ja: 'サイトに追加された課題', ko: '사이트에 추가된 과제', hi: 'साइट पर जोड़े गए कार्य', ar: 'المهام المضافة إلى الموقع' },
    'Разделы портфолио': { en: 'Portfolio sections', fr: 'Sections du portfolio', de: 'Portfolio-Abschnitte', es: 'Secciones del portafolio', kk: 'Портфолио бөлімдері', zh: '作品集部分', ja: 'ポートフォリオのセクション', ko: '포트폴리오 섹션', hi: 'पोर्टफोलियो अनुभाग', ar: 'أقسام المحفظة' },
    'Задание 3. Схема системной платы': { en: 'Task 3. Motherboard Schematic', fr: 'Tâche 3. Schéma de la carte mère', de: 'Aufgabe 3. Mainboard-Schema', es: 'Tarea 3. Esquema de la placa base', kk: 'Тапсырма 3. Жүйелік плата схемасы', zh: '任务3. 主板电路图', ja: '課題3. マザーボードの回路図', ko: '과제 3. 메인보드 회로도', hi: 'कार्य 3. मदरबोर्ड स्कीमैटिक', ar: 'المهمة 3. مخطط اللوحة الأم' },
    'Задание 4. Сравнение процессоров': { en: 'Task 4. Processor Comparison', fr: 'Tâche 4. Comparaison des processeurs', de: 'Aufgabe 4. Prozessorvergleich', es: 'Tarea 4. Comparación de procesadores', kk: 'Тапсырма 4. Процессорларды салыстыру', zh: '任务4. 处理器比较', ja: '課題4. プロセッサの比較', ko: '과제 4. 프로세서 비교', hi: 'कार्य 4. प्रोसेसर तुलना', ar: 'المهمة 4. مقارنة المعالجات' },
    'Задание 5. Оперативная память': { en: 'Task 5. RAM', fr: 'Tâche 5. Mémoire vive', de: 'Aufgabe 5. Arbeitsspeicher', es: 'Tarea 5. Memoria RAM', kk: 'Тапсырма 5. Жедел жад', zh: '任务5. 内存', ja: '課題5. メモリ', ko: '과제 5. RAM', hi: 'कार्य 5. RAM', ar: 'المهمة 5. ذاكرة الوصول العشوائي' },
    'Задание 6. Диагностика накопителя': { en: 'Task 6. Drive Diagnostics', fr: 'Tâche 6. Diagnostic du disque', de: 'Aufgabe 6. Laufwerksdiagnose', es: 'Tarea 6. Diagnóstico de unidad', kk: 'Тапсырма 6. Жинақтауыш диагностикасы', zh: '任务6. 驱动器诊断', ja: '課題6. ドライブ診断', ko: '과제 6. 드라이브 진단', hi: 'कार्य 6. ड्राइव डायग्नोस्टिक्स', ar: 'المهمة 6. تشخيص محرك الأقراص' },
    'Задание 7. Диагностика клавиатуры и мыши': { en: 'Task 7. Keyboard and Mouse Diagnostics', fr: 'Tâche 7. Diagnostic clavier et souris', de: 'Aufgabe 7. Tastatur- und Mausdiagnose', es: 'Tarea 7. Diagnóstico de teclado y ratón', kk: 'Тапсырма 7. Пернетақта мен тышқан диагностикасы', zh: '任务7. 键盘和鼠标诊断', ja: '課題7. キーボードとマウスの診断', ko: '과제 7. 키보드 및 마우스 진단', hi: 'कार्य 7. कीबोर्ड और माउस डायग्नोस्टिक्स', ar: 'المهمة 7. تشخيص لوحة المفاتيح والماوس' },
    'Задание 8. Настройка принтера или монитора': { en: 'Task 8. Printer or Monitor Setup', fr: 'Tâche 8. Configuration imprimante ou moniteur', de: 'Aufgabe 8. Drucker- oder Monitoreinrichtung', es: 'Tarea 8. Configuración de impresora o monitor', kk: 'Тапсырма 8. Принтер немесе мониторды баптау', zh: '任务8. 打印机或显示器设置', ja: '課題8. プリンターまたはモニターの設定', ko: '과제 8. 프린터 또는 모니터 설정', hi: 'कार्य 8. प्रिंटर या मॉनिटर सेटअप', ar: 'المهمة 8. إعداد الطابعة أو الشاشة' },
    'Задание 9. Профилактическое обслуживание ПК': { en: 'Task 9. Preventive PC Maintenance', fr: 'Tâche 9. Maintenance préventive du PC', de: 'Aufgabe 9. Präventive PC-Wartung', es: 'Tarea 9. Mantenimiento preventivo de PC', kk: 'Тапсырма 9. ДК профилактикалық қызмет көрсету', zh: '任务9. 电脑预防性维护', ja: '課題9. 予防的PCメンテナンス', ko: '과제 9. 예방적 PC 유지보수', hi: 'कार्य 9. निवारक पीसी रखरखाव', ar: 'المهمة 9. الصيانة الوقائية للكمبيوتر' },
    'Задание 10. Диагностика периферии': { en: 'Task 10. Peripheral Diagnostics', fr: 'Tâche 10. Diagnostic des périphériques', de: 'Aufgabe 10. Peripherie-Diagnose', es: 'Tarea 10. Diagnóstico de periféricos', kk: 'Тапсырма 10. Периферия диагностикасы', zh: '任务10. 外设诊断', ja: '課題10. 周辺機器の診断', ko: '과제 10. 주변 장치 진단', hi: 'कार्य 10. परिधीय डायग्नोस्टिक्स', ar: 'المهمة 10. تشخيص الأجهزة الطرفية' },
    'Задание 11. Неисправности монитора': { en: 'Task 11. Monitor Malfunctions', fr: 'Tâche 11. Pannes de moniteur', de: 'Aufgabe 11. Monitorstörungen', es: 'Tarea 11. Fallos del monitor', kk: 'Тапсырма 11. Монитор ақаулары', zh: '任务11. 显示器故障', ja: '課題11. モニターの故障', ko: '과제 11. 모니터 고장', hi: 'कार्य 11. मॉनिटर खराबी', ar: 'المهمة 11. أعطال الشاشة' },
    '1. 3D-сцена в Blender': { en: '1. 3D Scene in Blender', fr: '1. Scène 3D dans Blender', de: '1. 3D-Szene in Blender', es: '1. Escena 3D en Blender', kk: '1. Blender-дегі 3D-сцена', zh: '1. Blender中的3D场景', ja: '1. Blenderの3Dシーン', ko: '1. Blender의 3D 장면', hi: '1. Blender में 3D दृश्य', ar: '1. مشهد ثلاثي الأبعاد في Blender' },
    'Описание результата': { en: 'Result Description', fr: 'Description du résultat', de: 'Ergebnisbeschreibung', es: 'Descripción del resultado', kk: 'Нәтиже сипаттамасы', zh: '结果描述', ja: '結果の説明', ko: '결과 설명', hi: 'परिणाम विवरण', ar: 'وصف النتيجة' },
    'Элементы и этапы моделирования': { en: 'Modeling Elements and Stages', fr: 'Éléments et étapes de modélisation', de: 'Modellierungselemente und -phasen', es: 'Elementos y etapas de modelado', kk: 'Модельдеу элементтері мен кезеңдері', zh: '建模元素和阶段', ja: 'モデリングの要素と段階', ko: '모델링 요소 및 단계', hi: 'मॉडलिंग तत्व और चरण', ar: 'عناصر ومراحل النمذجة' },
    'Инструменты Blender': { en: 'Blender Tools', fr: 'Outils Blender', de: 'Blender-Werkzeuge', es: 'Herramientas de Blender', kk: 'Blender құралдары', zh: 'Blender工具', ja: 'Blenderツール', ko: 'Blender 도구', hi: 'Blender उपकरण', ar: 'أدوات Blender' },
    'Проект Blender — готовая 3D-сцена': { en: 'Blender Project — finished 3D scene', fr: 'Projet Blender — scène 3D terminée', de: 'Blender-Projekt — fertige 3D-Szene', es: 'Proyecto Blender — escena 3D terminada', kk: 'Blender жобасы — дайын 3D-сцена', zh: 'Blender项目 — 完成的3D场景', ja: 'Blenderプロジェクト — 完成した3Dシーン', ko: 'Blender 프로젝트 — 완성된 3D 장면', hi: 'Blender प्रोजेक्ट — तैयार 3D दृश्य', ar: 'مشروع Blender — مشهد ثلاثي الأبعاد جاهز' },
    '2. 3D-модель компьютерного стола с монитором': { en: '2. 3D Model of Computer Desk with Monitor', fr: '2. Modèle 3D de bureau informatique avec moniteur', de: '2. 3D-Modell eines Computertisches mit Monitor', es: '2. Modelo 3D de escritorio de computadora con monitor', kk: '2. Мониторы бар компьютерлік үстелдің 3D-моделі', zh: '2. 带显示器的电脑桌3D模型', ja: '2. モニター付きコンピューターデスクの3Dモデル', ko: '2. 모니터가 있는 컴퓨터 책상 3D 모델', hi: '2. मॉनिटर के साथ कंप्यूटर डेस्क का 3D मॉडल', ar: '2. نموذج ثلاثي الأبعاد لمكتب كمبيوتر مع شاشة' },
    'Дополнительная работа, выполненная в Blender.': { en: 'Additional work done in Blender.', fr: 'Travail supplémentaire réalisé dans Blender.', de: 'Zusätzliche Arbeit in Blender.', es: 'Trabajo adicional realizado en Blender.', kk: 'Blender-де орындалған қосымша жұмыс.', zh: '在Blender中完成的额外工作。', ja: 'Blenderで行った追加作業。', ko: 'Blender에서 수행한 추가 작업.', hi: 'Blender में किया गया अतिरिक्त कार्य।', ar: 'عمل إضافي تم في Blender.' },
    'Описание проекта': { en: 'Project Description', fr: 'Description du projet', de: 'Projektbeschreibung', es: 'Descripción del proyecto', kk: 'Жоба сипаттамасы', zh: '项目描述', ja: 'プロジェクトの説明', ko: '프로젝트 설명', hi: 'परियोजना विवरण', ar: 'وصف المشروع' },
    'Что представлено на модели': { en: 'What is shown in the model', fr: 'Ce qui est présenté sur le modèle', de: 'Was im Modell dargestellt ist', es: 'Qué se presenta en el modelo', kk: 'Модельде не көрсетілген', zh: '模型中展示的内容', ja: 'モデルに表示されているもの', ko: '모델에 표시된 내용', hi: 'मॉडल में क्या दिखाया गया है', ar: 'ما يظهر في النموذج' },
    'Макеты интерфейса в Figma': { en: 'Interface Mockups in Figma', fr: "Maquettes d'interface dans Figma", de: 'Interface-Mockups in Figma', es: 'Maquetas de interfaz en Figma', kk: 'Figma-дағы интерфейс макеттері', zh: 'Figma中的界面原型', ja: 'Figmaのインターフェースモックアップ', ko: 'Figma의 인터페이스 목업', hi: 'Figma में इंटरफ़ेस मॉकअप', ar: 'نماذج الواجهة في Figma' },
    'Открыть проект на сайте Figma': { en: 'Open project on Figma website', fr: 'Ouvrir le projet sur le site Figma', de: 'Projekt auf der Figma-Website öffnen', es: 'Abrir proyecto en el sitio de Figma', kk: 'Figma сайтында жобаны ашу', zh: '在Figma网站上打开项目', ja: 'Figmaサイトでプロジェクトを開く', ko: 'Figma 웹사이트에서 프로젝트 열기', hi: 'Figma वेबसाइट पर प्रोजेक्ट खोलें', ar: 'فتح المشروع على موقع Figma' },
    'ОТКРЫТЬ ССЫЛКУ ↗': { en: 'OPEN LINK ↗', fr: 'OUVRIR LE LIEN ↗', de: 'LINK ÖFFNEN ↗', es: 'ABRIR ENLACE ↗', kk: 'СІЛТЕМЕНІ АШУ ↗', zh: '打开链接 ↗', ja: 'リンクを開く ↗', ko: '링크 열기 ↗', hi: 'लिंक खोलें ↗', ar: 'فتح الرابط ↗' },
    'ОТКРЫТЬ В FIGMA ↗': { en: 'OPEN IN FIGMA ↗', fr: 'OUVRIR DANS FIGMA ↗', de: 'IN FIGMA ÖFFNEN ↗', es: 'ABRIR EN FIGMA ↗', kk: 'FIGMA-ДА АШУ ↗', zh: '在FIGMA中打开 ↗', ja: 'FIGMAで開く ↗', ko: 'FIGMA에서 열기 ↗', hi: 'FIGMA में खोलें ↗', ar: 'فتح في FIGMA ↗' },
    'НОВЫЙ ПРОЕКТ': { en: 'NEW PROJECT', fr: 'NOUVEAU PROJET', de: 'NEUES PROJEKT', es: 'NUEVO PROYECTO', kk: 'ЖАҢА ЖОБА', zh: '新项目', ja: '新しいプロジェクト', ko: '새 프로젝트', hi: 'नया प्रोजेक्ट', ar: 'مشروع جديد' },
    'Практические работы JavaScript': { en: 'JavaScript Practical Works', fr: 'Travaux pratiques JavaScript', de: 'JavaScript-Praxisarbeiten', es: 'Trabajos prácticos de JavaScript', kk: 'JavaScript практикалық жұмыстары', zh: 'JavaScript实践作品', ja: 'JavaScript実習作品', ko: 'JavaScript 실습 작품', hi: 'JavaScript व्यावहारिक कार्य', ar: 'الأعمال العملية لـ JavaScript' },
    'Задание 1. Карточка студента': { en: 'Task 1. Student Card', fr: 'Tâche 1. Carte étudiant', de: 'Aufgabe 1. Studentenkarte', es: 'Tarea 1. Tarjeta de estudiante', kk: 'Тапсырма 1. Студент карточкасы', zh: '任务1. 学生卡', ja: '課題1. 学生カード', ko: '과제 1. 학생 카드', hi: 'कार्य 1. छात्र कार्ड', ar: 'المهمة 1. بطاقة الطالب' },
    'Задание 2. Калькулятор успеваемости': { en: 'Task 2. Performance Calculator', fr: 'Tâche 2. Calculateur de performance', de: 'Aufgabe 2. Leistungsrechner', es: 'Tarea 2. Calculadora de rendimiento', kk: 'Тапсырма 2. Үлгерім калькуляторы', zh: '任务2. 成绩计算器', ja: '課題2. 成績計算機', ko: '과제 2. 성적 계산기', hi: 'कार्य 2. प्रदर्शन कैलकुलेटर', ar: 'المهمة 2. حاسبة الأداء' },
    'Telegram ↗': { en: 'Telegram ↗', fr: 'Telegram ↗', de: 'Telegram ↗', es: 'Telegram ↗', kk: 'Telegram ↗', zh: 'Telegram ↗', ja: 'Telegram ↗', ko: 'Telegram ↗', hi: 'Telegram ↗', ar: 'تيليجرام ↗' },
    'GitHub ↗': { en: 'GitHub ↗', fr: 'GitHub ↗', de: 'GitHub ↗', es: 'GitHub ↗', kk: 'GitHub ↗', zh: 'GitHub ↗', ja: 'GitHub ↗', ko: 'GitHub ↗', hi: 'GitHub ↗', ar: 'جيت هاب ↗' },
    'Профилактическое обслуживание ПК': { en: 'Preventive PC Maintenance', fr: 'Maintenance préventive du PC', de: 'Präventive PC-Wartung', es: 'Mantenimiento preventivo de PC', kk: 'ДК профилактикалық қызмет көрсету', zh: '电脑预防性维护', ja: '予防的PCメンテナンス', ko: '예방적 PC 유지보수', hi: 'निवारक पीसी रखरखाव', ar: 'الصيانة الوقائية للكمبيوتر' },
    'На изображении представлена 3D-сцена рабочего места. В композиции видны стол, стул, монитор, клавиатура, мышь, коврик с фиолетовой подсветкой, бутылка воды и яблоко. Предметы размещены в едином пространстве; ракурс камеры и тени помогают показать объём объектов.': {
      en: 'The image shows a 3D scene of a workplace. The composition includes a table, chair, monitor, keyboard, mouse, mat with purple backlight, water bottle and apple. Items are placed in a single space; camera angle and shadows help show the volume of objects.',
      fr: "L'image présente une scène 3D d'un poste de travail. On y voit une table, une chaise, un moniteur, un clavier, une souris, un tapis avec éclairage violet, une bouteille d'eau et une pomme. Les objets sont placés dans un espace unique ; l'angle de la caméra et les ombres aident à montrer le volume.",
      de: 'Das Bild zeigt eine 3D-Szene eines Arbeitsplatzes. Zu sehen sind Tisch, Stuhl, Monitor, Tastatur, Maus, Matte mit violetter Beleuchtung, Wasserflasche und Apfel. Die Gegenstände sind in einem Raum platziert; Kamerawinkel und Schatten helfen, das Volumen zu zeigen.',
      es: 'La imagen muestra una escena 3D de un lugar de trabajo. Se ven mesa, silla, monitor, teclado, ratón, alfombrilla con iluminación púrpura, botella de agua y manzana. Los objetos están colocados en un solo espacio; el ángulo de la cámara y las sombras ayudan a mostrar el volumen.',
      kk: 'Суретте жұмыс орнының 3D-сценасы көрсетілген. Композицияда үстел, орындық, монитор, пернетақта, тышқан, күлгін жарықтандырылған кілемше, су бөтелкесі және алма көрінеді. Заттар бір кеңістікте орналасқан; камера бұрышы мен көлеңкелер объектілердің көлемін көрсетуге көмектеседі.',
      zh: '图像展示了一个工作场所的3D场景。构图中可见桌子、椅子、显示器、键盘、鼠标、带紫色背光的垫子、水瓶和苹果。物品放置在统一空间中；相机角度和阴影有助于展示物体的体积。',
      ja: '画像は職場の3Dシーンを示しています。テーブル、椅子、モニター、キーボード、マウス、紫色のバックライト付きマット、水のボトル、リンゴが見えます。物体は単一の空間に配置され、カメラアングルと影が体積を示すのに役立ちます。',
      ko: '이미지는 작업 공간의 3D 장면을 보여줍니다. 테이블, 의자, 모니터, 키보드, 마우스, 보라색 백라이트 매트, 물병 및 사과가 보입니다. 물체는 단일 공간에 배치되어 있으며 카메라 각도와 그림자가 부피를 보여주는 데 도움이 됩니다.',
      hi: 'छवि एक कार्यस्थल के 3D दृश्य को दिखाती है। रचना में मेज, कुर्सी, मॉनिटर, कीबोर्ड, माउस, बैंगनी बैकलाइट के साथ मैट, पानी की बोतल और सेब दिखाई देते हैं। वस्तुएं एक ही स्थान पर रखी गई हैं; कैमरा कोण और छाया वस्तुओं की मात्रा दिखाने में मदद करते हैं।',
      ar: 'تُظهر الصورة مشهدًا ثلاثي الأبعاد لمكان عمل. تظهر في التكوين طاولة وكرسي وشاشة ولوحة مفاتيح وفأرة وسجادة بإضاءة بنفسجية وزجاجة ماء وتفاحة. توضع العناصر في مساحة واحدة؛ تساعد زاوية الكاميرا والظلال على إظهار حجم الأشياء.'
    },
    'Подготовка отдельных объектов сцены: мебели и компьютерной периферии.': { en: 'Preparation of individual scene objects: furniture and computer peripherals.', fr: 'Préparation des objets individuels de la scène : meubles et périphériques informatiques.', de: 'Vorbereitung einzelner Szenenobjekte: Möbel und Computerperipherie.', es: 'Preparación de objetos individuales de la escena: muebles y periféricos de computadora.', kk: 'Сценаның жеке объектілерін дайындау: жиһаз және компьютерлік периферия.', zh: '准备场景中的各个物体：家具和电脑外设。', ja: 'シーンの個々のオブジェクトの準備：家具とコンピューター周辺機器。', ko: '장면의 개별 객체 준비: 가구 및 컴퓨터 주변 장치.', hi: 'दृश्य की व्यक्तिगत वस्तुओं की तैयारी: फर्नीचर और कंप्यूटर परिधीय।', ar: 'تحضير عناصر المشهد الفردية: الأثاث والأجهزة الطرفية للكمبيوتر.' },
    'Настройка формы и пропорций объектов.': { en: 'Adjusting the shape and proportions of objects.', fr: 'Réglage de la forme et des proportions des objets.', de: 'Anpassen von Form und Proportionen der Objekte.', es: 'Ajuste de la forma y proporciones de los objetos.', kk: 'Объектілердің пішіні мен пропорцияларын баптау.', zh: '调整物体的形状和比例。', ja: 'オブジェクトの形状とプロポーションの調整。', ko: '객체의 형태와 비율 조정.', hi: 'वस्तुओं के आकार और अनुपात को समायोजित करना।', ar: 'ضبط شكل ونسب الأشياء.' },
    'Назначение материалов и цветов предметам.': { en: 'Assigning materials and colors to objects.', fr: 'Attribution de matériaux et de couleurs aux objets.', de: 'Zuweisen von Materialien und Farben zu Objekten.', es: 'Asignación de materiales y colores a los objetos.', kk: 'Заттарға материалдар мен түстерді тағайындау.', zh: '为物体指定材质和颜色。', ja: 'オブジェクトにマテリアルと色を割り当てる。', ko: '객체에 재질과 색상 할당.', hi: 'वस्तुओं को सामग्री और रंग असाइन करना।', ar: 'تعيين المواد والألوان للأشياء.' },
    'Размещение объектов, настройка освещения и камеры.': { en: 'Placing objects, setting up lighting and camera.', fr: "Placement des objets, configuration de l'éclairage et de la caméra.", de: 'Platzieren von Objekten, Einrichten von Beleuchtung und Kamera.', es: 'Colocación de objetos, configuración de iluminación y cámara.', kk: 'Объектілерді орналастыру, жарықтандыру мен камераны баптау.', zh: '放置物体、设置照明和相机。', ja: 'オブジェクトの配置、照明とカメラの設定。', ko: '객체 배치, 조명 및 카메라 설정.', hi: 'वस्तुओं को रखना, प्रकाश और कैमरा सेट करना।', ar: 'وضع الأشياء وإعداد الإضاءة والكاميرا.' },
    'Подготовка итогового изображения.': { en: 'Preparing the final image.', fr: "Préparation de l'image finale.", de: 'Vorbereitung des endgültigen Bildes.', es: 'Preparación de la imagen final.', kk: 'Қорытынды кескінді дайындау.', zh: '准备最终图像。', ja: '最終画像の準備。', ko: '최종 이미지 준비.', hi: 'अंतिम छवि तैयार करना।', ar: 'تحضير الصورة النهائية.' }
  };

  let currentLang = localStorage.getItem('portfolio-lang') || 'ru';
  if (!LANGS.some(lang => lang.code === currentLang)) currentLang = 'ru';

  const translationCache = new Map();
  const pendingTranslations = new Map();
  const originalTitle = document.title;
  let requestQueue = Promise.resolve();
  let languageRevision = 0;

  function t(text) {
    if (!text) return text;
    const trimmed = text.trim();
    const entry = T[trimmed];
    if (entry && entry[currentLang]) return entry[currentLang];
    for (const key in T) {
      if (trimmed.includes(key) && T[key][currentLang]) {
        return trimmed.replace(key, T[key][currentLang]);
      }
    }
    return text;
  }

  function hasCyrillic(text) {
    return /[А-Яа-яЁё]/.test(text || '');
  }

  // Automatic fallback covers long task descriptions and text added dynamically
  // by script.js. Results are cached locally so the same text is not requested again.
  function requestTranslation(text, lang) {
    const cacheKey = lang + ':' + text;
    if (translationCache.has(cacheKey)) return Promise.resolve(translationCache.get(cacheKey));
    if (pendingTranslations.has(cacheKey)) return pendingTranslations.get(cacheKey);

    const task = requestQueue.then(async () => {
      try {
        const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl='
          + encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(text);
        const response = await fetch(url);
        if (!response.ok) throw new Error('Translation service unavailable');
        const data = await response.json();
        const result = Array.isArray(data?.[0])
          ? data[0].map(part => part?.[0] || '').join('')
          : '';
        if (!result) throw new Error('Empty translation');
        translationCache.set(cacheKey, result);
        try { localStorage.setItem('portfolio-i18n-cache:' + cacheKey, result); } catch (_) {}
        return result;
      } catch (error) {
        return text;
      } finally {
        pendingTranslations.delete(cacheKey);
      }
    });
    requestQueue = task.catch(() => {});
    pendingTranslations.set(cacheKey, task);
    return task;
  }

  function cachedTranslation(text, lang) {
    const key = lang + ':' + text;
    if (translationCache.has(key)) return translationCache.get(key);
    try {
      const saved = localStorage.getItem('portfolio-i18n-cache:' + key);
      if (saved) {
        translationCache.set(key, saved);
        return saved;
      }
    } catch (_) {}
    return null;
  }

  function translateNode(node, revision) {
    const original = node._i18nOriginal || node.textContent;
    if (!node._i18nOriginal) node._i18nOriginal = original;
    const translated = t(original);
    if (translated !== original) {
      node.textContent = translated;
      return;
    }
    if (currentLang === 'ru' || !hasCyrillic(original)) {
      if (node.textContent !== original) node.textContent = original;
      return;
    }
    const cached = cachedTranslation(original, currentLang);
    if (cached) {
      if (node.textContent !== cached) node.textContent = cached;
      return;
    }
    if (node.textContent !== original) node.textContent = original;
    const lang = currentLang;
    requestTranslation(original, lang).then(result => {
      if (revision !== languageRevision || currentLang !== lang || !node.isConnected) return;
      if (result && result !== original) node.textContent = result;
    });
  }

  function translateAttribute(el, attr, revision) {
    if (!el._i18nAttrs) el._i18nAttrs = {};
    if (!(attr in el._i18nAttrs)) el._i18nAttrs[attr] = el.getAttribute(attr);
    const original = el._i18nAttrs[attr];
    if (!original) return;
    const translated = t(original);
    if (translated !== original) {
      el.setAttribute(attr, translated);
      return;
    }
    if (currentLang === 'ru' || !hasCyrillic(original)) {
      el.setAttribute(attr, original);
      return;
    }
    const cached = cachedTranslation(original, currentLang);
    if (cached) {
      el.setAttribute(attr, cached);
      return;
    }
    if (el.getAttribute(attr) !== original) el.setAttribute(attr, original);
    const lang = currentLang;
    requestTranslation(original, lang).then(result => {
      if (revision !== languageRevision || currentLang !== lang || !el.isConnected) return;
      if (result && result !== original) el.setAttribute(attr, result);
    });
  }

  function applyTranslations(root = document.body) {
    languageRevision++;
    const revision = languageRevision;
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (parent && !['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE'].includes(parent.tagName)
          && !parent.closest('.lang-switcher')) nodes.push(node);
    }
    nodes.forEach(n => translateNode(n, revision));

    root.querySelectorAll('[aria-label], [title], [alt], [placeholder]').forEach(el => {
      ['aria-label', 'title', 'alt', 'placeholder'].forEach(attr => {
        if (el.hasAttribute(attr)) translateAttribute(el, attr, revision);
      });
    });

    document.title = t(originalTitle);
    if (currentLang !== 'ru' && hasCyrillic(originalTitle)) {
      const cached = cachedTranslation(originalTitle, currentLang);
      if (cached) document.title = cached;
      else {
        const lang = currentLang;
        requestTranslation(originalTitle, lang).then(result => {
          if (revision === languageRevision && currentLang === lang && result) document.title = result;
        });
      }
    }
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.style.textAlign = currentLang === 'ar' ? 'right' : '';
  }

  function createLanguageSwitcher() {
    const nav = document.querySelector('.topics-navigation');
    if (!nav || nav.querySelector('.lang-switcher')) return;

    const container = document.createElement('div');
    container.className = 'lang-switcher';
    container.innerHTML = `
      <button type="button" class="lang-toggle" aria-label="Выбрать язык">
        <span class="lang-flag">${LANGS.find(l => l.code === currentLang)?.flag || '🌐'}</span>
        <span class="lang-code">${currentLang.toUpperCase()}</span>
      </button>
      <div class="lang-dropdown" hidden>
        ${LANGS.map(l => `
          <button type="button" class="lang-option${l.code === currentLang ? ' active' : ''}" data-lang="${l.code}">
            <span class="lang-flag">${l.flag}</span> ${l.name}
          </button>
        `).join('')}
      </div>
    `;

    const quick = nav.querySelector('.nav-quick');
    if (quick) quick.after(container);
    else nav.appendChild(container);

    const toggle = container.querySelector('.lang-toggle');
    const dropdown = container.querySelector('.lang-dropdown');

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = dropdown.hasAttribute('hidden');
      document.querySelectorAll('.lang-dropdown').forEach(d => d.setAttribute('hidden', ''));
      if (isHidden) dropdown.removeAttribute('hidden');
    });

    container.querySelectorAll('.lang-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (!LANGS.some(item => item.code === lang)) return;
        currentLang = lang;
        localStorage.setItem('portfolio-lang', lang);
        applyTranslations();
        container.querySelectorAll('.lang-option').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
        toggle.querySelector('.lang-flag').textContent = LANGS.find(l => l.code === lang).flag;
        toggle.querySelector('.lang-code').textContent = lang.toUpperCase();
        dropdown.setAttribute('hidden', '');
      });
    });

    document.addEventListener('click', () => dropdown.setAttribute('hidden', ''));
  }

  function init() {
    createLanguageSwitcher();
    applyTranslations();

    const observer = new MutationObserver((mutations) => {
      const changed = mutations.some(m => m.type === 'childList' || m.type === 'characterData');
      if (!changed) return;
      clearTimeout(observer._timer);
      observer._timer = setTimeout(() => applyTranslations(), 100);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.portfolioI18n = {
    apply: applyTranslations,
    setLang: (lang) => {
      if (!LANGS.some(item => item.code === lang)) return;
      currentLang = lang;
      try { localStorage.setItem('portfolio-lang', lang); } catch (_) {}
      applyTranslations();
    },
    languages: LANGS.map(({code, name, flag}) => ({code, name, flag}))
  };
})();