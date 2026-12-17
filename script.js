(function () {
  const THEME_KEY = "boy_mood_diary_theme";
  const NIGHT_KEY = "boy_mood_diary_night";
  const LANG_KEY = "boy_mood_diary_lang";
  const BOARD_KEY = "boy_mood_diary_board_items";
  const DRAWING_KEY = "boy_mood_diary_board_drawing";
  const PIN_KEY = "boy_mood_diary_pin_code";
  const ENTRIES_KEY = "boy_mood_diary_entries_v1";
  const PLANS_KEY = "boy_mood_diary_plans_v1";
  const CALENDAR_NOTES_KEY = "boy_mood_diary_calendar_notes_v1";
  const HAPPENED_KEY = "boy_mood_diary_happened_v1";
  const MEDIA_PERM_KEY = "boy_mood_diary_media_permission";

  const TRANSLATIONS = {
    ru: {
      navBoard: "Борд настроения",
      navDiary: "Дневник",
      themeLabel: "Тема оформления",
      langLabel: "Язык сайта",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Музыка",
      nightOff: "🌙 Ночной черновик",
      nightOn: "🌙 Ночь: вкл",
      boardTitle: "Борд настроения",
      boardSubtitle: "Добавляй заметки, фото, видео и треки, рисуй на холсте и отправляй момент в дневник.",
      notePlaceholder: "Запиши мысль, идею или цитату...",
      addNoteBtn: "✍️ + Заметка",
      addNoteShort: "+ Заметка",
      pickMedia: "Выбрать фото или видео",
      addMediaBtn: "✨ Добавить на холст",
      addShort: "✨ Добавить",
      drawOff: "✏️ Рисовать",
      drawOn: "✏️ Рисую: вкл",
      eraserBtn: "🧼 Ластик",
      fillBtn: "🪣 Заливка",
      shapeSelectAria: "Фигуры как в Paint",
      shapeFree: "〰️ Кисть",
      shapeLine: "📏 Линия",
      shapeRect: "⬜ Прямоугольник",
      shapeCircle: "⭕ Круг",
      shapeTriangle: "🔺 Треугольник",
      shapeStar: "⭐ Звезда",
      shapeArrow: "➡️ Стрелка",
      shapeHintOn: "💡 Подсказка: вкл",
      shapeHintOff: "💡 Подсказка: выкл",
      colorTitle: "Цвет кисти",
      colorLabel: "Цвет:",
      sizeTitle: "Толщина кисти и ластика",
      sizeLabel: "Толщина:",
      clearDrawingBtn: "🗑️ Стереть рисунок",
      sendToDiaryBtn: "🚀 Отправить в дневник",
      calendarBtn: "📅 Календарь",
      clearBoardBtn: "Очистить холст",
      pinLoginTitle: "Вход в личный дневник",
      pinLoginSubtitle: "Введи ПИН-код, чтобы открыть свои записи.",
      pinCreateTitle: "Придумай ПИН-код для дневника",
      pinCreateSubtitle: "Он будет защищать твои записи при каждом входе.",
      pinPlaceholder: "Введи ПИН-код (минимум 4 символа)",
      pinConfirmPlaceholder: "Повтори ПИН-код",
      pinOpenBtn: "Открыть дневник",
      pinCreateBtn: "Создать ПИН и войти",
      pinShortErr: "ПИН-код должен быть не короче 4 символов.",
      pinMismatchErr: "ПИН-коды не совпадают.",
      pinWrongErr: "Неверный ПИН-код. Попробуй ещё раз.",
      diaryTitle: "Мой дневник",
      diarySubtitle: "Личные записи, моменты с борда и твои цели на день.",
      plansBtn: "🎯 Задачи",
      changePinBtn: "🔑 Сменить ПИН",
      logoutBtn: "🔒 Выйти",
      plansHeading: "Мои задачи и цели",
      planPlaceholder: "Добавить новую задачу или цель...",
      addPlanBtn: "+ Добавить",
      noPlans: "Пока задач нет — добавь первую выше.",
      calendarHeading: "Календарь заметок и событий",
      selectedDayLabel: "Выбранная дата:",
      dayNotesHeading: "✍️ Заметки на этот день",
      calendarNotePlaceholder: "Заметка на этот день...",
      addCalendarNoteBtn: "+ Заметка",
      noCalendarNotes: "На этот день заметок пока нет.",
      happenedHeading: "🔥 Что произошло в этот день",
      happenedPlaceholder: "Что случилось или запомнилось...",
      addHappenedBtn: "+ Событие",
      noHappened: "Пока ничего не отмечено за этот день.",
      fromDiaryBadge: "Дневник",
      fromBoardBadge: "Борд",
      boardNoteEventPrefix: "Заметка на борде: ",
      boardMediaEventPrefix: "Добавлено на борд: ",
      boardSketchEvent: "Нарисован рисунок на холсте",
      weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      changePinHeading: "Смена ПИН-кода",
      oldPinPlaceholder: "Текущий ПИН-код",
      newPinPlaceholder: "Новый ПИН-код (минимум 4 символа)",
      saveNewPinBtn: "Сохранить новый ПИН",
      oldPinWrong: "Текущий ПИН-код введён неверно.",
      newPinShort: "Новый ПИН-код должен быть не короче 4 символов.",
      pinUpdated: "ПИН-код успешно обновлён!",
      newEntryHeading: "Новая запись",
      entryTitlePlaceholder: "Заголовок записи...",
      entryBodyPlaceholder: "О чём ты думаешь сегодня?...",
      saveEntryBtn: "Сохранить запись",
      noEntries: "В дневнике пока пусто. Напиши первую запись или отправь момент с борда.",
      openMomentBtn: "🖼️ Открыть момент",
      deleteBtn: "Удалить",
      momentTitle: "Момент с борда настроения",
      lightboxTitle: "Рисунок",
      editBtn: "✏️ Исправить",
      cancelBtn: "Отмена",
      momentDescPlaceholder: "Описание момента...",
      saveChangesBtn: "💾 Сохранить изменения",
      permBadge: "📱 Доступ к галерее",
      permTitle: "Разрешить доступ к фото и видео?",
      permDesc: "Сайт откроет галерею или файлы твоего устройства, чтобы ты мог добавить выбранное фото или короткое видео на борд настроения.",
      permDeny: "Не разрешать",
      permAllow: "Разрешить",
      notesPrefix: "Мысли и цитаты: ",
      photosCount: "Фото из галереи на холсте: ",
      videosCount: "Видео из галереи на холсте: ",
      audioCount: "Аудиофайлов на холсте: ",
      hasSketch: "Есть рисунок с холста.",
      storageFullErr: "Не хватает памяти браузера для такого большого файла. Попробуй файл поменьше или удали старые записи."
    },
    en: {
      navBoard: "Mood Board",
      navDiary: "Diary",
      themeLabel: "Theme",
      langLabel: "Site language",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Music",
      nightOff: "🌙 Night draft",
      nightOn: "🌙 Night: on",
      boardTitle: "Mood Board",
      boardSubtitle: "Add notes, photos, videos, and tracks, draw on the canvas, and send the moment to your diary.",
      notePlaceholder: "Write a thought, idea, or quote...",
      addNoteBtn: "✍️ + Note",
      addNoteShort: "+ Note",
      pickMedia: "Choose photo or video",
      addMediaBtn: "✨ Add to canvas",
      addShort: "✨ Add",
      drawOff: "✏️ Draw",
      drawOn: "✏️ Drawing: on",
      eraserBtn: "🧼 Eraser",
      fillBtn: "🪣 Fill",
      shapeSelectAria: "Paint shapes",
      shapeFree: "〰️ Brush",
      shapeLine: "📏 Line",
      shapeRect: "⬜ Rectangle",
      shapeCircle: "⭕ Circle",
      shapeTriangle: "🔺 Triangle",
      shapeStar: "⭐ Star",
      shapeArrow: "➡️ Arrow",
      shapeHintOn: "💡 Hint: on",
      shapeHintOff: "💡 Hint: off",
      colorTitle: "Brush color",
      colorLabel: "Color:",
      sizeTitle: "Brush & eraser size",
      sizeLabel: "Size:",
      clearDrawingBtn: "🗑️ Clear drawing",
      sendToDiaryBtn: "🚀 Send to diary",
      calendarBtn: "📅 Calendar",
      clearBoardBtn: "Clear canvas",
      pinLoginTitle: "Diary Login",
      pinLoginSubtitle: "Enter your PIN to open your entries.",
      pinCreateTitle: "Create a PIN for your diary",
      pinCreateSubtitle: "It will protect your entries every time you sign in.",
      pinPlaceholder: "Enter PIN (at least 4 characters)",
      pinConfirmPlaceholder: "Confirm PIN",
      pinOpenBtn: "Open diary",
      pinCreateBtn: "Create PIN & enter",
      pinShortErr: "PIN must be at least 4 characters long.",
      pinMismatchErr: "PINs do not match.",
      pinWrongErr: "Incorrect PIN. Try again.",
      diaryTitle: "My Diary",
      diarySubtitle: "Personal logs, board moments, and your daily targets.",
      plansBtn: "🎯 Goals",
      changePinBtn: "🔑 Change PIN",
      logoutBtn: "🔒 Lock",
      plansHeading: "My Goals & Tasks",
      planPlaceholder: "Add a new goal or task...",
      addPlanBtn: "+ Add",
      noPlans: "No goals yet — add your first one above.",
      calendarHeading: "Notes & Events Calendar",
      selectedDayLabel: "Selected date:",
      dayNotesHeading: "✍️ Notes for this day",
      calendarNotePlaceholder: "Note for this day...",
      addCalendarNoteBtn: "+ Note",
      noCalendarNotes: "No notes for this day yet.",
      happenedHeading: "🔥 What happened today",
      happenedPlaceholder: "What happened or stood out...",
      addHappenedBtn: "+ Event",
      noHappened: "Nothing logged for this day yet.",
      fromDiaryBadge: "Diary",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board note: ",
      boardMediaEventPrefix: "Added to board: ",
      boardSketchEvent: "Drew a sketch on canvas",
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      changePinHeading: "Change PIN",
      oldPinPlaceholder: "Current PIN",
      newPinPlaceholder: "New PIN (at least 4 characters)",
      saveNewPinBtn: "Save new PIN",
      oldPinWrong: "Current PIN is incorrect.",
      newPinShort: "New PIN must be at least 4 characters long.",
      pinUpdated: "PIN updated successfully!",
      newEntryHeading: "New Entry",
      entryTitlePlaceholder: "Entry title...",
      entryBodyPlaceholder: "What are you thinking about today?...",
      saveEntryBtn: "Save entry",
      noEntries: "Your diary is empty. Write your first entry or send a moment from the board.",
      openMomentBtn: "🖼️ Open moment",
      deleteBtn: "Delete",
      momentTitle: "Mood Board Moment",
      lightboxTitle: "Artwork",
      editBtn: "✏️ Edit",
      cancelBtn: "Cancel",
      momentDescPlaceholder: "Moment description...",
      saveChangesBtn: "💾 Save changes",
      permBadge: "📱 Gallery Access",
      permTitle: "Allow access to photos and videos?",
      permDesc: "The site will open your device gallery or files so you can add a selected photo or short video to the mood board.",
      permDeny: "Don't allow",
      permAllow: "Allow",
      notesPrefix: "Thoughts & quotes: ",
      photosCount: "Gallery photos on canvas: ",
      videosCount: "Gallery videos on canvas: ",
      audioCount: "Audio tracks on canvas: ",
      hasSketch: "Includes a canvas drawing.",
      storageFullErr: "Browser storage is full for a file this large. Try a smaller file or remove old entries."
    },
    uz: {
      navBoard: "Kayfiyat taxtasi",
      navDiary: "Kundalik",
      themeLabel: "Mavzu",
      langLabel: "Sayt tili",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musiqa",
      nightOff: "🌙 Tungi qoralama",
      nightOn: "🌙 Tun: yoqilgan",
      boardTitle: "Kayfiyat taxtasi",
      boardSubtitle: "Eslatma, rasm, video va trek qo'shing, xolstga chizing va lahzani kundalikka yuboring.",
      notePlaceholder: "Fikr, g'oya yoki iqtibos yozing...",
      addNoteBtn: "✍️ + Eslatma",
      addNoteShort: "+ Eslatma",
      pickMedia: "Rasm yoki video tanlash",
      addMediaBtn: "✨ Xolstga qo'shish",
      addShort: "✨ Qo'shish",
      drawOff: "✏️ Chizish",
      drawOn: "✏️ Chizish: yoqilgan",
      eraserBtn: "🧼 O'chirg'ich",
      fillBtn: "🪣 Bo'yash",
      shapeSelectAria: "Paint shakllari",
      shapeFree: "〰️ Mo'yqalam",
      shapeLine: "📏 Chiziq",
      shapeRect: "⬜ To'rtburchak",
      shapeCircle: "⭕ Doira",
      shapeTriangle: "🔺 Uchburchak",
      shapeStar: "⭐ Yulduz",
      shapeArrow: "➡️ Strelka",
      shapeHintOn: "💡 Ko'rsatma: yoq",
      shapeHintOff: "💡 Ko'rsatma: o'ch",
      colorTitle: "Mo'yqalam rangi",
      colorLabel: "Rang:",
      sizeTitle: "Mo'yqalam va o'chirg'ich qalinligi",
      sizeLabel: "Qalinlik:",
      clearDrawingBtn: "🗑️ Chizmani o'chirish",
      sendToDiaryBtn: "🚀 Kundalikka yuborish",
      calendarBtn: "📅 Taqvim",
      clearBoardBtn: "Xolstni tozalash",
      pinLoginTitle: "Kundalikka kirish",
      pinLoginSubtitle: "Yozuvlarni ochish uchun PIN-kodni kiriting.",
      pinCreateTitle: "Kundalik uchun PIN-kod yarating",
      pinCreateSubtitle: "U har safar kirishda yozuvlaringizni himoya qiladi.",
      pinPlaceholder: "PIN-kodni kiriting (kamida 4 belgi)",
      pinConfirmPlaceholder: "PIN-kodni takrorlang",
      pinOpenBtn: "Kundalikni ochish",
      pinCreateBtn: "PIN yaratish va kirish",
      pinShortErr: "PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinMismatchErr: "PIN-kodlar mos kelmadi.",
      pinWrongErr: "PIN-kod noto'g'ri. Qayta urinib ko'ring.",
      diaryTitle: "Mening kundaligim",
      diarySubtitle: "Shaxsiy yozuvlar, taxtadagi lahzalar va maqsadlaringiz.",
      plansBtn: "🎯 Maqsadlar",
      changePinBtn: "🔑 PIN-ni o'zgartirish",
      logoutBtn: "🔒 Chiqish",
      plansHeading: "Mening maqsadlarim",
      planPlaceholder: "Yangi vazifa yoki maqsad qo'shish...",
      addPlanBtn: "+ Qo'shish",
      noPlans: "Hali vazifalar yo'q — birinchisini yuqorida qo'shing.",
      calendarHeading: "Eslatmalar va voqealar taqvimi",
      selectedDayLabel: "Tanlangan sana:",
      dayNotesHeading: "✍️ Shu kun uchun eslatmalar",
      calendarNotePlaceholder: "Shu kun uchun eslatma...",
      addCalendarNoteBtn: "+ Eslatma",
      noCalendarNotes: "Bu kun uchun hali eslatmalar yo'q.",
      happenedHeading: "🔥 Bugun nima bo'ldi",
      happenedPlaceholder: "Nima sodir bo'ldi yoki esda qoldi...",
      addHappenedBtn: "+ Voqea",
      noHappened: "Bu kun uchun hali hech narsa belgilanmagan.",
      fromDiaryBadge: "Kundalik",
      fromBoardBadge: "Taxta",
      boardNoteEventPrefix: "Taxtadagi eslatma: ",
      boardMediaEventPrefix: "Taxtaga qo'shildi: ",
      boardSketchEvent: "Xolstga rasm chizildi",
      weekdays: ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"],
      changePinHeading: "PIN-kodni o'zgartirish",
      oldPinPlaceholder: "Joriy PIN-kod",
      newPinPlaceholder: "Yangi PIN-kod (kamida 4 belgi)",
      saveNewPinBtn: "Yangi PIN-ni saqlash",
      oldPinWrong: "Joriy PIN-kod noto'g'ri.",
      newPinShort: "Yangi PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinUpdated: "PIN-kod muvaffaqiyatli yangilandi!",
      newEntryHeading: "Yangi yozuv",
      entryTitlePlaceholder: "Yozuv sarlavhasi...",
      entryBodyPlaceholder: "Bugun nimalar haqida o'ylayapsiz?...",
      saveEntryBtn: "Yozuvni saqlash",
      noEntries: "Kundalik hozircha bo'sh. Birinchi yozuvni yozing yoki taxtadan lahza yuboring.",
      openMomentBtn: "🖼️ Lahzani ochish",
      deleteBtn: "O'chirish",
      momentTitle: "Kayfiyat taxtasidagi lahza",
      lightboxTitle: "Rasm",
      editBtn: "✏️ Tahrirlash",
      cancelBtn: "Bekor qilish",
      momentDescPlaceholder: "Lahza tavsifi...",
      saveChangesBtn: "💾 O'zgarishlarni saqlash",
      permBadge: "📱 Galereyaga ruxsat",
      permTitle: "Foto va videolarga ruxsat berasizmi?",
      permDesc: "Sayt qurilmadagi galereya yoki fayllarni ochib, tanlangan rasm yoki qisqa videoni taxtaga qo'shadi.",
      permDeny: "Ruxsat bermaslik",
      permAllow: "Ruxsat berish",
      notesPrefix: "Fikrlar va iqtiboslar: ",
      photosCount: "Xolstdagi galereya rasmlari: ",
      videosCount: "Xolstdagi galereya videolari: ",
      audioCount: "Xolstdagi audiofayllar: ",
      hasSketch: "Xolstdan chizma mavjud.",
      storageFullErr: "Bunday katta fayl uchun brauzer xotirasi yetarli emas. Kichikroq fayl tanlang yoki eski yozuvlarni o'chiring."
    },
    zh: {
      navBoard: "心情板",
      navDiary: "日记",
      themeLabel: "主题风格",
      langLabel: "网站语言",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 音乐",
      nightOff: "🌙 夜间草稿",
      nightOn: "🌙 夜间：开启",
      boardTitle: "心情板",
      boardSubtitle: "添加笔记、照片、视频和音轨，在画布上涂鸦，并将当下瞬间发送到日记。",
      notePlaceholder: "写下一句话、想法或灵感...",
      addNoteBtn: "✍️ + 笔记",
      addNoteShort: "+ 笔记",
      pickMedia: "选择照片或视频",
      addMediaBtn: "✨ 添加到画布",
      addShort: "✨ 添加",
      drawOff: "✏️ 画笔",
      drawOn: "✏️ 画笔：开启",
      eraserBtn: "🧼 橡皮擦",
      fillBtn: "🪣 填充",
      shapeSelectAria: "画图形状",
      shapeFree: "〰️ 画笔",
      shapeLine: "📏 直线",
      shapeRect: "⬜ 矩形",
      shapeCircle: "⭕ 圆形",
      shapeTriangle: "🔺 三角形",
      shapeStar: "⭐ 星形",
      shapeArrow: "➡️ 箭头",
      shapeHintOn: "💡 辅助线：开",
      shapeHintOff: "💡 辅助线：关",
      colorTitle: "画笔颜色",
      colorLabel: "颜色：",
      sizeTitle: "画笔和橡皮大小",
      sizeLabel: "粗细：",
      clearDrawingBtn: "🗑️ 清除涂鸦",
      sendToDiaryBtn: "🚀 发送到日记",
      calendarBtn: "📅 日历",
      clearBoardBtn: "清空画布",
      pinLoginTitle: "登录个人日记",
      pinLoginSubtitle: "输入 PIN 码以打开你的日记。",
      pinCreateTitle: "为你的日记创建 PIN 码",
      pinCreateSubtitle: "每次登录时都会保护你的内容。",
      pinPlaceholder: "输入 PIN 码（至少 4 位）",
      pinConfirmPlaceholder: "再次输入 PIN 码",
      pinOpenBtn: "打开日记",
      pinCreateBtn: "创建 PIN 并进入",
      pinShortErr: "PIN 码至少需要 4 个字符。",
      pinMismatchErr: "两次输入的 PIN 码不一致。",
      pinWrongErr: "PIN 码错误，请重试。",
      diaryTitle: "我的日记",
      diarySubtitle: "个人记录、心情板瞬间和你的目标。",
      plansBtn: "🎯 目标",
      changePinBtn: "🔑 修改 PIN",
      logoutBtn: "🔒 锁定",
      plansHeading: "我的目标与任务",
      planPlaceholder: "添加新目标或任务...",
      addPlanBtn: "+ 添加",
      noPlans: "还没有目标，在上方添加第一条吧。",
      calendarHeading: "便签与大事记日历",
      selectedDayLabel: "已选日期：",
      dayNotesHeading: "✍️ 当天便签",
      calendarNotePlaceholder: "添加这一天的便签...",
      addCalendarNoteBtn: "+ 便签",
      noCalendarNotes: "这一天还没有便签。",
      happenedHeading: "🔥 这一天发生了什么",
      happenedPlaceholder: "记录今天发生的事或难忘瞬间...",
      addHappenedBtn: "+ 事件",
      noHappened: "这一天还没有记录事件。",
      fromDiaryBadge: "日记",
      fromBoardBadge: "心情板",
      boardNoteEventPrefix: "心情板便签：",
      boardMediaEventPrefix: "已添加到心情板：",
      boardSketchEvent: "在画布上画了草图",
      weekdays: ["一", "二", "三", "四", "五", "六", "日"],
      changePinHeading: "修改 PIN 码",
      oldPinPlaceholder: "当前 PIN 码",
      newPinPlaceholder: "新 PIN 码（至少 4 位）",
      saveNewPinBtn: "保存新 PIN 码",
      oldPinWrong: "当前 PIN 码不正确。",
      newPinShort: "新 PIN 码至少需要 4 个字符。",
      pinUpdated: "PIN 码已更新！",
      newEntryHeading: "新日记",
      entryTitlePlaceholder: "日记标题...",
      entryBodyPlaceholder: "今天在想什么？...",
      saveEntryBtn: "保存日记",
      noEntries: "日记里还没有内容。写下第一篇日记，或从心情板发送一个瞬间。",
      openMomentBtn: "🖼️ 查看瞬间",
      deleteBtn: "删除",
      momentTitle: "心情板瞬间",
      lightboxTitle: "图片",
      editBtn: "✏️ 编辑",
      cancelBtn: "取消",
      momentDescPlaceholder: "瞬间描述...",
      saveChangesBtn: "💾 保存修改",
      permBadge: "📱 图库访问",
      permTitle: "允许访问照片和视频吗？",
      permDesc: "网站将打开设备图库或文件，方便你将照片或短视频添加到心情板。",
      permDeny: "不允许",
      permAllow: "允许",
      notesPrefix: "想法与摘录：",
      photosCount: "画布上的照片数量：",
      videosCount: "画布上的视频数量：",
      audioCount: "画布上的音频数量：",
      hasSketch: "包含画布涂鸦。",
      storageFullErr: "浏览器存储空间不足，无法保存这么大的文件。请换小一点的文件或删除旧记录。"
    },
    ko: {
      navBoard: "무드 보드",
      navDiary: "일기",
      themeLabel: "테마",
      langLabel: "사이트 언어",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 음악",
      nightOff: "🌙 야간 초안",
      nightOn: "🌙 야간: 켜짐",
      boardTitle: "무드 보드",
      boardSubtitle: "메모, 사진, 동영상, 트랙을 추가하고 캔버스에 그림을 그린 뒤 일기로 보내세요.",
      notePlaceholder: "생각이나 아이디어를 적어보세요...",
      addNoteBtn: "✍️ + 메모",
      addNoteShort: "+ 메모",
      pickMedia: "사진 또는 동영상 선택",
      addMediaBtn: "✨ 캔버스에 추가",
      addShort: "✨ 추가",
      drawOff: "✏️ 그리기",
      drawOn: "✏️ 그리기: 켜짐",
      eraserBtn: "🧼 지우개",
      fillBtn: "🪣 채우기",
      shapeSelectAria: "그림판 도형",
      shapeFree: "〰️ 브러시",
      shapeLine: "📏 직선",
      shapeRect: "⬜ 사각형",
      shapeCircle: "⭕ 원",
      shapeTriangle: "🔺 삼각형",
      shapeStar: "⭐ 별",
      shapeArrow: "➡️ 화살표",
      shapeHintOn: "💡 안내선: 켜짐",
      shapeHintOff: "💡 안내선: 꺼짐",
      colorTitle: "브러시 색상",
      colorLabel: "색상:",
      sizeTitle: "브러시 및 지우개 크기",
      sizeLabel: "크기:",
      clearDrawingBtn: "🗑️ 그림 지우기",
      sendToDiaryBtn: "🚀 일기로 보내기",
      calendarBtn: "📅 캘린더",
      clearBoardBtn: "캔버스 비우기",
      pinLoginTitle: "일기장 로그인",
      pinLoginSubtitle: "기록을 열려면 PIN 번호를 입력하세요.",
      pinCreateTitle: "일기장 PIN 번호 만들기",
      pinCreateSubtitle: "로그인할 때마다 기록을 안전하게 보호합니다.",
      pinPlaceholder: "PIN 입력 (4자 이상)",
      pinConfirmPlaceholder: "PIN 다시 입력",
      pinOpenBtn: "일기장 열기",
      pinCreateBtn: "PIN 만들고 들어가기",
      pinShortErr: "PIN은 4자 이상이어야 합니다.",
      pinMismatchErr: "PIN이 일치하지 않습니다.",
      pinWrongErr: "잘못된 PIN입니다. 다시 시도하세요.",
      diaryTitle: "내 일기",
      diarySubtitle: "개인 기록, 보드 순간, 그리고 오늘의 목표.",
      plansBtn: "🎯 목표",
      changePinBtn: "🔑 PIN 변경",
      logoutBtn: "🔒 잠금",
      plansHeading: "내 목표 및 할 일",
      planPlaceholder: "새 목표나 할 일 추가...",
      addPlanBtn: "+ 추가",
      noPlans: "아직 목표가 없습니다. 위에서 첫 목표를 추가하세요.",
      calendarHeading: "메모 및 하루 기록 캘린더",
      selectedDayLabel: "선택한 날짜:",
      dayNotesHeading: "✍️ 이 날의 메모",
      calendarNotePlaceholder: "이 날의 메모...",
      addCalendarNoteBtn: "+ 메모",
      noCalendarNotes: "이 날의 메모가 아직 없습니다.",
      happenedHeading: "🔥 이 날 있었던 일",
      happenedPlaceholder: "있었던 일이나 기억할 점...",
      addHappenedBtn: "+ 기록",
      noHappened: "이 날 기록된 일이 아직 없습니다.",
      fromDiaryBadge: "일기",
      fromBoardBadge: "보드",
      boardNoteEventPrefix: "보드 메모: ",
      boardMediaEventPrefix: "보드에 추가됨: ",
      boardSketchEvent: "캔버스에 그림을 그림",
      weekdays: ["월", "화", "수", "목", "금", "토", "일"],
      changePinHeading: "PIN 번호 변경",
      oldPinPlaceholder: "현재 PIN",
      newPinPlaceholder: "새 PIN (4자 이상)",
      saveNewPinBtn: "새 PIN 저장",
      oldPinWrong: "현재 PIN이 올바르지 않습니다.",
      newPinShort: "새 PIN은 4자 이상이어야 합니다.",
      pinUpdated: "PIN이 업데이트되었습니다!",
      newEntryHeading: "새 일기",
      entryTitlePlaceholder: "제목...",
      entryBodyPlaceholder: "오늘 어떤 생각이 드나요?...",
      saveEntryBtn: "일기 저장",
      noEntries: "일기가 비어 있습니다. 첫 일기를 쓰거나 보드에서 순간을 보내세요.",
      openMomentBtn: "🖼️ 순간 보기",
      deleteBtn: "삭제",
      momentTitle: "무드 보드 순간",
      lightboxTitle: "그림",
      editBtn: "✏️ 수정",
      cancelBtn: "취소",
      momentDescPlaceholder: "순간 설명...",
      saveChangesBtn: "💾 변경사항 저장",
      permBadge: "📱 갤러리 접근",
      permTitle: "사진 및 동영상 접근을 허용할까요?",
      permDesc: "무드 보드에 사진이나 짧은 동영상을 추가할 수 있도록 기기 갤러리 또는 파일을 엽니다.",
      permDeny: "허용 안 함",
      permAllow: "허용",
      notesPrefix: "생각과 문구: ",
      photosCount: "캔버스 사진 수: ",
      videosCount: "캔버스 동영상 수: ",
      audioCount: "캔버스 오디오 수: ",
      hasSketch: "캔버스 그림이 포함되어 있습니다.",
      storageFullErr: "파일이 너무 커서 브라우저 저장 공간이 부족합니다. 더 작은 파일을 선택하거나 오래된 기록을 삭제하세요."
    },
    de: {
      navBoard: "Moodboard",
      navDiary: "Tagebuch",
      themeLabel: "Design",
      langLabel: "Sprache",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musik",
      nightOff: "🌙 Nachtentwurf",
      nightOn: "🌙 Nacht: an",
      boardTitle: "Moodboard",
      boardSubtitle: "Füge Notizen, Fotos, Videos und Tracks hinzu, male auf der Leinwand und sende den Moment ins Tagebuch.",
      notePlaceholder: "Schreibe einen Gedanken, eine Idee oder ein Zitat...",
      addNoteBtn: "✍️ + Notiz",
      addNoteShort: "+ Notiz",
      pickMedia: "Foto oder Video wählen",
      addMediaBtn: "✨ Zur Leinwand hinzufügen",
      addShort: "✨ Hinzufügen",
      drawOff: "✏️ Zeichnen",
      drawOn: "✏️ Zeichnen: an",
      eraserBtn: "🧼 Radierer",
      fillBtn: "🪣 Füllen",
      shapeSelectAria: "Paint-Formen",
      shapeFree: "〰️ Pinsel",
      shapeLine: "📏 Linie",
      shapeRect: "⬜ Rechteck",
      shapeCircle: "⭕ Kreis",
      shapeTriangle: "🔺 Dreieck",
      shapeStar: "⭐ Stern",
      shapeArrow: "➡️ Pfeil",
      shapeHintOn: "💡 Hilfe: an",
      shapeHintOff: "💡 Hilfe: aus",
      colorTitle: "Pinselfarbe",
      colorLabel: "Farbe:",
      sizeTitle: "Pinsel- und Radiergröße",
      sizeLabel: "Größe:",
      clearDrawingBtn: "🗑️ Zeichnung löschen",
      sendToDiaryBtn: "🚀 Ans Tagebuch senden",
      calendarBtn: "📅 Kalender",
      clearBoardBtn: "Leinwand leeren",
      pinLoginTitle: "Tagebuch-Login",
      pinLoginSubtitle: "Gib deinen PIN ein, um deine Einträge zu öffnen.",
      pinCreateTitle: "PIN für dein Tagebuch erstellen",
      pinCreateSubtitle: "Schützt deine Einträge bei jedem Login.",
      pinPlaceholder: "PIN eingeben (mind. 4 Zeichen)",
      pinConfirmPlaceholder: "PIN wiederholen",
      pinOpenBtn: "Tagebuch öffnen",
      pinCreateBtn: "PIN erstellen & öffnen",
      pinShortErr: "Der PIN muss mindestens 4 Zeichen lang sein.",
      pinMismatchErr: "Die PINs stimmen nicht überein.",
      pinWrongErr: "Falscher PIN. Bitte versuche es erneut.",
      diaryTitle: "Mein Tagebuch",
      diarySubtitle: "Persönliche Einträge, Board-Momente und deine Ziele.",
      plansBtn: "🎯 Ziele",
      changePinBtn: "🔑 PIN ändern",
      logoutBtn: "🔒 Sperren",
      plansHeading: "Meine Ziele & Aufgaben",
      planPlaceholder: "Neues Ziel oder Aufgabe hinzufügen...",
      addPlanBtn: "+ Hinzufügen",
      noPlans: "Noch keine Ziele — füge oben das erste hinzu.",
      calendarHeading: "Notiz- & Ereigniskalender",
      selectedDayLabel: "Ausgewähltes Datum:",
      dayNotesHeading: "✍️ Notizen für diesen Tag",
      calendarNotePlaceholder: "Notiz für diesen Tag...",
      addCalendarNoteBtn: "+ Notiz",
      noCalendarNotes: "Noch keine Notizen für diesen Tag.",
      happenedHeading: "🔥 Was an diesem Tag geschah",
      happenedPlaceholder: "Was ist passiert oder geblieben...",
      addHappenedBtn: "+ Ereignis",
      noHappened: "Für diesen Tag ist noch nichts eingetragen.",
      fromDiaryBadge: "Tagebuch",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board-Notiz: ",
      boardMediaEventPrefix: "Zum Board hinzugefügt: ",
      boardSketchEvent: "Skizze auf Leinwand gezeichnet",
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      changePinHeading: "PIN ändern",
      oldPinPlaceholder: "Aktueller PIN",
      newPinPlaceholder: "Neuer PIN (mind. 4 Zeichen)",
      saveNewPinBtn: "Neuen PIN speichern",
      oldPinWrong: "Der aktuelle PIN ist falsch.",
      newPinShort: "Der neue PIN muss mindestens 4 Zeichen lang sein.",
      pinUpdated: "PIN erfolgreich aktualisiert!",
      newEntryHeading: "Neuer Eintrag",
      entryTitlePlaceholder: "Titel des Eintrags...",
      entryBodyPlaceholder: "Worüber denkst du heute nach?...",
      saveEntryBtn: "Eintrag speichern",
      noEntries: "Dein Tagebuch ist noch leer. Schreibe den ersten Eintrag oder sende einen Moment vom Board.",
      openMomentBtn: "🖼️ Moment öffnen",
      deleteBtn: "Löschen",
      momentTitle: "Moodboard-Moment",
      lightboxTitle: "Bild",
      editBtn: "✏️ Bearbeiten",
      cancelBtn: "Abbrechen",
      momentDescPlaceholder: "Beschreibung des Moments...",
      saveChangesBtn: "💾 Änderungen speichern",
      permBadge: "📱 Galeriezugriff",
      permTitle: "Zugriff auf Fotos und Videos erlauben?",
      permDesc: "Die Website öffnet Galerie oder Dateien deines Geräts, um Fotos oder kurze Videos hinzuzufügen.",
      permDeny: "Nicht erlauben",
      permAllow: "Erlauben",
      notesPrefix: "Gedanken & Zitate: ",
      photosCount: "Galeriefotos auf der Leinwand: ",
      videosCount: "Galerievideos auf der Leinwand: ",
      audioCount: "Audiodateien auf der Leinwand: ",
      hasSketch: "Enthält eine Leinwandzeichnung.",
      storageFullErr: "Der Browserspeicher reicht für eine so große Datei nicht aus. Wähle eine kleinere Datei oder lösche alte Einträge."
    },
    es: {
      navBoard: "Tablero de ánimo",
      navDiary: "Diario",
      themeLabel: "Tema",
      langLabel: "Idioma del sitio",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Música",
      nightOff: "🌙 Borrador nocturno",
      nightOn: "🌙 Noche: activada",
      boardTitle: "Tablero de ánimo",
      boardSubtitle: "Añade notas, fotos, videos y pistas, dibuja en el lienzo y envía el momento al diario.",
      notePlaceholder: "Escribe un pensamiento, idea o cita...",
      addNoteBtn: "✍️ + Nota",
      addNoteShort: "+ Nota",
      pickMedia: "Elegir foto o video",
      addMediaBtn: "✨ Añadir al lienzo",
      addShort: "✨ Añadir",
      drawOff: "✏️ Dibujar",
      drawOn: "✏️ Dibujando: activado",
      eraserBtn: "🧼 Borrador",
      fillBtn: "🪣 Rellenar",
      shapeSelectAria: "Formas de Paint",
      shapeFree: "〰️ Pincel",
      shapeLine: "📏 Línea",
      shapeRect: "⬜ Rectángulo",
      shapeCircle: "⭕ Círculo",
      shapeTriangle: "🔺 Triángulo",
      shapeStar: "⭐ Estrella",
      shapeArrow: "➡️ Flecha",
      shapeHintOn: "💡 Guía: on",
      shapeHintOff: "💡 Guía: off",
      colorTitle: "Color del pincel",
      colorLabel: "Color:",
      sizeTitle: "Tamaño de pincel y borrador",
      sizeLabel: "Tamaño:",
      clearDrawingBtn: "🗑️ Borrar dibujo",
      sendToDiaryBtn: "🚀 Enviar al diario",
      calendarBtn: "📅 Calendario",
      clearBoardBtn: "Limpiar lienzo",
      pinLoginTitle: "Acceso al diario",
      pinLoginSubtitle: "Introduce tu PIN para abrir tus entradas.",
      pinCreateTitle: "Crea un PIN para tu diario",
      pinCreateSubtitle: "Protegerá tus entradas cada vez que entres.",
      pinPlaceholder: "Introduce el PIN (mín. 4 caracteres)",
      pinConfirmPlaceholder: "Repite el PIN",
      pinOpenBtn: "Abrir diario",
      pinCreateBtn: "Crear PIN y entrar",
      pinShortErr: "El PIN debe tener al menos 4 caracteres.",
      pinMismatchErr: "Los PIN no coinciden.",
      pinWrongErr: "PIN incorrecto. Inténtalo de nuevo.",
      diaryTitle: "Mi diario",
      diarySubtitle: "Notas personales, momentos del tablero y tus metas.",
      plansBtn: "🎯 Metas",
      changePinBtn: "🔑 Cambiar PIN",
      logoutBtn: "🔒 Bloquear",
      plansHeading: "Mis metas y tareas",
      planPlaceholder: "Añadir una nueva meta o tarea...",
      addPlanBtn: "+ Añadir",
      noPlans: "Aún no hay metas — añade la primera arriba.",
      calendarHeading: "Calendario de notas y sucesos",
      selectedDayLabel: "Fecha seleccionada:",
      dayNotesHeading: "✍️ Notas de este día",
      calendarNotePlaceholder: "Nota para este día...",
      addCalendarNoteBtn: "+ Nota",
      noCalendarNotes: "Aún no hay notas para este día.",
      happenedHeading: "🔥 Qué pasó este día",
      happenedPlaceholder: "Qué ocurrió o se quedó en la memoria...",
      addHappenedBtn: "+ Suceso",
      noHappened: "Aún no hay nada anotado para este día.",
      fromDiaryBadge: "Diario",
      fromBoardBadge: "Tablero",
      boardNoteEventPrefix: "Nota en tablero: ",
      boardMediaEventPrefix: "Añadido al tablero: ",
      boardSketchEvent: "Boceto dibujado en el lienzo",
      weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      changePinHeading: "Cambiar PIN",
      oldPinPlaceholder: "PIN actual",
      newPinPlaceholder: "Nuevo PIN (mín. 4 caracteres)",
      saveNewPinBtn: "Guardar nuevo PIN",
      oldPinWrong: "El PIN actual es incorrecto.",
      newPinShort: "El nuevo PIN debe tener al menos 4 caracteres.",
      pinUpdated: "¡PIN actualizado correctamente!",
      newEntryHeading: "Nueva entrada",
      entryTitlePlaceholder: "Título de la entrada...",
      entryBodyPlaceholder: "¿En qué piensas hoy?...",
      saveEntryBtn: "Guardar entrada",
      noEntries: "Tu diario está vacío. Escribe tu primera entrada o envía un momento desde el tablero.",
      openMomentBtn: "🖼️ Abrir momento",
      deleteBtn: "Eliminar",
      momentTitle: "Momento del tablero",
      lightboxTitle: "Imagen",
      editBtn: "✏️ Editar",
      cancelBtn: "Cancelar",
      momentDescPlaceholder: "Descripción del momento...",
      saveChangesBtn: "💾 Guardar cambios",
      permBadge: "📱 Acceso a galería",
      permTitle: "¿Permitir acceso a fotos y videos?",
      permDesc: "El sitio abrirá la galería o archivos de tu dispositivo para añadir fotos o videos cortos.",
      permDeny: "No permitir",
      permAllow: "Permitir",
      notesPrefix: "Pensamientos y citas: ",
      photosCount: "Fotos de galería en el lienzo: ",
      videosCount: "Videos de galería en el lienzo: ",
      audioCount: "Archivos de audio en el lienzo: ",
      hasSketch: "Incluye un dibujo del lienzo.",
      storageFullErr: "No hay suficiente memoria en el navegador para un archivo tan grande. Prueba con uno más pequeño o borra entradas antiguas."
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.ru[key] || key;
  }

  function getLocale() {
    const localeMap = {
      ru: "ru-RU",
      en: "en-US",
      uz: "uz-UZ",
      zh: "zh-CN",
      ko: "ko-KR",
      de: "de-DE",
      es: "es-ES"
    };
    return localeMap[currentLang] || "ru-RU";
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (err) {
      alert(t("storageFullErr"));
      return false;
    }
  }

  function formatDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatFullDateLabel(dateKey) {
    const parts = (dateKey || "").split("-");
    if (parts.length !== 3) return dateKey || "";
    const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dObj.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function formatNowDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return dateStr + " · " + timeStr;
  }

  function parseEntryDateKey(createdAtStr) {
    if (!createdAtStr || typeof createdAtStr !== "string") return "";
    const isoMatch = createdAtStr.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (isoMatch) {
      return isoMatch[1] + "-" + isoMatch[2].padStart(2, "0") + "-" + isoMatch[3].padStart(2, "0");
    }
    const datePart = createdAtStr.trim().split(/\s+/)[0];
    const dotMatch = datePart.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (dotMatch) {
      return dotMatch[3] + "-" + dotMatch[2].padStart(2, "0") + "-" + dotMatch[1].padStart(2, "0");
    }
    const slashMatch = datePart.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (slashMatch) {
      return slashMatch[3] + "-" + slashMatch[1].padStart(2, "0") + "-" + slashMatch[2].padStart(2, "0");
    }
    return "";
  }

  const todayObj = new Date();
  let viewYear = todayObj.getFullYear();
  let viewMonth = todayObj.getMonth();
  let selectedDateKey = formatDateKey(todayObj);

  function syncSelectedDateToNow() {
    const now = new Date();
    selectedDateKey = formatDateKey(now);
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    updateAutoDateBadges();
  }

  function updateAutoDateBadges() {
    const nowText = "📅 " + formatNowDateTime();
    const selText = "📅 " + formatFullDateLabel(selectedDateKey);

    const boardBadge = document.getElementById("boardAutoDateBadge");
    if (boardBadge) boardBadge.textContent = nowText + " (" + selText.replace(/^📅\s*/, "") + ")";

    const diaryBadge = document.getElementById("diaryAutoDateBadge");
    if (diaryBadge) diaryBadge.textContent = nowText;

    const entryBadge = document.getElementById("newEntryAutoDate");
    if (entryBadge) entryBadge.textContent = nowText;
  }

  function loadCalendarNotes() {
    try {
      return JSON.parse(localStorage.getItem(CALENDAR_NOTES_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveCalendarNotes(map) {
    return safeSetStorage(CALENDAR_NOTES_KEY, JSON.stringify(map));
  }

  function loadHappenedMap() {
    try {
      return JSON.parse(localStorage.getItem(HAPPENED_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveHappenedMap(map) {
    return safeSetStorage(HAPPENED_KEY, JSON.stringify(map));
  }

  function recordHappenedEvent(dayKey, text, sourceTag) {
    if (!dayKey || !text) return;
    const map = loadHappenedMap();
    if (!Array.isArray(map[dayKey])) {
      map[dayKey] = [];
    }
    const entryObj = { text: text, source: sourceTag || "manual" };
    const exists = map[dayKey].some(function (item) {
      const existingText = typeof item === "string" ? item : (item && item.text) || "";
      return existingText === text;
    });
    if (!exists) {
      map[dayKey].unshift(entryObj);
      saveHappenedMap(map);
    }
  }

  function normalizeCalendarNote(item) {
    if (typeof item === "string") {
      return { text: item, done: false };
    }
    return {
      text: item && item.text ? item.text : "",
      done: Boolean(item && item.done)
    };
  }

  function renderHappenedList(listEl, dayKey) {
    if (!listEl) return;
    listEl.innerHTML = "";

    const happenedMap = loadHappenedMap();
    const rawList = Array.isArray(happenedMap[dayKey]) ? happenedMap[dayKey] : [];

    const allEntries = loadEntries();
    const autoEntries = allEntries.filter(function (entry) {
      const eKey = entry.date_key || parseEntryDateKey(entry.created_at);
      return eKey === dayKey;
    });

    if (!rawList.length && !autoEntries.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noHappened");
      listEl.appendChild(emptyLi);
      return;
    }

    autoEntries.forEach(function (entry) {
      const li = document.createElement("li");
      li.className = "plan-item happened-auto-item";

      const span = document.createElement("span");
      span.className = "plan-text";
      const summary = entry.title + (entry.content ? " — " + entry.content.split("\n")[0] : "");
      span.textContent = summary;

      const badge = document.createElement("span");
      badge.className = "happened-badge";
      badge.textContent = t("fromDiaryBadge");

      li.append(span, badge);
      listEl.appendChild(li);
    });

    rawList.forEach(function (itemObj, idx) {
      const isObj = typeof itemObj === "object" && itemObj !== null;
      const text = isObj ? itemObj.text || "" : String(itemObj || "");
      const source = isObj ? itemObj.source || "manual" : "manual";

      const li = document.createElement("li");
      li.className = "plan-item" + (source === "board" ? " happened-auto-item" : "");

      const span = document.createElement("span");
      span.className = "plan-text";
      span.textContent = text;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        const updated = loadHappenedMap();
        if (Array.isArray(updated[dayKey])) {
          updated[dayKey].splice(idx, 1);
          if (!updated[dayKey].length) {
            delete updated[dayKey];
          }
          saveHappenedMap(updated);
          renderAllCalendars();
        }
      });

      if (source === "board") {
        const badge = document.createElement("span");
        badge.className = "happened-badge";
        badge.textContent = t("fromBoardBadge");
        li.append(span, badge, delBtn);
      } else {
        li.append(span, delBtn);
      }

      listEl.appendChild(li);
    });
  }

  function renderCalendarInstance(ids) {
    const monthLabelEl = document.getElementById(ids.monthLabel);
    const weekdaysEl = document.getElementById(ids.weekdays);
    const gridEl = document.getElementById(ids.grid);
    const selectedDateEl = document.getElementById(ids.selectedDate);
    const notesListEl = document.getElementById(ids.notesList);
    const happenedListEl = document.getElementById(ids.happenedList);

    if (!monthLabelEl || !weekdaysEl || !gridEl || !selectedDateEl || !notesListEl) return;

    const locale = getLocale();
    const monthDate = new Date(viewYear, viewMonth, 1);
    const monthName = monthDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
    monthLabelEl.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    selectedDateEl.textContent = formatFullDateLabel(selectedDateKey);

    weekdaysEl.innerHTML = "";
    const daysShort = t("weekdays");
    daysShort.forEach(function (wd) {
      const el = document.createElement("div");
      el.className = "calendar-weekday";
      el.textContent = wd;
      weekdaysEl.appendChild(el);
    });

    const notesMap = loadCalendarNotes();
    const happenedMap = loadHappenedMap();
    const entryDateSet = new Set(
      loadEntries()
        .map(function (en) { return en.date_key || parseEntryDateKey(en.created_at); })
        .filter(Boolean)
    );
    const todayKey = formatDateKey(new Date());

    function hasActivityOnDay(key) {
      const hasNote = Array.isArray(notesMap[key]) && notesMap[key].length > 0;
      const hasManualHappened = Array.isArray(happenedMap[key]) && happenedMap[key].length > 0;
      return hasNote || hasManualHappened || entryDateSet.has(key);
    }

    gridEl.innerHTML = "";
    const firstDayIndex = (monthDate.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = prevMonthDays - i;
      const prevDate = new Date(viewYear, viewMonth - 1, dayNum);
      const key = formatDateKey(prevDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(dayNum);
      btn.addEventListener("click", function () {
        viewYear = prevDate.getFullYear();
        viewMonth = prevDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(viewYear, viewMonth, d);
      const key = formatDateKey(currentDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn";
      if (key === todayKey) btn.classList.add("today-day");
      if (key === selectedDateKey) btn.classList.add("selected-day");

      const numSpan = document.createElement("span");
      numSpan.textContent = String(d);
      btn.appendChild(numSpan);

      if (hasActivityOnDay(key)) {
        const dot = document.createElement("span");
        dot.className = "calendar-dot";
        btn.appendChild(dot);
      }

      btn.addEventListener("click", function () {
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    const totalCells = gridEl.children.length;
    const trailingCells = (7 - (totalCells % 7)) % 7;
    for (let n = 1; n <= trailingCells; n++) {
      const nextDate = new Date(viewYear, viewMonth + 1, n);
      const key = formatDateKey(nextDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(n);
      btn.addEventListener("click", function () {
        viewYear = nextDate.getFullYear();
        viewMonth = nextDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    notesListEl.innerHTML = "";
    const rawDayNotes = Array.isArray(notesMap[selectedDateKey]) ? notesMap[selectedDateKey] : [];
    if (!rawDayNotes.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noCalendarNotes");
      notesListEl.appendChild(emptyLi);
    } else {
      rawDayNotes.forEach(function (rawItem, idx) {
        const noteObj = normalizeCalendarNote(rawItem);
        const li = document.createElement("li");
        li.className = "plan-item";

        const span = document.createElement("span");
        span.className = "plan-text" + (noteObj.done ? " crossed" : "");
        span.textContent = noteObj.text;
        span.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey]) && updatedMap[selectedDateKey][idx] !== undefined) {
            const item = normalizeCalendarNote(updatedMap[selectedDateKey][idx]);
            item.done = !item.done;
            updatedMap[selectedDateKey][idx] = item;
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "secondary-btn tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey])) {
            updatedMap[selectedDateKey].splice(idx, 1);
            if (!updatedMap[selectedDateKey].length) {
              delete updatedMap[selectedDateKey];
            }
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        li.append(span, delBtn);
        notesListEl.appendChild(li);
      });
    }

    renderHappenedList(happenedListEl, selectedDateKey);
  }

  function renderAllCalendars() {
    updateAutoDateBadges();
    renderCalendarInstance({
      monthLabel: "boardCalendarMonthLabel",
      weekdays: "boardCalendarWeekdays",
      grid: "boardCalendarGrid",
      selectedDate: "boardSelectedDateLabel",
      notesList: "boardCalendarNotesList",
      happenedList: "boardHappenedList"
    });
    renderCalendarInstance({
      monthLabel: "calendarMonthLabel",
      weekdays: "calendarWeekdays",
      grid: "calendarGrid",
      selectedDate: "selectedDateLabel",
      notesList: "calendarNotesList",
      happenedList: "diaryHappenedList"
    });
  }

  function bindCalendarControls(prevId, nextId, noteFormId, noteInputId, happenedFormId, happenedInputId) {
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const noteFormEl = document.getElementById(noteFormId);
    const happenedFormEl = document.getElementById(happenedFormId);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderAllCalendars();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderAllCalendars();
      });
    }

    if (noteFormEl) {
      noteFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(noteInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadCalendarNotes();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, done: false });
        if (saveCalendarNotes(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }

    if (happenedFormEl) {
      happenedFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(happenedInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadHappenedMap();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, source: "manual" });
        if (saveHappenedMap(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }
  }

  bindCalendarControls(
    "boardPrevMonthBtn",
    "boardNextMonthBtn",
    "boardCalendarNoteForm",
    "boardCalendarNoteInput",
    "boardHappenedForm",
    "boardHappenedInput"
  );
  bindCalendarControls(
    "prevMonthBtn",
    "nextMonthBtn",
    "calendarNoteForm",
    "calendarNoteInput",
    "diaryHappenedForm",
    "diaryHappenedInput"
  );

  const toggleBoardCalendarBtn = document.getElementById("toggleBoardCalendarBtn");
  const boardCalendarBox = document.getElementById("boardCalendarBox");
  if (toggleBoardCalendarBtn && boardCalendarBox) {
    toggleBoardCalendarBtn.addEventListener("click", function () {
      const isHidden = boardCalendarBox.classList.contains("hidden");
      boardCalendarBox.classList.toggle("hidden", !isHidden);
      if (isHidden) renderAllCalendars();
    });
  }

  let diaryUnlocked = false;
  let pendingMediaInput = null;
  let drawingEnabled = false;
  let eraserEnabled = false;
  let shapeHintEnabled = true;

  const lightboxModal = document.getElementById("imageLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  function openImageLightbox(src) {
    if (!lightboxModal || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeImageLightbox() {
    if (!lightboxModal || !lightboxImg) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeImageLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) closeImageLightbox();
    });
  }

  const sharedAudio = new Audio();
  let activeAudioBtn = null;

  function stopSharedAudio() {
    sharedAudio.pause();
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  }

  function toggleCardAudio(src, btnEl) {
    if (!src) return;
    if (activeAudioBtn === btnEl && !sharedAudio.paused) {
      stopSharedAudio();
      return;
    }
    stopSharedAudio();
    sharedAudio.src = src;
    activeAudioBtn = btnEl;
    btnEl.textContent = "⏸️";
    sharedAudio.play().catch(function () {
      stopSharedAudio();
    });
  }

  sharedAudio.addEventListener("ended", stopSharedAudio);
  sharedAudio.addEventListener("pause", function () {
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  });

  const boardView = document.getElementById("boardView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");

  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const shapeSelect = document.getElementById("shapeSelect");
  const toggleShapeHintBtn = document.getElementById("toggleShapeHintBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const previewCanvas = document.getElementById("previewCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const nightBtn = document.getElementById("nightDraftBtn");
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  function getSelectedShape() {
    if (eraserEnabled) return "free";
    return (shapeSelect && shapeSelect.value) || "free";
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key));
    });

    if (nightBtn) {
      const isNight = document.body.classList.contains("night-mode");
      nightBtn.textContent = isNight ? t("nightOn") : t("nightOff");
    }

    if (toggleDrawBtn) {
      toggleDrawBtn.textContent = drawingEnabled && !eraserEnabled ? t("drawOn") : t("drawOff");
    }

    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }

    const boardFileInput = document.getElementById("mediaFileInput");
    const boardFileName = document.getElementById("mediaFileName");
    if (boardFileName && (!boardFileInput || !boardFileInput.files || !boardFileInput.files[0])) {
      boardFileName.textContent = t("pickMedia");
    }

    const modalFileInput = document.getElementById("modalMediaFileInput");
    const modalFileName = document.getElementById("modalMediaFileName");
    if (modalFileName && (!modalFileInput || !modalFileInput.files || !modalFileInput.files[0])) {
      modalFileName.textContent = t("pickMedia");
    }

    const savedPin = localStorage.getItem(PIN_KEY);
    if (pinGateTitle && pinGateSubtitle && pinSubmitBtn) {
      if (!savedPin) {
        pinGateTitle.textContent = t("pinCreateTitle");
        pinGateSubtitle.textContent = t("pinCreateSubtitle");
        pinSubmitBtn.textContent = t("pinCreateBtn");
      } else {
        pinGateTitle.textContent = t("pinLoginTitle");
        pinGateSubtitle.textContent = t("pinLoginSubtitle");
        pinSubmitBtn.textContent = t("pinOpenBtn");
      }
    }

    renderPlans();
    renderBoard();
    renderAllCalendars();
    renderEntries();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem(THEME_KEY) || "cyber";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", function (e) {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(THEME_KEY, e.target.value);
    });
  }

  function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    localStorage.setItem(NIGHT_KEY, enabled ? "1" : "0");
    if (nightBtn) {
      nightBtn.textContent = enabled ? t("nightOn") : t("nightOff");
    }
  }
  setNightMode(localStorage.getItem(NIGHT_KEY) === "1");
  if (nightBtn) {
    nightBtn.addEventListener("click", function () {
      setNightMode(!document.body.classList.contains("night-mode"));
    });
  }

  const permModal = document.getElementById("mediaPermissionModal");
  const allowPermBtn = document.getElementById("allowMediaPermissionBtn");
  const denyPermBtn = document.getElementById("denyMediaPermissionBtn");

  function openPermissionModal(fileInputEl) {
    pendingMediaInput = fileInputEl;
    permModal.classList.add("open");
    permModal.setAttribute("aria-hidden", "false");
  }

  function closePermissionModal() {
    permModal.classList.remove("open");
    permModal.setAttribute("aria-hidden", "true");
    pendingMediaInput = null;
  }

  allowPermBtn.addEventListener("click", function () {
    localStorage.setItem(MEDIA_PERM_KEY, "granted");
    const targetInput = pendingMediaInput;
    closePermissionModal();
    if (targetInput) targetInput.click();
  });

  denyPermBtn.addEventListener("click", closePermissionModal);
  permModal.addEventListener("click", function (e) {
    if (e.target === permModal) closePermissionModal();
  });

  const musicPickBtn = document.getElementById("musicPickBtn");
  const audioPickInput = document.getElementById("audioPickInput");
  if (musicPickBtn && audioPickInput) {
    musicPickBtn.addEventListener("click", function () {
      audioPickInput.click();
    });
    audioPickInput.addEventListener("change", function () {
      const file = audioPickInput.files && audioPickInput.files[0];
      if (!file) return;
      if (file.size > 3.5 * 1024 * 1024) {
        alert(t("storageFullErr"));
        audioPickInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const cleanName = file.name.replace(/\.[^/.]+$/, "");
        addItem("audio", {
          name: cleanName,
          src: ev.target.result
        });
        recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + cleanName, "board");
        renderAllCalendars();
      };
      reader.readAsDataURL(file);
      audioPickInput.value = "";
    });
  }

  function setupMediaPicker(fileInputEl, labelEl, textEl) {
    labelEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (localStorage.getItem(MEDIA_PERM_KEY) === "granted") {
        fileInputEl.click();
      } else {
        openPermissionModal(fileInputEl);
      }
    });

    fileInputEl.addEventListener("change", function () {
      const file = fileInputEl.files && fileInputEl.files[0];
      textEl.textContent = file ? file.name : t("pickMedia");
    });
  }

  function readGalleryMedia(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error(t("pickMedia")));
        return;
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          const img = new Image();
          img.onload = function () {
            const maxSide = 1200;
            let width = img.width;
            let height = img.height;
            if (width > maxSide || height > maxSide) {
              if (width > height) {
                height = Math.round((height * maxSide) / width);
                width = maxSide;
              } else {
                width = Math.round((width * maxSide) / height);
                height = maxSide;
              }
            }
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = width;
            tempCanvas.height = height;
            const tCtx = tempCanvas.getContext("2d");
            tCtx.drawImage(img, 0, 0, width, height);
            resolve({ type: "image", content: tempCanvas.toDataURL("image/jpeg", 0.88) });
          };
          img.onerror = function () {
            resolve({ type: "image", content: ev.target.result });
          };
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      if (file.type.startsWith("video/")) {
        if (file.size > 4 * 1024 * 1024) {
          reject(new Error("<= 4 MB"));
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          resolve({ type: "video", content: ev.target.result });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      reject(new Error(t("pickMedia")));
    });
  }

  function showBoardView() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    navBoardBtn.classList.add("active");
    navDiaryBtn.classList.remove("active");
    renderBoard();
    renderAllCalendars();
    syncDrawCanvasSize();
  }

  function showPinGate() {
    stopSharedAudio();
    boardView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");

    const savedPin = localStorage.getItem(PIN_KEY);
    pinInput.value = "";
    pinConfirmInput.value = "";
    pinErrorText.classList.add("hidden");

    if (!savedPin) {
      pinGateTitle.textContent = t("pinCreateTitle");
      pinGateSubtitle.textContent = t("pinCreateSubtitle");
      pinConfirmInput.classList.remove("hidden");
      pinConfirmInput.required = true;
      pinSubmitBtn.textContent = t("pinCreateBtn");
    } else {
      pinGateTitle.textContent = t("pinLoginTitle");
      pinGateSubtitle.textContent = t("pinLoginSubtitle");
      pinConfirmInput.classList.add("hidden");
      pinConfirmInput.required = false;
      pinSubmitBtn.textContent = t("pinOpenBtn");
    }
  }

  function openDiarySection() {
    if (!diaryUnlocked) {
      showPinGate();
      return;
    }
    boardView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");
    renderPlans();
    renderAllCalendars();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoardView);
  navDiaryBtn.addEventListener("click", function () {
    diaryUnlocked = false;
    showPinGate();
  });
  document.getElementById("lockDiaryBtn").addEventListener("click", showBoardView);

  document.getElementById("pinGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY);
    const entered = pinInput.value.trim();

    if (!savedPin) {
      const confirmVal = pinConfirmInput.value.trim();
      if (entered.length < 4) {
        pinErrorText.textContent = t("pinShortErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      if (entered !== confirmVal) {
        pinErrorText.textContent = t("pinMismatchErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PIN_KEY, entered);
      diaryUnlocked = true;
      openDiarySection();
      return;
    }

    if (entered !== savedPin) {
      pinErrorText.textContent = t("pinWrongErr");
      pinErrorText.classList.remove("hidden");
      return;
    }

    diaryUnlocked = true;
    openDiarySection();
  });

  const togglePlanBtn = document.getElementById("togglePlanBtn");
  const planBox = document.getElementById("planBox");
  togglePlanBtn.addEventListener("click", function () {
    planBox.classList.toggle("open");
  });

  const openChangePinBtn = document.getElementById("openChangePinBtn");
  const changePinBox = document.getElementById("changePinBox");
  openChangePinBtn.addEventListener("click", function () {
    changePinBox.classList.toggle("open");
  });

  document.getElementById("changePinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const oldVal = document.getElementById("oldPinInput").value.trim();
    const newVal = document.getElementById("newPinInput").value.trim();
    const msg = document.getElementById("changePinMsg");
    const currentPin = localStorage.getItem(PIN_KEY);

    if (oldVal !== currentPin) {
      msg.textContent = t("oldPinWrong");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    if (newVal.length < 4) {
      msg.textContent = t("newPinShort");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    localStorage.setItem(PIN_KEY, newVal);
    document.getElementById("oldPinInput").value = "";
    document.getElementById("newPinInput").value = "";
    msg.textContent = t("pinUpdated");
    msg.style.color = "#2e7d32";
    msg.classList.remove("hidden");
  });

  function loadPlans() {
    try {
      return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function savePlans(list) {
    safeSetStorage(PLANS_KEY, JSON.stringify(list));
  }

  function renderPlans() {
    const planList = document.getElementById("planList");
    if (!planList) return;
    const plans = loadPlans();
    planList.innerHTML = "";
    if (!plans.length) {
      const empty = document.createElement("li");
      empty.className = "subtitle";
      empty.textContent = t("noPlans");
      planList.appendChild(empty);
      return;
    }
    plans.forEach(function (plan, index) {
      const li = document.createElement("li");
      li.className = "plan-item";

      const span = document.createElement("span");
      span.className = "plan-text" + (plan.done ? " crossed" : "");
      span.textContent = plan.title;
      span.addEventListener("click", function () {
        plans[index].done = !plans[index].done;
        savePlans(plans);
        renderPlans();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        plans.splice(index, 1);
        savePlans(plans);
        renderPlans();
      });

      li.append(span, delBtn);
      planList.appendChild(li);
    });
  }

  document.getElementById("addPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("planInput");
    const title = input.value.trim();
    if (!title) return;
    const plans = loadPlans();
    plans.unshift({ id: Date.now(), title: title, done: false });
    savePlans(plans);
    input.value = "";
    renderPlans();
  });

  function renderItemsIntoCanvas(targetCanvas, itemList, options) {
    const isEditable = Boolean(options && options.editable);
    const onChange = options && options.onChange;
    targetCanvas.innerHTML = "";

    function applyTransform(el, item) {
      el.style.transform = "rotate(" + (item.rot || 0) + "deg) scale(" + (item.scale || 1) + ")";
    }

    itemList.forEach(function (item) {
      item.rot = item.rot || 0;
      item.scale = item.scale || 1;

      const el = document.createElement("div");
      el.className = "board-item";
      el.style.left = (item.x || 20) + "px";
      el.style.top = (item.y || 20) + "px";
      applyTransform(el, item);

      if (item.type === "image") {
        el.classList.add("has-image");
        const img = document.createElement("img");
        img.src = item.content;
        img.alt = "";
        if (!isEditable) {
          img.style.cursor = "zoom-in";
          img.addEventListener("click", function (e) {
            e.stopPropagation();
            openImageLightbox(item.content);
          });
        }
        el.appendChild(img);
      } else if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.content;
        vid.controls = true;
        vid.playsInline = true;
        el.appendChild(vid);
      } else if (item.type === "audio" && item.content && item.content.src) {
        const row = document.createElement("div");
        row.className = "audio-sticker-row";

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "audio-play-mini";
        playBtn.textContent = "▶️";
        playBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          toggleCardAudio(item.content.src, playBtn);
        });

        const label = document.createElement("span");
        label.className = "audio-sticker-name";
        label.textContent = "🎵 " + (item.content.name || "Audio");

        row.append(playBtn, label);
        el.appendChild(row);
      } else {
        const txt = document.createElement("div");
        txt.textContent = typeof item.content === "string" ? item.content : "";
        el.appendChild(txt);
      }

      if (item.date_key) {
        const dateTag = document.createElement("div");
        dateTag.className = "item-date-tag";
        dateTag.textContent = formatFullDateLabel(item.date_key);
        el.appendChild(dateTag);
      }

      if (isEditable) {
        const tools = document.createElement("div");
        tools.className = "item-tools";

        const rotBtn = document.createElement("button");
        rotBtn.type = "button";
        rotBtn.className = "tool-btn";
        rotBtn.textContent = "↻";
        rotBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.rot = ((item.rot || 0) + 12) % 360;
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "tool-btn";
        zoomBtn.textContent = "+";
        zoomBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.scale = (item.scale || 1) >= 1.5 ? 1 : Number(((item.scale || 1) + 0.25).toFixed(2));
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          const idx = itemList.indexOf(item);
          if (idx !== -1) {
            itemList.splice(idx, 1);
            if (onChange) onChange();
            renderItemsIntoCanvas(targetCanvas, itemList, options);
          }
        });

        tools.append(rotBtn, zoomBtn, delBtn);
        el.appendChild(tools);

        let offsetX = 0;
        let offsetY = 0;
        let startX = 0;
        let startY = 0;
        let movedDistance = 0;
        let dragging = false;

        function startDrag(cx, cy) {
          dragging = true;
          movedDistance = 0;
          startX = cx;
          startY = cy;
          const rect = el.getBoundingClientRect();
          offsetX = cx - rect.left;
          offsetY = cy - rect.top;
        }

        function moveDrag(cx, cy) {
          if (!dragging) return;
          movedDistance = Math.hypot(cx - startX, cy - startY);
          const cRect = targetCanvas.getBoundingClientRect();
          const x = Math.max(0, Math.min(cx - cRect.left - offsetX, targetCanvas.clientWidth - el.offsetWidth));
          const y = Math.max(0, Math.min(cy - cRect.top - offsetY, targetCanvas.clientHeight - el.offsetHeight));
          el.style.left = x + "px";
          el.style.top = y + "px";
          item.x = Math.round(x);
          item.y = Math.round(y);
        }

        function endDrag() {
          if (dragging) {
            const wasTap = movedDistance < 6;
            dragging = false;
            if (movedDistance >= 6 && onChange) {
              onChange();
            } else if (wasTap && item.type === "image") {
              openImageLightbox(item.content);
            }
          }
        }

        el.addEventListener("mousedown", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO") {
            startDrag(e.clientX, e.clientY);
          }
        });
        document.addEventListener("mousemove", function (e) {
          moveDrag(e.clientX, e.clientY);
        });
        document.addEventListener("mouseup", endDrag);

        el.addEventListener("touchstart", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO" && e.touches[0]) {
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchmove", function (e) {
          if (dragging && e.touches[0]) {
            moveDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchend", endDrag);
      }

      targetCanvas.appendChild(el);
    });
  }

  function updateBrushSizeLabel() {
    const size = Math.max(1, Math.min(48, Number(brushSizeInput && brushSizeInput.value) || 6));
    if (brushSizeValue) {
      brushSizeValue.textContent = size + "px";
    }
    if (brushSizePreview) {
      const visualDot = Math.max(4, Math.min(34, size));
      brushSizePreview.style.width = visualDot + "px";
      brushSizePreview.style.height = visualDot + "px";
      brushSizePreview.style.background = (brushColorInput && brushColorInput.value) || "#2563eb";
      brushSizePreview.classList.toggle("eraser-mode", eraserEnabled);
    }
  }

  if (brushSizeInput) {
    updateBrushSizeLabel();
    brushSizeInput.addEventListener("input", updateBrushSizeLabel);
  }
  if (brushColorInput) {
    brushColorInput.addEventListener("input", updateBrushSizeLabel);
  }

  const drawCtx = drawCanvas.getContext("2d");
  const previewCtx = previewCanvas.getContext("2d");
  let isStroking = false;
  let hasDrawnStroke = false;
  let canvasDpr = 1;
  let shapeStartPoint = null;
  let shapeCurrentPoint = null;

  function clearPreviewLayer() {
    if (!previewCtx) return;
    previewCtx.save();
    previewCtx.setTransform(1, 0, 0, 1, 0, 0);
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewCtx.restore();
  }

  function traceShapePath(ctx, shapeType, p1, p2) {
    const x1 = p1.x;
    const y1 = p1.y;
    const x2 = p2.x;
    const y2 = p2.y;
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);

    ctx.beginPath();

    if (shapeType === "line") {
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      return;
    }

    if (shapeType === "rect") {
      ctx.rect(minX, minY, w, h);
      return;
    }

    if (shapeType === "circle") {
      const rx = w / 2;
      const ry = h / 2;
      ctx.ellipse(minX + rx, minY + ry, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
      return;
    }

    if (shapeType === "triangle") {
      ctx.moveTo(minX + w / 2, minY);
      ctx.lineTo(minX + w, minY + h);
      ctx.lineTo(minX, minY + h);
      ctx.closePath();
      return;
    }

    if (shapeType === "arrow") {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = Math.min(28, Math.max(10, Math.hypot(x2 - x1, y2 - y1) * 0.32));
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      return;
    }

    if (shapeType === "star") {
      const cx = minX + w / 2;
      const cy = minY + h / 2;
      const outerRx = Math.max(4, w / 2);
      const outerRy = Math.max(4, h / 2);
      const innerRx = outerRx * 0.42;
      const innerRy = outerRy * 0.42;
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = (i * Math.PI) / spikes - Math.PI / 2;
        const isOuter = i % 2 === 0;
        const px = cx + Math.cos(rad) * (isOuter ? outerRx : innerRx);
        const py = cy + Math.sin(rad) * (isOuter ? outerRy : innerRy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
  }

  function renderShapeGuide(shapeType, p1, p2) {
    clearPreviewLayer();
    if (!previewCtx || !p1 || !p2) return;
    const strokeCol = (brushColorInput && brushColorInput.value) || "#2563eb";
    const lineW = Number(brushSizeInput && brushSizeInput.value) || 6;

    if (shapeHintEnabled) {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = Math.max(1.5, Math.min(lineW, 4));
      previewCtx.setLineDash([6, 5]);
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();

      const minX = Math.min(p1.x, p2.x);
      const minY = Math.min(p1.y, p2.y);
      const w = Math.round(Math.abs(p2.x - p1.x));
      const h = Math.round(Math.abs(p2.y - p1.y));
      const infoText = w + " × " + h + " px";

      previewCtx.setLineDash([]);
      previewCtx.font = "600 12px system-ui, -apple-system, sans-serif";
      const metrics = previewCtx.measureText(infoText);
      const boxW = metrics.width + 14;
      const boxH = 22;
      const boxX = Math.max(6, Math.min(minX, boardContainer.clientWidth - boxW - 6));
      const boxY = minY > 30 ? minY - 28 : Math.min(boardContainer.clientHeight - boxH - 6, Math.max(p1.y, p2.y) + 8);

      previewCtx.fillStyle = "rgba(22, 35, 59, 0.86)";
      previewCtx.fillRect(boxX, boxY, boxW, boxH);
      previewCtx.fillStyle = "#ffffff";
      previewCtx.fillText(infoText, boxX + 7, boxY + 15);
      previewCtx.restore();
    } else {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = lineW;
      previewCtx.lineCap = "round";
      previewCtx.lineJoin = "round";
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();
      previewCtx.restore();
    }
  }

  function commitShapeToMainCanvas(shapeType, p1, p2) {
    if (!p1 || !p2) return;
    drawCtx.save();
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.strokeStyle = (brushColorInput && brushColorInput.value) || "#2563eb";
    drawCtx.lineWidth = Number(brushSizeInput && brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    traceShapePath(drawCtx, shapeType, p1, p2);
    drawCtx.stroke();
    drawCtx.restore();
    hasDrawnStroke = true;
    saveDrawingData();
  }

  function saveDrawingData() {
    if (!hasDrawnStroke) {
      localStorage.removeItem(DRAWING_KEY);
      return;
    }
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  }

  function syncDrawCanvasSize() {
    const cssW = Math.max(1, boardContainer.clientWidth);
    const cssH = Math.max(1, boardContainer.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);

    if (drawCanvas.width === targetW && drawCanvas.height === targetH && canvasDpr === dpr) return;

    const prevDataUrl = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : localStorage.getItem(DRAWING_KEY);
    canvasDpr = dpr;
    drawCanvas.width = targetW;
    drawCanvas.height = targetH;
    previewCanvas.width = targetW;
    previewCanvas.height = targetH;
    drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    previewCtx.lineCap = "round";
    previewCtx.lineJoin = "round";

    if (prevDataUrl) {
      const img = new Image();
      img.onload = function () {
        drawCtx.save();
        drawCtx.setTransform(1, 0, 0, 1, 0, 0);
        drawCtx.drawImage(img, 0, 0, targetW, targetH);
        drawCtx.restore();
        hasDrawnStroke = true;
      };
      img.src = prevDataUrl;
    }
  }

  function syncToolButtons() {
    const activeCanvas = drawingEnabled || eraserEnabled;
    boardContainer.classList.toggle("drawing-active", activeCanvas);
    if (toggleDrawBtn) {
      const penActive = drawingEnabled && !eraserEnabled;
      toggleDrawBtn.classList.toggle("active-tool", penActive);
      toggleDrawBtn.textContent = penActive ? t("drawOn") : t("drawOff");
    }
    if (toggleEraserBtn) {
      toggleEraserBtn.classList.toggle("active-tool", eraserEnabled);
    }
    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.classList.toggle("active-tool", shapeHintEnabled);
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }
    updateBrushSizeLabel();
  }

  function setDrawingMode(enabled) {
    drawingEnabled = enabled;
    if (!enabled) eraserEnabled = false;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  function setEraserMode(enabled) {
    eraserEnabled = enabled;
    drawingEnabled = enabled;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  toggleDrawBtn.addEventListener("click", function () {
    if (drawingEnabled && !eraserEnabled) {
      setDrawingMode(false);
    } else {
      eraserEnabled = false;
      setDrawingMode(true);
    }
  });

  if (toggleEraserBtn) {
    toggleEraserBtn.addEventListener("click", function () {
      if (eraserEnabled) {
        setEraserMode(false);
      } else {
        setEraserMode(true);
      }
    });
  }

  if (shapeSelect) {
    shapeSelect.addEventListener("change", function () {
      if (shapeSelect.value !== "free") {
        eraserEnabled = false;
        setDrawingMode(true);
      }
    });
  }

  if (toggleShapeHintBtn) {
    toggleShapeHintBtn.addEventListener("click", function () {
      shapeHintEnabled = !shapeHintEnabled;
      syncToolButtons();
      if (isStroking && shapeStartPoint && shapeCurrentPoint && getSelectedShape() !== "free") {
        renderShapeGuide(getSelectedShape(), shapeStartPoint, shapeCurrentPoint);
      }
    });
  }

  if (fillCanvasBtn) {
    fillCanvasBtn.addEventListener("click", function () {
      syncDrawCanvasSize();
      syncSelectedDateToNow();
      const fillColor = (brushColorInput && brushColorInput.value) || "#2563eb";
      drawCtx.save();
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.fillStyle = fillColor;
      drawCtx.fillRect(0, 0, boardContainer.clientWidth, boardContainer.clientHeight);
      drawCtx.restore();
      hasDrawnStroke = true;
      saveDrawingData();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    });
  }

  clearDrawingBtn.addEventListener("click", function () {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
  });

  function getCanvasPoint(clientX, clientY) {
    const rect = previewCanvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startStroke(clientX, clientY) {
    if (!drawingEnabled && !eraserEnabled) return;
    isStroking = true;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeStartPoint = pt;
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    hasDrawnStroke = true;
    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.beginPath();
    drawCtx.moveTo(pt.x, pt.y);
    drawCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function moveStroke(clientX, clientY) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking) return;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function endStroke() {
    if (!isStroking) return;
    const activeShape = getSelectedShape();
    isStroking = false;

    if (activeShape !== "free") {
      clearPreviewLayer();
      if (shapeStartPoint && shapeCurrentPoint) {
        commitShapeToMainCanvas(activeShape, shapeStartPoint, shapeCurrentPoint);
        syncSelectedDateToNow();
        recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
        renderAllCalendars();
      }
      shapeStartPoint = null;
      shapeCurrentPoint = null;
      return;
    }

    drawCtx.closePath();
    saveDrawingData();
    if (!eraserEnabled) {
      syncSelectedDateToNow();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    }
  }

  previewCanvas.addEventListener("mousedown", function (e) {
    startStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mousemove", function (e) {
    moveStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", endStroke);

  previewCanvas.addEventListener("touchstart", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !e.touches[0]) return;
    e.preventDefault();
    startStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchmove", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking || !e.touches[0]) return;
    e.preventDefault();
    moveStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchend", endStroke);
  window.addEventListener("resize", syncDrawCanvasSize);

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function saveEntries(list) {
    return safeSetStorage(ENTRIES_KEY, JSON.stringify(list));
  }

  const momentModal = document.getElementById("momentModal");
  const modalWindow = momentModal.querySelector(".modal-window");
  const modalBoardCanvas = document.getElementById("modalBoardCanvas");
  let activeEntryId = null;
  let activeModalItems = [];
  let initialModalItems = [];
  let initialModalContent = "";
  let isModalEditing = false;

  function refreshModalCanvas() {
    renderItemsIntoCanvas(modalBoardCanvas, activeModalItems, { editable: isModalEditing });
  }

  function closeMomentModal() {
    stopSharedAudio();
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    momentModal.classList.remove("open");
    momentModal.setAttribute("aria-hidden", "true");
  }

  function openMomentModal(entry) {
    activeEntryId = entry.id;
    initialModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    activeModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    initialModalContent = entry.content || "";
    isModalEditing = false;
    modalWindow.classList.remove("editing");

    document.getElementById("modalMomentTitle").textContent = entry.title || t("momentTitle");
    document.getElementById("modalMomentMeta").textContent = entry.created_at;

    const textEl = document.getElementById("modalMomentText");
    textEl.innerHTML = "";
    const p = document.createElement("div");
    p.textContent = entry.content || "";
    textEl.appendChild(p);

    if (entry.drawing_data) {
      const sketchImg = document.createElement("img");
      sketchImg.src = entry.drawing_data;
      sketchImg.alt = "";
      sketchImg.className = "moment-sketch-preview";
      sketchImg.addEventListener("click", function () {
        openImageLightbox(entry.drawing_data);
      });
      textEl.appendChild(sketchImg);
    }

    document.getElementById("modalContentTextarea").value = entry.content || "";

    refreshModalCanvas();
    momentModal.classList.add("open");
    momentModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("modalEditBtn").addEventListener("click", function () {
    isModalEditing = true;
    modalWindow.classList.add("editing");
    refreshModalCanvas();
  });

  document.getElementById("modalCancelEditBtn").addEventListener("click", function () {
    activeModalItems = JSON.parse(JSON.stringify(initialModalItems));
    document.getElementById("modalContentTextarea").value = initialModalContent;
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    refreshModalCanvas();
  });

  function addItemToModal(type, content) {
    if (!isModalEditing) return;
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    activeModalItems.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: formatDateKey(new Date()),
      x: 24 + ((activeModalItems.length * 30) % 240),
      y: 24 + ((activeModalItems.length * 24) % 180),
      rot: 0,
      scale: 1
    });
    refreshModalCanvas();
  }

  document.getElementById("modalAddNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("modalNoteInput");
    addItemToModal("note", inp.value.trim());
    inp.value = "";
  });

  const modalFileInput = document.getElementById("modalMediaFileInput");
  const modalFileLabel = document.getElementById("modalMediaFileLabel");
  const modalFileName = document.getElementById("modalMediaFileName");
  setupMediaPicker(modalFileInput, modalFileLabel, modalFileName);

  document.getElementById("modalAddMediaBtn").addEventListener("click", async function () {
    const file = modalFileInput.files && modalFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItemToModal(media.type, media.content);
      modalFileInput.value = "";
      modalFileName.textContent = t("pickMedia");
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("modalSaveForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const entries = loadEntries();
    const idx = entries.findIndex(function (item) {
      return item.id === activeEntryId;
    });
    if (idx !== -1) {
      entries[idx].content = document.getElementById("modalContentTextarea").value.trim();
      entries[idx].board_items = activeModalItems;
      if (saveEntries(entries)) {
        renderEntries();
        renderAllCalendars();
        openMomentModal(entries[idx]);
      }
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeMomentModal);
  momentModal.addEventListener("click", function (e) {
    if (e.target === momentModal) closeMomentModal();
  });

  function renderEntries() {
    const container = document.getElementById("entriesList");
    if (!container) return;
    const entries = loadEntries();
    container.innerHTML = "";

    if (!entries.length) {
      const card = document.createElement("div");
      card.className = "card";
      const p = document.createElement("p");
      p.className = "subtitle";
      p.textContent = t("noEntries");
      card.appendChild(p);
      container.appendChild(card);
      return;
    }

    entries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "entry-card";

      const top = document.createElement("div");
      top.className = "entry-top";

      const info = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.textContent = entry.title;
      const metaEl = document.createElement("div");
      metaEl.className = "entry-meta";
      metaEl.textContent = entry.created_at;
      info.append(titleEl, metaEl);

      const actions = document.createElement("div");
      actions.className = "header-actions";

      const hasMomentVisuals = (Array.isArray(entry.board_items) && entry.board_items.length > 0) || Boolean(entry.drawing_data);
      if (hasMomentVisuals) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "secondary-btn";
        viewBtn.textContent = t("openMomentBtn");
        viewBtn.addEventListener("click", function () {
          openMomentModal(entry);
        });
        actions.appendChild(viewBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.textContent = t("deleteBtn");
      delBtn.addEventListener("click", function () {
        const updated = loadEntries().filter(function (it) {
          return it.id !== entry.id;
        });
        saveEntries(updated);
        renderEntries();
        renderAllCalendars();
      });
      actions.appendChild(delBtn);

      top.append(info, actions);
      card.appendChild(top);

      if (entry.content) {
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = entry.content;
        card.appendChild(body);
      }

      container.appendChild(card);
    });
  }

  document.getElementById("newEntryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInp = document.getElementById("entryTitleInput");
    const contentInp = document.getElementById("entryContentInput");

    syncSelectedDateToNow();
    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: titleInp.value.trim(),
      content: contentInp.value.trim(),
      board_items: [],
      drawing_data: null
    });
    if (saveEntries(entries)) {
      titleInp.value = "";
      contentInp.value = "";
      renderEntries();
      renderAllCalendars();
    }
  });

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    return safeSetStorage(BOARD_KEY, JSON.stringify(items));
  }

  function renderBoard() {
    renderItemsIntoCanvas(itemsLayer, items, { editable: true, onChange: saveItems });
  }

  function addItem(type, content) {
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    setDrawingMode(false);
    syncSelectedDateToNow();
    items.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: selectedDateKey,
      x: 28 + ((items.length * 32) % 260),
      y: 28 + ((items.length * 26) % 200),
      rot: 0,
      scale: 1
    });
    if (!saveItems()) {
      items.pop();
      return;
    }
    renderBoard();
    renderAllCalendars();
  }

  document.getElementById("addNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("noteInput");
    const noteText = inp.value.trim();
    if (!noteText) return;
    addItem("note", noteText);
    recordHappenedEvent(selectedDateKey, t("boardNoteEventPrefix") + "«" + noteText + "»", "board");
    inp.value = "";
    renderAllCalendars();
  });

  const boardFileInput = document.getElementById("mediaFileInput");
  const boardFileLabel = document.getElementById("mediaFileLabel");
  const boardFileName = document.getElementById("mediaFileName");
  setupMediaPicker(boardFileInput, boardFileLabel, boardFileName);

  document.getElementById("addMediaBtn").addEventListener("click", async function () {
    const file = boardFileInput.files && boardFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItem(media.type, media.content);
      recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + file.name, "board");
      boardFileInput.value = "";
      boardFileName.textContent = t("pickMedia");
      renderAllCalendars();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("clearBoardBtn").addEventListener("click", function () {
    stopSharedAudio();
    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
    stopSharedAudio();
    syncSelectedDateToNow();
    const notes = items.filter(function (it) {
      return it.type === "note";
    }).map(function (it) {
      return "«" + it.content + "»";
    });
    const imgs = items.filter(function (it) {
      return it.type === "image";
    }).length;
    const vids = items.filter(function (it) {
      return it.type === "video";
    }).length;
    const audios = items.filter(function (it) {
      return it.type === "audio";
    }).length;
    const drawingSnapshot = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;

    const parts = [];
    if (notes.length) parts.push(t("notesPrefix") + notes.join(", "));
    if (imgs > 0) parts.push(t("photosCount") + imgs);
    if (vids > 0) parts.push(t("videosCount") + vids);
    if (audios > 0) parts.push(t("audioCount") + audios);
    if (drawingSnapshot) parts.push(t("hasSketch"));
    if (!parts.length) parts.push(t("momentTitle"));

    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: t("momentTitle"),
      content: parts.join("\n"),
      board_items: JSON.parse(JSON.stringify(items)),
      drawing_data: drawingSnapshot
    });
    if (!saveEntries(entries)) return;

    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
    showPinGate();
  });

  applyLanguage(currentLang);
  syncDrawCanvasSize();
  renderBoard();
  renderAllCalendars();
})();
(function () {
  const THEME_KEY = "boy_mood_diary_theme";
  const NIGHT_KEY = "boy_mood_diary_night";
  const LANG_KEY = "boy_mood_diary_lang";
  const BOARD_KEY = "boy_mood_diary_board_items";
  const DRAWING_KEY = "boy_mood_diary_board_drawing";
  const PIN_KEY = "boy_mood_diary_pin_code";
  const ENTRIES_KEY = "boy_mood_diary_entries_v1";
  const PLANS_KEY = "boy_mood_diary_plans_v1";
  const CALENDAR_NOTES_KEY = "boy_mood_diary_calendar_notes_v1";
  const HAPPENED_KEY = "boy_mood_diary_happened_v1";
  const MEDIA_PERM_KEY = "boy_mood_diary_media_permission";

  const TRANSLATIONS = {
    ru: {
      navBoard: "Борд настроения",
      navDiary: "Дневник",
      themeLabel: "Тема оформления",
      langLabel: "Язык сайта",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Музыка",
      nightOff: "🌙 Ночной черновик",
      nightOn: "🌙 Ночь: вкл",
      boardTitle: "Борд настроения",
      boardSubtitle: "Добавляй заметки, фото, видео и треки, рисуй на холсте и отправляй момент в дневник.",
      notePlaceholder: "Запиши мысль, идею или цитату...",
      addNoteBtn: "✍️ + Заметка",
      addNoteShort: "+ Заметка",
      pickMedia: "Выбрать фото или видео",
      addMediaBtn: "✨ Добавить на холст",
      addShort: "✨ Добавить",
      drawOff: "✏️ Рисовать",
      drawOn: "✏️ Рисую: вкл",
      eraserBtn: "🧼 Ластик",
      fillBtn: "🪣 Заливка",
      shapeSelectAria: "Фигуры как в Paint",
      shapeFree: "〰️ Кисть",
      shapeLine: "📏 Линия",
      shapeRect: "⬜ Прямоугольник",
      shapeCircle: "⭕ Круг",
      shapeTriangle: "🔺 Треугольник",
      shapeStar: "⭐ Звезда",
      shapeArrow: "➡️ Стрелка",
      shapeHintOn: "💡 Подсказка: вкл",
      shapeHintOff: "💡 Подсказка: выкл",
      colorTitle: "Цвет кисти",
      colorLabel: "Цвет:",
      sizeTitle: "Толщина кисти и ластика",
      sizeLabel: "Толщина:",
      clearDrawingBtn: "🗑️ Стереть рисунок",
      sendToDiaryBtn: "🚀 Отправить в дневник",
      calendarBtn: "📅 Календарь",
      clearBoardBtn: "Очистить холст",
      pinLoginTitle: "Вход в личный дневник",
      pinLoginSubtitle: "Введи ПИН-код, чтобы открыть свои записи.",
      pinCreateTitle: "Придумай ПИН-код для дневника",
      pinCreateSubtitle: "Он будет защищать твои записи при каждом входе.",
      pinPlaceholder: "Введи ПИН-код (минимум 4 символа)",
      pinConfirmPlaceholder: "Повтори ПИН-код",
      pinOpenBtn: "Открыть дневник",
      pinCreateBtn: "Создать ПИН и войти",
      pinShortErr: "ПИН-код должен быть не короче 4 символов.",
      pinMismatchErr: "ПИН-коды не совпадают.",
      pinWrongErr: "Неверный ПИН-код. Попробуй ещё раз.",
      diaryTitle: "Мой дневник",
      diarySubtitle: "Личные записи, моменты с борда и твои цели на день.",
      plansBtn: "🎯 Задачи",
      changePinBtn: "🔑 Сменить ПИН",
      logoutBtn: "🔒 Выйти",
      plansHeading: "Мои задачи и цели",
      planPlaceholder: "Добавить новую задачу или цель...",
      addPlanBtn: "+ Добавить",
      noPlans: "Пока задач нет — добавь первую выше.",
      calendarHeading: "Календарь заметок и событий",
      selectedDayLabel: "Выбранная дата:",
      dayNotesHeading: "✍️ Заметки на этот день",
      calendarNotePlaceholder: "Заметка на этот день...",
      addCalendarNoteBtn: "+ Заметка",
      noCalendarNotes: "На этот день заметок пока нет.",
      happenedHeading: "🔥 Что произошло в этот день",
      happenedPlaceholder: "Что случилось или запомнилось...",
      addHappenedBtn: "+ Событие",
      noHappened: "Пока ничего не отмечено за этот день.",
      fromDiaryBadge: "Дневник",
      fromBoardBadge: "Борд",
      boardNoteEventPrefix: "Заметка на борде: ",
      boardMediaEventPrefix: "Добавлено на борд: ",
      boardSketchEvent: "Нарисован рисунок на холсте",
      weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      changePinHeading: "Смена ПИН-кода",
      oldPinPlaceholder: "Текущий ПИН-код",
      newPinPlaceholder: "Новый ПИН-код (минимум 4 символа)",
      saveNewPinBtn: "Сохранить новый ПИН",
      oldPinWrong: "Текущий ПИН-код введён неверно.",
      newPinShort: "Новый ПИН-код должен быть не короче 4 символов.",
      pinUpdated: "ПИН-код успешно обновлён!",
      newEntryHeading: "Новая запись",
      entryTitlePlaceholder: "Заголовок записи...",
      entryBodyPlaceholder: "О чём ты думаешь сегодня?...",
      saveEntryBtn: "Сохранить запись",
      noEntries: "В дневнике пока пусто. Напиши первую запись или отправь момент с борда.",
      openMomentBtn: "🖼️ Открыть момент",
      deleteBtn: "Удалить",
      momentTitle: "Момент с борда настроения",
      lightboxTitle: "Рисунок",
      editBtn: "✏️ Исправить",
      cancelBtn: "Отмена",
      momentDescPlaceholder: "Описание момента...",
      saveChangesBtn: "💾 Сохранить изменения",
      permBadge: "📱 Доступ к галерее",
      permTitle: "Разрешить доступ к фото и видео?",
      permDesc: "Сайт откроет галерею или файлы твоего устройства, чтобы ты мог добавить выбранное фото или короткое видео на борд настроения.",
      permDeny: "Не разрешать",
      permAllow: "Разрешить",
      notesPrefix: "Мысли и цитаты: ",
      photosCount: "Фото из галереи на холсте: ",
      videosCount: "Видео из галереи на холсте: ",
      audioCount: "Аудиофайлов на холсте: ",
      hasSketch: "Есть рисунок с холста.",
      storageFullErr: "Не хватает памяти браузера для такого большого файла. Попробуй файл поменьше или удали старые записи."
    },
    en: {
      navBoard: "Mood Board",
      navDiary: "Diary",
      themeLabel: "Theme",
      langLabel: "Site language",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Music",
      nightOff: "🌙 Night draft",
      nightOn: "🌙 Night: on",
      boardTitle: "Mood Board",
      boardSubtitle: "Add notes, photos, videos, and tracks, draw on the canvas, and send the moment to your diary.",
      notePlaceholder: "Write a thought, idea, or quote...",
      addNoteBtn: "✍️ + Note",
      addNoteShort: "+ Note",
      pickMedia: "Choose photo or video",
      addMediaBtn: "✨ Add to canvas",
      addShort: "✨ Add",
      drawOff: "✏️ Draw",
      drawOn: "✏️ Drawing: on",
      eraserBtn: "🧼 Eraser",
      fillBtn: "🪣 Fill",
      shapeSelectAria: "Paint shapes",
      shapeFree: "〰️ Brush",
      shapeLine: "📏 Line",
      shapeRect: "⬜ Rectangle",
      shapeCircle: "⭕ Circle",
      shapeTriangle: "🔺 Triangle",
      shapeStar: "⭐ Star",
      shapeArrow: "➡️ Arrow",
      shapeHintOn: "💡 Hint: on",
      shapeHintOff: "💡 Hint: off",
      colorTitle: "Brush color",
      colorLabel: "Color:",
      sizeTitle: "Brush & eraser size",
      sizeLabel: "Size:",
      clearDrawingBtn: "🗑️ Clear drawing",
      sendToDiaryBtn: "🚀 Send to diary",
      calendarBtn: "📅 Calendar",
      clearBoardBtn: "Clear canvas",
      pinLoginTitle: "Diary Login",
      pinLoginSubtitle: "Enter your PIN to open your entries.",
      pinCreateTitle: "Create a PIN for your diary",
      pinCreateSubtitle: "It will protect your entries every time you sign in.",
      pinPlaceholder: "Enter PIN (at least 4 characters)",
      pinConfirmPlaceholder: "Confirm PIN",
      pinOpenBtn: "Open diary",
      pinCreateBtn: "Create PIN & enter",
      pinShortErr: "PIN must be at least 4 characters long.",
      pinMismatchErr: "PINs do not match.",
      pinWrongErr: "Incorrect PIN. Try again.",
      diaryTitle: "My Diary",
      diarySubtitle: "Personal logs, board moments, and your daily targets.",
      plansBtn: "🎯 Goals",
      changePinBtn: "🔑 Change PIN",
      logoutBtn: "🔒 Lock",
      plansHeading: "My Goals & Tasks",
      planPlaceholder: "Add a new goal or task...",
      addPlanBtn: "+ Add",
      noPlans: "No goals yet — add your first one above.",
      calendarHeading: "Notes & Events Calendar",
      selectedDayLabel: "Selected date:",
      dayNotesHeading: "✍️ Notes for this day",
      calendarNotePlaceholder: "Note for this day...",
      addCalendarNoteBtn: "+ Note",
      noCalendarNotes: "No notes for this day yet.",
      happenedHeading: "🔥 What happened today",
      happenedPlaceholder: "What happened or stood out...",
      addHappenedBtn: "+ Event",
      noHappened: "Nothing logged for this day yet.",
      fromDiaryBadge: "Diary",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board note: ",
      boardMediaEventPrefix: "Added to board: ",
      boardSketchEvent: "Drew a sketch on canvas",
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      changePinHeading: "Change PIN",
      oldPinPlaceholder: "Current PIN",
      newPinPlaceholder: "New PIN (at least 4 characters)",
      saveNewPinBtn: "Save new PIN",
      oldPinWrong: "Current PIN is incorrect.",
      newPinShort: "New PIN must be at least 4 characters long.",
      pinUpdated: "PIN updated successfully!",
      newEntryHeading: "New Entry",
      entryTitlePlaceholder: "Entry title...",
      entryBodyPlaceholder: "What are you thinking about today?...",
      saveEntryBtn: "Save entry",
      noEntries: "Your diary is empty. Write your first entry or send a moment from the board.",
      openMomentBtn: "🖼️ Open moment",
      deleteBtn: "Delete",
      momentTitle: "Mood Board Moment",
      lightboxTitle: "Artwork",
      editBtn: "✏️ Edit",
      cancelBtn: "Cancel",
      momentDescPlaceholder: "Moment description...",
      saveChangesBtn: "💾 Save changes",
      permBadge: "📱 Gallery Access",
      permTitle: "Allow access to photos and videos?",
      permDesc: "The site will open your device gallery or files so you can add a selected photo or short video to the mood board.",
      permDeny: "Don't allow",
      permAllow: "Allow",
      notesPrefix: "Thoughts & quotes: ",
      photosCount: "Gallery photos on canvas: ",
      videosCount: "Gallery videos on canvas: ",
      audioCount: "Audio tracks on canvas: ",
      hasSketch: "Includes a canvas drawing.",
      storageFullErr: "Browser storage is full for a file this large. Try a smaller file or remove old entries."
    },
    uz: {
      navBoard: "Kayfiyat taxtasi",
      navDiary: "Kundalik",
      themeLabel: "Mavzu",
      langLabel: "Sayt tili",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musiqa",
      nightOff: "🌙 Tungi qoralama",
      nightOn: "🌙 Tun: yoqilgan",
      boardTitle: "Kayfiyat taxtasi",
      boardSubtitle: "Eslatma, rasm, video va trek qo'shing, xolstga chizing va lahzani kundalikka yuboring.",
      notePlaceholder: "Fikr, g'oya yoki iqtibos yozing...",
      addNoteBtn: "✍️ + Eslatma",
      addNoteShort: "+ Eslatma",
      pickMedia: "Rasm yoki video tanlash",
      addMediaBtn: "✨ Xolstga qo'shish",
      addShort: "✨ Qo'shish",
      drawOff: "✏️ Chizish",
      drawOn: "✏️ Chizish: yoqilgan",
      eraserBtn: "🧼 O'chirg'ich",
      fillBtn: "🪣 Bo'yash",
      shapeSelectAria: "Paint shakllari",
      shapeFree: "〰️ Mo'yqalam",
      shapeLine: "📏 Chiziq",
      shapeRect: "⬜ To'rtburchak",
      shapeCircle: "⭕ Doira",
      shapeTriangle: "🔺 Uchburchak",
      shapeStar: "⭐ Yulduz",
      shapeArrow: "➡️ Strelka",
      shapeHintOn: "💡 Ko'rsatma: yoq",
      shapeHintOff: "💡 Ko'rsatma: o'ch",
      colorTitle: "Mo'yqalam rangi",
      colorLabel: "Rang:",
      sizeTitle: "Mo'yqalam va o'chirg'ich qalinligi",
      sizeLabel: "Qalinlik:",
      clearDrawingBtn: "🗑️ Chizmani o'chirish",
      sendToDiaryBtn: "🚀 Kundalikka yuborish",
      calendarBtn: "📅 Taqvim",
      clearBoardBtn: "Xolstni tozalash",
      pinLoginTitle: "Kundalikka kirish",
      pinLoginSubtitle: "Yozuvlarni ochish uchun PIN-kodni kiriting.",
      pinCreateTitle: "Kundalik uchun PIN-kod yarating",
      pinCreateSubtitle: "U har safar kirishda yozuvlaringizni himoya qiladi.",
      pinPlaceholder: "PIN-kodni kiriting (kamida 4 belgi)",
      pinConfirmPlaceholder: "PIN-kodni takrorlang",
      pinOpenBtn: "Kundalikni ochish",
      pinCreateBtn: "PIN yaratish va kirish",
      pinShortErr: "PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinMismatchErr: "PIN-kodlar mos kelmadi.",
      pinWrongErr: "PIN-kod noto'g'ri. Qayta urinib ko'ring.",
      diaryTitle: "Mening kundaligim",
      diarySubtitle: "Shaxsiy yozuvlar, taxtadagi lahzalar va maqsadlaringiz.",
      plansBtn: "🎯 Maqsadlar",
      changePinBtn: "🔑 PIN-ni o'zgartirish",
      logoutBtn: "🔒 Chiqish",
      plansHeading: "Mening maqsadlarim",
      planPlaceholder: "Yangi vazifa yoki maqsad qo'shish...",
      addPlanBtn: "+ Qo'shish",
      noPlans: "Hali vazifalar yo'q — birinchisini yuqorida qo'shing.",
      calendarHeading: "Eslatmalar va voqealar taqvimi",
      selectedDayLabel: "Tanlangan sana:",
      dayNotesHeading: "✍️ Shu kun uchun eslatmalar",
      calendarNotePlaceholder: "Shu kun uchun eslatma...",
      addCalendarNoteBtn: "+ Eslatma",
      noCalendarNotes: "Bu kun uchun hali eslatmalar yo'q.",
      happenedHeading: "🔥 Bugun nima bo'ldi",
      happenedPlaceholder: "Nima sodir bo'ldi yoki esda qoldi...",
      addHappenedBtn: "+ Voqea",
      noHappened: "Bu kun uchun hali hech narsa belgilanmagan.",
      fromDiaryBadge: "Kundalik",
      fromBoardBadge: "Taxta",
      boardNoteEventPrefix: "Taxtadagi eslatma: ",
      boardMediaEventPrefix: "Taxtaga qo'shildi: ",
      boardSketchEvent: "Xolstga rasm chizildi",
      weekdays: ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"],
      changePinHeading: "PIN-kodni o'zgartirish",
      oldPinPlaceholder: "Joriy PIN-kod",
      newPinPlaceholder: "Yangi PIN-kod (kamida 4 belgi)",
      saveNewPinBtn: "Yangi PIN-ni saqlash",
      oldPinWrong: "Joriy PIN-kod noto'g'ri.",
      newPinShort: "Yangi PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinUpdated: "PIN-kod muvaffaqiyatli yangilandi!",
      newEntryHeading: "Yangi yozuv",
      entryTitlePlaceholder: "Yozuv sarlavhasi...",
      entryBodyPlaceholder: "Bugun nimalar haqida o'ylayapsiz?...",
      saveEntryBtn: "Yozuvni saqlash",
      noEntries: "Kundalik hozircha bo'sh. Birinchi yozuvni yozing yoki taxtadan lahza yuboring.",
      openMomentBtn: "🖼️ Lahzani ochish",
      deleteBtn: "O'chirish",
      momentTitle: "Kayfiyat taxtasidagi lahza",
      lightboxTitle: "Rasm",
      editBtn: "✏️ Tahrirlash",
      cancelBtn: "Bekor qilish",
      momentDescPlaceholder: "Lahza tavsifi...",
      saveChangesBtn: "💾 O'zgarishlarni saqlash",
      permBadge: "📱 Galereyaga ruxsat",
      permTitle: "Foto va videolarga ruxsat berasizmi?",
      permDesc: "Sayt qurilmadagi galereya yoki fayllarni ochib, tanlangan rasm yoki qisqa videoni taxtaga qo'shadi.",
      permDeny: "Ruxsat bermaslik",
      permAllow: "Ruxsat berish",
      notesPrefix: "Fikrlar va iqtiboslar: ",
      photosCount: "Xolstdagi galereya rasmlari: ",
      videosCount: "Xolstdagi galereya videolari: ",
      audioCount: "Xolstdagi audiofayllar: ",
      hasSketch: "Xolstdan chizma mavjud.",
      storageFullErr: "Bunday katta fayl uchun brauzer xotirasi yetarli emas. Kichikroq fayl tanlang yoki eski yozuvlarni o'chiring."
    },
    zh: {
      navBoard: "心情板",
      navDiary: "日记",
      themeLabel: "主题风格",
      langLabel: "网站语言",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 音乐",
      nightOff: "🌙 夜间草稿",
      nightOn: "🌙 夜间：开启",
      boardTitle: "心情板",
      boardSubtitle: "添加笔记、照片、视频和音轨，在画布上涂鸦，并将当下瞬间发送到日记。",
      notePlaceholder: "写下一句话、想法或灵感...",
      addNoteBtn: "✍️ + 笔记",
      addNoteShort: "+ 笔记",
      pickMedia: "选择照片或视频",
      addMediaBtn: "✨ 添加到画布",
      addShort: "✨ 添加",
      drawOff: "✏️ 画笔",
      drawOn: "✏️ 画笔：开启",
      eraserBtn: "🧼 橡皮擦",
      fillBtn: "🪣 填充",
      shapeSelectAria: "画图形状",
      shapeFree: "〰️ 画笔",
      shapeLine: "📏 直线",
      shapeRect: "⬜ 矩形",
      shapeCircle: "⭕ 圆形",
      shapeTriangle: "🔺 三角形",
      shapeStar: "⭐ 星形",
      shapeArrow: "➡️ 箭头",
      shapeHintOn: "💡 辅助线：开",
      shapeHintOff: "💡 辅助线：关",
      colorTitle: "画笔颜色",
      colorLabel: "颜色：",
      sizeTitle: "画笔和橡皮大小",
      sizeLabel: "粗细：",
      clearDrawingBtn: "🗑️ 清除涂鸦",
      sendToDiaryBtn: "🚀 发送到日记",
      calendarBtn: "📅 日历",
      clearBoardBtn: "清空画布",
      pinLoginTitle: "登录个人日记",
      pinLoginSubtitle: "输入 PIN 码以打开你的日记。",
      pinCreateTitle: "为你的日记创建 PIN 码",
      pinCreateSubtitle: "每次登录时都会保护你的内容。",
      pinPlaceholder: "输入 PIN 码（至少 4 位）",
      pinConfirmPlaceholder: "再次输入 PIN 码",
      pinOpenBtn: "打开日记",
      pinCreateBtn: "创建 PIN 并进入",
      pinShortErr: "PIN 码至少需要 4 个字符。",
      pinMismatchErr: "两次输入的 PIN 码不一致。",
      pinWrongErr: "PIN 码错误，请重试。",
      diaryTitle: "我的日记",
      diarySubtitle: "个人记录、心情板瞬间和你的目标。",
      plansBtn: "🎯 目标",
      changePinBtn: "🔑 修改 PIN",
      logoutBtn: "🔒 锁定",
      plansHeading: "我的目标与任务",
      planPlaceholder: "添加新目标或任务...",
      addPlanBtn: "+ 添加",
      noPlans: "还没有目标，在上方添加第一条吧。",
      calendarHeading: "便签与大事记日历",
      selectedDayLabel: "已选日期：",
      dayNotesHeading: "✍️ 当天便签",
      calendarNotePlaceholder: "添加这一天的便签...",
      addCalendarNoteBtn: "+ 便签",
      noCalendarNotes: "这一天还没有便签。",
      happenedHeading: "🔥 这一天发生了什么",
      happenedPlaceholder: "记录今天发生的事或难忘瞬间...",
      addHappenedBtn: "+ 事件",
      noHappened: "这一天还没有记录事件。",
      fromDiaryBadge: "日记",
      fromBoardBadge: "心情板",
      boardNoteEventPrefix: "心情板便签：",
      boardMediaEventPrefix: "已添加到心情板：",
      boardSketchEvent: "在画布上画了草图",
      weekdays: ["一", "二", "三", "四", "五", "六", "日"],
      changePinHeading: "修改 PIN 码",
      oldPinPlaceholder: "当前 PIN 码",
      newPinPlaceholder: "新 PIN 码（至少 4 位）",
      saveNewPinBtn: "保存新 PIN 码",
      oldPinWrong: "当前 PIN 码不正确。",
      newPinShort: "新 PIN 码至少需要 4 个字符。",
      pinUpdated: "PIN 码已更新！",
      newEntryHeading: "新日记",
      entryTitlePlaceholder: "日记标题...",
      entryBodyPlaceholder: "今天在想什么？...",
      saveEntryBtn: "保存日记",
      noEntries: "日记里还没有内容。写下第一篇日记，或从心情板发送一个瞬间。",
      openMomentBtn: "🖼️ 查看瞬间",
      deleteBtn: "删除",
      momentTitle: "心情板瞬间",
      lightboxTitle: "图片",
      editBtn: "✏️ 编辑",
      cancelBtn: "取消",
      momentDescPlaceholder: "瞬间描述...",
      saveChangesBtn: "💾 保存修改",
      permBadge: "📱 图库访问",
      permTitle: "允许访问照片和视频吗？",
      permDesc: "网站将打开设备图库或文件，方便你将照片或短视频添加到心情板。",
      permDeny: "不允许",
      permAllow: "允许",
      notesPrefix: "想法与摘录：",
      photosCount: "画布上的照片数量：",
      videosCount: "画布上的视频数量：",
      audioCount: "画布上的音频数量：",
      hasSketch: "包含画布涂鸦。",
      storageFullErr: "浏览器存储空间不足，无法保存这么大的文件。请换小一点的文件或删除旧记录。"
    },
    ko: {
      navBoard: "무드 보드",
      navDiary: "일기",
      themeLabel: "테마",
      langLabel: "사이트 언어",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 음악",
      nightOff: "🌙 야간 초안",
      nightOn: "🌙 야간: 켜짐",
      boardTitle: "무드 보드",
      boardSubtitle: "메모, 사진, 동영상, 트랙을 추가하고 캔버스에 그림을 그린 뒤 일기로 보내세요.",
      notePlaceholder: "생각이나 아이디어를 적어보세요...",
      addNoteBtn: "✍️ + 메모",
      addNoteShort: "+ 메모",
      pickMedia: "사진 또는 동영상 선택",
      addMediaBtn: "✨ 캔버스에 추가",
      addShort: "✨ 추가",
      drawOff: "✏️ 그리기",
      drawOn: "✏️ 그리기: 켜짐",
      eraserBtn: "🧼 지우개",
      fillBtn: "🪣 채우기",
      shapeSelectAria: "그림판 도형",
      shapeFree: "〰️ 브러시",
      shapeLine: "📏 직선",
      shapeRect: "⬜ 사각형",
      shapeCircle: "⭕ 원",
      shapeTriangle: "🔺 삼각형",
      shapeStar: "⭐ 별",
      shapeArrow: "➡️ 화살표",
      shapeHintOn: "💡 안내선: 켜짐",
      shapeHintOff: "💡 안내선: 꺼짐",
      colorTitle: "브러시 색상",
      colorLabel: "색상:",
      sizeTitle: "브러시 및 지우개 크기",
      sizeLabel: "크기:",
      clearDrawingBtn: "🗑️ 그림 지우기",
      sendToDiaryBtn: "🚀 일기로 보내기",
      calendarBtn: "📅 캘린더",
      clearBoardBtn: "캔버스 비우기",
      pinLoginTitle: "일기장 로그인",
      pinLoginSubtitle: "기록을 열려면 PIN 번호를 입력하세요.",
      pinCreateTitle: "일기장 PIN 번호 만들기",
      pinCreateSubtitle: "로그인할 때마다 기록을 안전하게 보호합니다.",
      pinPlaceholder: "PIN 입력 (4자 이상)",
      pinConfirmPlaceholder: "PIN 다시 입력",
      pinOpenBtn: "일기장 열기",
      pinCreateBtn: "PIN 만들고 들어가기",
      pinShortErr: "PIN은 4자 이상이어야 합니다.",
      pinMismatchErr: "PIN이 일치하지 않습니다.",
      pinWrongErr: "잘못된 PIN입니다. 다시 시도하세요.",
      diaryTitle: "내 일기",
      diarySubtitle: "개인 기록, 보드 순간, 그리고 오늘의 목표.",
      plansBtn: "🎯 목표",
      changePinBtn: "🔑 PIN 변경",
      logoutBtn: "🔒 잠금",
      plansHeading: "내 목표 및 할 일",
      planPlaceholder: "새 목표나 할 일 추가...",
      addPlanBtn: "+ 추가",
      noPlans: "아직 목표가 없습니다. 위에서 첫 목표를 추가하세요.",
      calendarHeading: "메모 및 하루 기록 캘린더",
      selectedDayLabel: "선택한 날짜:",
      dayNotesHeading: "✍️ 이 날의 메모",
      calendarNotePlaceholder: "이 날의 메모...",
      addCalendarNoteBtn: "+ 메모",
      noCalendarNotes: "이 날의 메모가 아직 없습니다.",
      happenedHeading: "🔥 이 날 있었던 일",
      happenedPlaceholder: "있었던 일이나 기억할 점...",
      addHappenedBtn: "+ 기록",
      noHappened: "이 날 기록된 일이 아직 없습니다.",
      fromDiaryBadge: "일기",
      fromBoardBadge: "보드",
      boardNoteEventPrefix: "보드 메모: ",
      boardMediaEventPrefix: "보드에 추가됨: ",
      boardSketchEvent: "캔버스에 그림을 그림",
      weekdays: ["월", "화", "수", "목", "금", "토", "일"],
      changePinHeading: "PIN 번호 변경",
      oldPinPlaceholder: "현재 PIN",
      newPinPlaceholder: "새 PIN (4자 이상)",
      saveNewPinBtn: "새 PIN 저장",
      oldPinWrong: "현재 PIN이 올바르지 않습니다.",
      newPinShort: "새 PIN은 4자 이상이어야 합니다.",
      pinUpdated: "PIN이 업데이트되었습니다!",
      newEntryHeading: "새 일기",
      entryTitlePlaceholder: "제목...",
      entryBodyPlaceholder: "오늘 어떤 생각이 드나요?...",
      saveEntryBtn: "일기 저장",
      noEntries: "일기가 비어 있습니다. 첫 일기를 쓰거나 보드에서 순간을 보내세요.",
      openMomentBtn: "🖼️ 순간 보기",
      deleteBtn: "삭제",
      momentTitle: "무드 보드 순간",
      lightboxTitle: "그림",
      editBtn: "✏️ 수정",
      cancelBtn: "취소",
      momentDescPlaceholder: "순간 설명...",
      saveChangesBtn: "💾 변경사항 저장",
      permBadge: "📱 갤러리 접근",
      permTitle: "사진 및 동영상 접근을 허용할까요?",
      permDesc: "무드 보드에 사진이나 짧은 동영상을 추가할 수 있도록 기기 갤러리 또는 파일을 엽니다.",
      permDeny: "허용 안 함",
      permAllow: "허용",
      notesPrefix: "생각과 문구: ",
      photosCount: "캔버스 사진 수: ",
      videosCount: "캔버스 동영상 수: ",
      audioCount: "캔버스 오디오 수: ",
      hasSketch: "캔버스 그림이 포함되어 있습니다.",
      storageFullErr: "파일이 너무 커서 브라우저 저장 공간이 부족합니다. 더 작은 파일을 선택하거나 오래된 기록을 삭제하세요."
    },
    de: {
      navBoard: "Moodboard",
      navDiary: "Tagebuch",
      themeLabel: "Design",
      langLabel: "Sprache",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musik",
      nightOff: "🌙 Nachtentwurf",
      nightOn: "🌙 Nacht: an",
      boardTitle: "Moodboard",
      boardSubtitle: "Füge Notizen, Fotos, Videos und Tracks hinzu, male auf der Leinwand und sende den Moment ins Tagebuch.",
      notePlaceholder: "Schreibe einen Gedanken, eine Idee oder ein Zitat...",
      addNoteBtn: "✍️ + Notiz",
      addNoteShort: "+ Notiz",
      pickMedia: "Foto oder Video wählen",
      addMediaBtn: "✨ Zur Leinwand hinzufügen",
      addShort: "✨ Hinzufügen",
      drawOff: "✏️ Zeichnen",
      drawOn: "✏️ Zeichnen: an",
      eraserBtn: "🧼 Radierer",
      fillBtn: "🪣 Füllen",
      shapeSelectAria: "Paint-Formen",
      shapeFree: "〰️ Pinsel",
      shapeLine: "📏 Linie",
      shapeRect: "⬜ Rechteck",
      shapeCircle: "⭕ Kreis",
      shapeTriangle: "🔺 Dreieck",
      shapeStar: "⭐ Stern",
      shapeArrow: "➡️ Pfeil",
      shapeHintOn: "💡 Hilfe: an",
      shapeHintOff: "💡 Hilfe: aus",
      colorTitle: "Pinselfarbe",
      colorLabel: "Farbe:",
      sizeTitle: "Pinsel- und Radiergröße",
      sizeLabel: "Größe:",
      clearDrawingBtn: "🗑️ Zeichnung löschen",
      sendToDiaryBtn: "🚀 Ans Tagebuch senden",
      calendarBtn: "📅 Kalender",
      clearBoardBtn: "Leinwand leeren",
      pinLoginTitle: "Tagebuch-Login",
      pinLoginSubtitle: "Gib deinen PIN ein, um deine Einträge zu öffnen.",
      pinCreateTitle: "PIN für dein Tagebuch erstellen",
      pinCreateSubtitle: "Schützt deine Einträge bei jedem Login.",
      pinPlaceholder: "PIN eingeben (mind. 4 Zeichen)",
      pinConfirmPlaceholder: "PIN wiederholen",
      pinOpenBtn: "Tagebuch öffnen",
      pinCreateBtn: "PIN erstellen & öffnen",
      pinShortErr: "Der PIN muss mindestens 4 Zeichen lang sein.",
      pinMismatchErr: "Die PINs stimmen nicht überein.",
      pinWrongErr: "Falscher PIN. Bitte versuche es erneut.",
      diaryTitle: "Mein Tagebuch",
      diarySubtitle: "Persönliche Einträge, Board-Momente und deine Ziele.",
      plansBtn: "🎯 Ziele",
      changePinBtn: "🔑 PIN ändern",
      logoutBtn: "🔒 Sperren",
      plansHeading: "Meine Ziele & Aufgaben",
      planPlaceholder: "Neues Ziel oder Aufgabe hinzufügen...",
      addPlanBtn: "+ Hinzufügen",
      noPlans: "Noch keine Ziele — füge oben das erste hinzu.",
      calendarHeading: "Notiz- & Ereigniskalender",
      selectedDayLabel: "Ausgewähltes Datum:",
      dayNotesHeading: "✍️ Notizen für diesen Tag",
      calendarNotePlaceholder: "Notiz für diesen Tag...",
      addCalendarNoteBtn: "+ Notiz",
      noCalendarNotes: "Noch keine Notizen für diesen Tag.",
      happenedHeading: "🔥 Was an diesem Tag geschah",
      happenedPlaceholder: "Was ist passiert oder geblieben...",
      addHappenedBtn: "+ Ereignis",
      noHappened: "Für diesen Tag ist noch nichts eingetragen.",
      fromDiaryBadge: "Tagebuch",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board-Notiz: ",
      boardMediaEventPrefix: "Zum Board hinzugefügt: ",
      boardSketchEvent: "Skizze auf Leinwand gezeichnet",
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      changePinHeading: "PIN ändern",
      oldPinPlaceholder: "Aktueller PIN",
      newPinPlaceholder: "Neuer PIN (mind. 4 Zeichen)",
      saveNewPinBtn: "Neuen PIN speichern",
      oldPinWrong: "Der aktuelle PIN ist falsch.",
      newPinShort: "Der neue PIN muss mindestens 4 Zeichen lang sein.",
      pinUpdated: "PIN erfolgreich aktualisiert!",
      newEntryHeading: "Neuer Eintrag",
      entryTitlePlaceholder: "Titel des Eintrags...",
      entryBodyPlaceholder: "Worüber denkst du heute nach?...",
      saveEntryBtn: "Eintrag speichern",
      noEntries: "Dein Tagebuch ist noch leer. Schreibe den ersten Eintrag oder sende einen Moment vom Board.",
      openMomentBtn: "🖼️ Moment öffnen",
      deleteBtn: "Löschen",
      momentTitle: "Moodboard-Moment",
      lightboxTitle: "Bild",
      editBtn: "✏️ Bearbeiten",
      cancelBtn: "Abbrechen",
      momentDescPlaceholder: "Beschreibung des Moments...",
      saveChangesBtn: "💾 Änderungen speichern",
      permBadge: "📱 Galeriezugriff",
      permTitle: "Zugriff auf Fotos und Videos erlauben?",
      permDesc: "Die Website öffnet Galerie oder Dateien deines Geräts, um Fotos oder kurze Videos hinzuzufügen.",
      permDeny: "Nicht erlauben",
      permAllow: "Erlauben",
      notesPrefix: "Gedanken & Zitate: ",
      photosCount: "Galeriefotos auf der Leinwand: ",
      videosCount: "Galerievideos auf der Leinwand: ",
      audioCount: "Audiodateien auf der Leinwand: ",
      hasSketch: "Enthält eine Leinwandzeichnung.",
      storageFullErr: "Der Browserspeicher reicht für eine so große Datei nicht aus. Wähle eine kleinere Datei oder lösche alte Einträge."
    },
    es: {
      navBoard: "Tablero de ánimo",
      navDiary: "Diario",
      themeLabel: "Tema",
      langLabel: "Idioma del sitio",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Música",
      nightOff: "🌙 Borrador nocturno",
      nightOn: "🌙 Noche: activada",
      boardTitle: "Tablero de ánimo",
      boardSubtitle: "Añade notas, fotos, videos y pistas, dibuja en el lienzo y envía el momento al diario.",
      notePlaceholder: "Escribe un pensamiento, idea o cita...",
      addNoteBtn: "✍️ + Nota",
      addNoteShort: "+ Nota",
      pickMedia: "Elegir foto o video",
      addMediaBtn: "✨ Añadir al lienzo",
      addShort: "✨ Añadir",
      drawOff: "✏️ Dibujar",
      drawOn: "✏️ Dibujando: activado",
      eraserBtn: "🧼 Borrador",
      fillBtn: "🪣 Rellenar",
      shapeSelectAria: "Formas de Paint",
      shapeFree: "〰️ Pincel",
      shapeLine: "📏 Línea",
      shapeRect: "⬜ Rectángulo",
      shapeCircle: "⭕ Círculo",
      shapeTriangle: "🔺 Triángulo",
      shapeStar: "⭐ Estrella",
      shapeArrow: "➡️ Flecha",
      shapeHintOn: "💡 Guía: on",
      shapeHintOff: "💡 Guía: off",
      colorTitle: "Color del pincel",
      colorLabel: "Color:",
      sizeTitle: "Tamaño de pincel y borrador",
      sizeLabel: "Tamaño:",
      clearDrawingBtn: "🗑️ Borrar dibujo",
      sendToDiaryBtn: "🚀 Enviar al diario",
      calendarBtn: "📅 Calendario",
      clearBoardBtn: "Limpiar lienzo",
      pinLoginTitle: "Acceso al diario",
      pinLoginSubtitle: "Introduce tu PIN para abrir tus entradas.",
      pinCreateTitle: "Crea un PIN para tu diario",
      pinCreateSubtitle: "Protegerá tus entradas cada vez que entres.",
      pinPlaceholder: "Introduce el PIN (mín. 4 caracteres)",
      pinConfirmPlaceholder: "Repite el PIN",
      pinOpenBtn: "Abrir diario",
      pinCreateBtn: "Crear PIN y entrar",
      pinShortErr: "El PIN debe tener al menos 4 caracteres.",
      pinMismatchErr: "Los PIN no coinciden.",
      pinWrongErr: "PIN incorrecto. Inténtalo de nuevo.",
      diaryTitle: "Mi diario",
      diarySubtitle: "Notas personales, momentos del tablero y tus metas.",
      plansBtn: "🎯 Metas",
      changePinBtn: "🔑 Cambiar PIN",
      logoutBtn: "🔒 Bloquear",
      plansHeading: "Mis metas y tareas",
      planPlaceholder: "Añadir una nueva meta o tarea...",
      addPlanBtn: "+ Añadir",
      noPlans: "Aún no hay metas — añade la primera arriba.",
      calendarHeading: "Calendario de notas y sucesos",
      selectedDayLabel: "Fecha seleccionada:",
      dayNotesHeading: "✍️ Notas de este día",
      calendarNotePlaceholder: "Nota para este día...",
      addCalendarNoteBtn: "+ Nota",
      noCalendarNotes: "Aún no hay notas para este día.",
      happenedHeading: "🔥 Qué pasó este día",
      happenedPlaceholder: "Qué ocurrió o se quedó en la memoria...",
      addHappenedBtn: "+ Suceso",
      noHappened: "Aún no hay nada anotado para este día.",
      fromDiaryBadge: "Diario",
      fromBoardBadge: "Tablero",
      boardNoteEventPrefix: "Nota en tablero: ",
      boardMediaEventPrefix: "Añadido al tablero: ",
      boardSketchEvent: "Boceto dibujado en el lienzo",
      weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      changePinHeading: "Cambiar PIN",
      oldPinPlaceholder: "PIN actual",
      newPinPlaceholder: "Nuevo PIN (mín. 4 caracteres)",
      saveNewPinBtn: "Guardar nuevo PIN",
      oldPinWrong: "El PIN actual es incorrecto.",
      newPinShort: "El nuevo PIN debe tener al menos 4 caracteres.",
      pinUpdated: "¡PIN actualizado correctamente!",
      newEntryHeading: "Nueva entrada",
      entryTitlePlaceholder: "Título de la entrada...",
      entryBodyPlaceholder: "¿En qué piensas hoy?...",
      saveEntryBtn: "Guardar entrada",
      noEntries: "Tu diario está vacío. Escribe tu primera entrada o envía un momento desde el tablero.",
      openMomentBtn: "🖼️ Abrir momento",
      deleteBtn: "Eliminar",
      momentTitle: "Momento del tablero",
      lightboxTitle: "Imagen",
      editBtn: "✏️ Editar",
      cancelBtn: "Cancelar",
      momentDescPlaceholder: "Descripción del momento...",
      saveChangesBtn: "💾 Guardar cambios",
      permBadge: "📱 Acceso a galería",
      permTitle: "¿Permitir acceso a fotos y videos?",
      permDesc: "El sitio abrirá la galería o archivos de tu dispositivo para añadir fotos o videos cortos.",
      permDeny: "No permitir",
      permAllow: "Permitir",
      notesPrefix: "Pensamientos y citas: ",
      photosCount: "Fotos de galería en el lienzo: ",
      videosCount: "Videos de galería en el lienzo: ",
      audioCount: "Archivos de audio en el lienzo: ",
      hasSketch: "Incluye un dibujo del lienzo.",
      storageFullErr: "No hay suficiente memoria en el navegador para un archivo tan grande. Prueba con uno más pequeño o borra entradas antiguas."
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.ru[key] || key;
  }

  function getLocale() {
    const localeMap = {
      ru: "ru-RU",
      en: "en-US",
      uz: "uz-UZ",
      zh: "zh-CN",
      ko: "ko-KR",
      de: "de-DE",
      es: "es-ES"
    };
    return localeMap[currentLang] || "ru-RU";
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (err) {
      alert(t("storageFullErr"));
      return false;
    }
  }

  function formatDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatFullDateLabel(dateKey) {
    const parts = (dateKey || "").split("-");
    if (parts.length !== 3) return dateKey || "";
    const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dObj.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function formatNowDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return dateStr + " · " + timeStr;
  }

  function parseEntryDateKey(createdAtStr) {
    if (!createdAtStr || typeof createdAtStr !== "string") return "";
    const isoMatch = createdAtStr.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (isoMatch) {
      return isoMatch[1] + "-" + isoMatch[2].padStart(2, "0") + "-" + isoMatch[3].padStart(2, "0");
    }
    const datePart = createdAtStr.trim().split(/\s+/)[0];
    const dotMatch = datePart.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (dotMatch) {
      return dotMatch[3] + "-" + dotMatch[2].padStart(2, "0") + "-" + dotMatch[1].padStart(2, "0");
    }
    const slashMatch = datePart.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (slashMatch) {
      return slashMatch[3] + "-" + slashMatch[1].padStart(2, "0") + "-" + slashMatch[2].padStart(2, "0");
    }
    return "";
  }

  const todayObj = new Date();
  let viewYear = todayObj.getFullYear();
  let viewMonth = todayObj.getMonth();
  let selectedDateKey = formatDateKey(todayObj);

  function syncSelectedDateToNow() {
    const now = new Date();
    selectedDateKey = formatDateKey(now);
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    updateAutoDateBadges();
  }

  function updateAutoDateBadges() {
    const nowText = "📅 " + formatNowDateTime();
    const selText = "📅 " + formatFullDateLabel(selectedDateKey);

    const boardBadge = document.getElementById("boardAutoDateBadge");
    if (boardBadge) boardBadge.textContent = nowText + " (" + selText.replace(/^📅\s*/, "") + ")";

    const diaryBadge = document.getElementById("diaryAutoDateBadge");
    if (diaryBadge) diaryBadge.textContent = nowText;

    const entryBadge = document.getElementById("newEntryAutoDate");
    if (entryBadge) entryBadge.textContent = nowText;
  }

  function loadCalendarNotes() {
    try {
      return JSON.parse(localStorage.getItem(CALENDAR_NOTES_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveCalendarNotes(map) {
    return safeSetStorage(CALENDAR_NOTES_KEY, JSON.stringify(map));
  }

  function loadHappenedMap() {
    try {
      return JSON.parse(localStorage.getItem(HAPPENED_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveHappenedMap(map) {
    return safeSetStorage(HAPPENED_KEY, JSON.stringify(map));
  }

  function recordHappenedEvent(dayKey, text, sourceTag) {
    if (!dayKey || !text) return;
    const map = loadHappenedMap();
    if (!Array.isArray(map[dayKey])) {
      map[dayKey] = [];
    }
    const entryObj = { text: text, source: sourceTag || "manual" };
    const exists = map[dayKey].some(function (item) {
      const existingText = typeof item === "string" ? item : (item && item.text) || "";
      return existingText === text;
    });
    if (!exists) {
      map[dayKey].unshift(entryObj);
      saveHappenedMap(map);
    }
  }

  function normalizeCalendarNote(item) {
    if (typeof item === "string") {
      return { text: item, done: false };
    }
    return {
      text: item && item.text ? item.text : "",
      done: Boolean(item && item.done)
    };
  }

  function renderHappenedList(listEl, dayKey) {
    if (!listEl) return;
    listEl.innerHTML = "";

    const happenedMap = loadHappenedMap();
    const rawList = Array.isArray(happenedMap[dayKey]) ? happenedMap[dayKey] : [];

    const allEntries = loadEntries();
    const autoEntries = allEntries.filter(function (entry) {
      const eKey = entry.date_key || parseEntryDateKey(entry.created_at);
      return eKey === dayKey;
    });

    if (!rawList.length && !autoEntries.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noHappened");
      listEl.appendChild(emptyLi);
      return;
    }

    autoEntries.forEach(function (entry) {
      const li = document.createElement("li");
      li.className = "plan-item happened-auto-item";

      const span = document.createElement("span");
      span.className = "plan-text";
      const summary = entry.title + (entry.content ? " — " + entry.content.split("\n")[0] : "");
      span.textContent = summary;

      const badge = document.createElement("span");
      badge.className = "happened-badge";
      badge.textContent = t("fromDiaryBadge");

      li.append(span, badge);
      listEl.appendChild(li);
    });

    rawList.forEach(function (itemObj, idx) {
      const isObj = typeof itemObj === "object" && itemObj !== null;
      const text = isObj ? itemObj.text || "" : String(itemObj || "");
      const source = isObj ? itemObj.source || "manual" : "manual";

      const li = document.createElement("li");
      li.className = "plan-item" + (source === "board" ? " happened-auto-item" : "");

      const span = document.createElement("span");
      span.className = "plan-text";
      span.textContent = text;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        const updated = loadHappenedMap();
        if (Array.isArray(updated[dayKey])) {
          updated[dayKey].splice(idx, 1);
          if (!updated[dayKey].length) {
            delete updated[dayKey];
          }
          saveHappenedMap(updated);
          renderAllCalendars();
        }
      });

      if (source === "board") {
        const badge = document.createElement("span");
        badge.className = "happened-badge";
        badge.textContent = t("fromBoardBadge");
        li.append(span, badge, delBtn);
      } else {
        li.append(span, delBtn);
      }

      listEl.appendChild(li);
    });
  }

  function renderCalendarInstance(ids) {
    const monthLabelEl = document.getElementById(ids.monthLabel);
    const weekdaysEl = document.getElementById(ids.weekdays);
    const gridEl = document.getElementById(ids.grid);
    const selectedDateEl = document.getElementById(ids.selectedDate);
    const notesListEl = document.getElementById(ids.notesList);
    const happenedListEl = document.getElementById(ids.happenedList);

    if (!monthLabelEl || !weekdaysEl || !gridEl || !selectedDateEl || !notesListEl) return;

    const locale = getLocale();
    const monthDate = new Date(viewYear, viewMonth, 1);
    const monthName = monthDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
    monthLabelEl.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    selectedDateEl.textContent = formatFullDateLabel(selectedDateKey);

    weekdaysEl.innerHTML = "";
    const daysShort = t("weekdays");
    daysShort.forEach(function (wd) {
      const el = document.createElement("div");
      el.className = "calendar-weekday";
      el.textContent = wd;
      weekdaysEl.appendChild(el);
    });

    const notesMap = loadCalendarNotes();
    const happenedMap = loadHappenedMap();
    const entryDateSet = new Set(
      loadEntries()
        .map(function (en) { return en.date_key || parseEntryDateKey(en.created_at); })
        .filter(Boolean)
    );
    const todayKey = formatDateKey(new Date());

    function hasActivityOnDay(key) {
      const hasNote = Array.isArray(notesMap[key]) && notesMap[key].length > 0;
      const hasManualHappened = Array.isArray(happenedMap[key]) && happenedMap[key].length > 0;
      return hasNote || hasManualHappened || entryDateSet.has(key);
    }

    gridEl.innerHTML = "";
    const firstDayIndex = (monthDate.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = prevMonthDays - i;
      const prevDate = new Date(viewYear, viewMonth - 1, dayNum);
      const key = formatDateKey(prevDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(dayNum);
      btn.addEventListener("click", function () {
        viewYear = prevDate.getFullYear();
        viewMonth = prevDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(viewYear, viewMonth, d);
      const key = formatDateKey(currentDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn";
      if (key === todayKey) btn.classList.add("today-day");
      if (key === selectedDateKey) btn.classList.add("selected-day");

      const numSpan = document.createElement("span");
      numSpan.textContent = String(d);
      btn.appendChild(numSpan);

      if (hasActivityOnDay(key)) {
        const dot = document.createElement("span");
        dot.className = "calendar-dot";
        btn.appendChild(dot);
      }

      btn.addEventListener("click", function () {
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    const totalCells = gridEl.children.length;
    const trailingCells = (7 - (totalCells % 7)) % 7;
    for (let n = 1; n <= trailingCells; n++) {
      const nextDate = new Date(viewYear, viewMonth + 1, n);
      const key = formatDateKey(nextDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(n);
      btn.addEventListener("click", function () {
        viewYear = nextDate.getFullYear();
        viewMonth = nextDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    notesListEl.innerHTML = "";
    const rawDayNotes = Array.isArray(notesMap[selectedDateKey]) ? notesMap[selectedDateKey] : [];
    if (!rawDayNotes.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noCalendarNotes");
      notesListEl.appendChild(emptyLi);
    } else {
      rawDayNotes.forEach(function (rawItem, idx) {
        const noteObj = normalizeCalendarNote(rawItem);
        const li = document.createElement("li");
        li.className = "plan-item";

        const span = document.createElement("span");
        span.className = "plan-text" + (noteObj.done ? " crossed" : "");
        span.textContent = noteObj.text;
        span.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey]) && updatedMap[selectedDateKey][idx] !== undefined) {
            const item = normalizeCalendarNote(updatedMap[selectedDateKey][idx]);
            item.done = !item.done;
            updatedMap[selectedDateKey][idx] = item;
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "secondary-btn tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey])) {
            updatedMap[selectedDateKey].splice(idx, 1);
            if (!updatedMap[selectedDateKey].length) {
              delete updatedMap[selectedDateKey];
            }
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        li.append(span, delBtn);
        notesListEl.appendChild(li);
      });
    }

    renderHappenedList(happenedListEl, selectedDateKey);
  }

  function renderAllCalendars() {
    updateAutoDateBadges();
    renderCalendarInstance({
      monthLabel: "boardCalendarMonthLabel",
      weekdays: "boardCalendarWeekdays",
      grid: "boardCalendarGrid",
      selectedDate: "boardSelectedDateLabel",
      notesList: "boardCalendarNotesList",
      happenedList: "boardHappenedList"
    });
    renderCalendarInstance({
      monthLabel: "calendarMonthLabel",
      weekdays: "calendarWeekdays",
      grid: "calendarGrid",
      selectedDate: "selectedDateLabel",
      notesList: "calendarNotesList",
      happenedList: "diaryHappenedList"
    });
  }

  function bindCalendarControls(prevId, nextId, noteFormId, noteInputId, happenedFormId, happenedInputId) {
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const noteFormEl = document.getElementById(noteFormId);
    const happenedFormEl = document.getElementById(happenedFormId);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderAllCalendars();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderAllCalendars();
      });
    }

    if (noteFormEl) {
      noteFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(noteInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadCalendarNotes();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, done: false });
        if (saveCalendarNotes(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }

    if (happenedFormEl) {
      happenedFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(happenedInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadHappenedMap();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, source: "manual" });
        if (saveHappenedMap(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }
  }

  bindCalendarControls(
    "boardPrevMonthBtn",
    "boardNextMonthBtn",
    "boardCalendarNoteForm",
    "boardCalendarNoteInput",
    "boardHappenedForm",
    "boardHappenedInput"
  );
  bindCalendarControls(
    "prevMonthBtn",
    "nextMonthBtn",
    "calendarNoteForm",
    "calendarNoteInput",
    "diaryHappenedForm",
    "diaryHappenedInput"
  );

  const toggleBoardCalendarBtn = document.getElementById("toggleBoardCalendarBtn");
  const boardCalendarBox = document.getElementById("boardCalendarBox");
  if (toggleBoardCalendarBtn && boardCalendarBox) {
    toggleBoardCalendarBtn.addEventListener("click", function () {
      const isHidden = boardCalendarBox.classList.contains("hidden");
      boardCalendarBox.classList.toggle("hidden", !isHidden);
      if (isHidden) renderAllCalendars();
    });
  }

  let diaryUnlocked = false;
  let pendingMediaInput = null;
  let drawingEnabled = false;
  let eraserEnabled = false;
  let shapeHintEnabled = true;

  const lightboxModal = document.getElementById("imageLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  function openImageLightbox(src) {
    if (!lightboxModal || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeImageLightbox() {
    if (!lightboxModal || !lightboxImg) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeImageLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) closeImageLightbox();
    });
  }

  const sharedAudio = new Audio();
  let activeAudioBtn = null;

  function stopSharedAudio() {
    sharedAudio.pause();
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  }

  function toggleCardAudio(src, btnEl) {
    if (!src) return;
    if (activeAudioBtn === btnEl && !sharedAudio.paused) {
      stopSharedAudio();
      return;
    }
    stopSharedAudio();
    sharedAudio.src = src;
    activeAudioBtn = btnEl;
    btnEl.textContent = "⏸️";
    sharedAudio.play().catch(function () {
      stopSharedAudio();
    });
  }

  sharedAudio.addEventListener("ended", stopSharedAudio);
  sharedAudio.addEventListener("pause", function () {
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  });

  const boardView = document.getElementById("boardView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");

  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const shapeSelect = document.getElementById("shapeSelect");
  const toggleShapeHintBtn = document.getElementById("toggleShapeHintBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const previewCanvas = document.getElementById("previewCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const nightBtn = document.getElementById("nightDraftBtn");
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  function getSelectedShape() {
    if (eraserEnabled) return "free";
    return (shapeSelect && shapeSelect.value) || "free";
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key));
    });

    if (nightBtn) {
      const isNight = document.body.classList.contains("night-mode");
      nightBtn.textContent = isNight ? t("nightOn") : t("nightOff");
    }

    if (toggleDrawBtn) {
      toggleDrawBtn.textContent = drawingEnabled && !eraserEnabled ? t("drawOn") : t("drawOff");
    }

    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }

    const boardFileInput = document.getElementById("mediaFileInput");
    const boardFileName = document.getElementById("mediaFileName");
    if (boardFileName && (!boardFileInput || !boardFileInput.files || !boardFileInput.files[0])) {
      boardFileName.textContent = t("pickMedia");
    }

    const modalFileInput = document.getElementById("modalMediaFileInput");
    const modalFileName = document.getElementById("modalMediaFileName");
    if (modalFileName && (!modalFileInput || !modalFileInput.files || !modalFileInput.files[0])) {
      modalFileName.textContent = t("pickMedia");
    }

    const savedPin = localStorage.getItem(PIN_KEY);
    if (pinGateTitle && pinGateSubtitle && pinSubmitBtn) {
      if (!savedPin) {
        pinGateTitle.textContent = t("pinCreateTitle");
        pinGateSubtitle.textContent = t("pinCreateSubtitle");
        pinSubmitBtn.textContent = t("pinCreateBtn");
      } else {
        pinGateTitle.textContent = t("pinLoginTitle");
        pinGateSubtitle.textContent = t("pinLoginSubtitle");
        pinSubmitBtn.textContent = t("pinOpenBtn");
      }
    }

    renderPlans();
    renderBoard();
    renderAllCalendars();
    renderEntries();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem(THEME_KEY) || "cyber";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", function (e) {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(THEME_KEY, e.target.value);
    });
  }

  function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    localStorage.setItem(NIGHT_KEY, enabled ? "1" : "0");
    if (nightBtn) {
      nightBtn.textContent = enabled ? t("nightOn") : t("nightOff");
    }
  }
  setNightMode(localStorage.getItem(NIGHT_KEY) === "1");
  if (nightBtn) {
    nightBtn.addEventListener("click", function () {
      setNightMode(!document.body.classList.contains("night-mode"));
    });
  }

  const permModal = document.getElementById("mediaPermissionModal");
  const allowPermBtn = document.getElementById("allowMediaPermissionBtn");
  const denyPermBtn = document.getElementById("denyMediaPermissionBtn");

  function openPermissionModal(fileInputEl) {
    pendingMediaInput = fileInputEl;
    permModal.classList.add("open");
    permModal.setAttribute("aria-hidden", "false");
  }

  function closePermissionModal() {
    permModal.classList.remove("open");
    permModal.setAttribute("aria-hidden", "true");
    pendingMediaInput = null;
  }

  allowPermBtn.addEventListener("click", function () {
    localStorage.setItem(MEDIA_PERM_KEY, "granted");
    const targetInput = pendingMediaInput;
    closePermissionModal();
    if (targetInput) targetInput.click();
  });

  denyPermBtn.addEventListener("click", closePermissionModal);
  permModal.addEventListener("click", function (e) {
    if (e.target === permModal) closePermissionModal();
  });

  const musicPickBtn = document.getElementById("musicPickBtn");
  const audioPickInput = document.getElementById("audioPickInput");
  if (musicPickBtn && audioPickInput) {
    musicPickBtn.addEventListener("click", function () {
      audioPickInput.click();
    });
    audioPickInput.addEventListener("change", function () {
      const file = audioPickInput.files && audioPickInput.files[0];
      if (!file) return;
      if (file.size > 3.5 * 1024 * 1024) {
        alert(t("storageFullErr"));
        audioPickInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const cleanName = file.name.replace(/\.[^/.]+$/, "");
        addItem("audio", {
          name: cleanName,
          src: ev.target.result
        });
        recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + cleanName, "board");
        renderAllCalendars();
      };
      reader.readAsDataURL(file);
      audioPickInput.value = "";
    });
  }

  function setupMediaPicker(fileInputEl, labelEl, textEl) {
    labelEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (localStorage.getItem(MEDIA_PERM_KEY) === "granted") {
        fileInputEl.click();
      } else {
        openPermissionModal(fileInputEl);
      }
    });

    fileInputEl.addEventListener("change", function () {
      const file = fileInputEl.files && fileInputEl.files[0];
      textEl.textContent = file ? file.name : t("pickMedia");
    });
  }

  function readGalleryMedia(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error(t("pickMedia")));
        return;
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          const img = new Image();
          img.onload = function () {
            const maxSide = 1200;
            let width = img.width;
            let height = img.height;
            if (width > maxSide || height > maxSide) {
              if (width > height) {
                height = Math.round((height * maxSide) / width);
                width = maxSide;
              } else {
                width = Math.round((width * maxSide) / height);
                height = maxSide;
              }
            }
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = width;
            tempCanvas.height = height;
            const tCtx = tempCanvas.getContext("2d");
            tCtx.drawImage(img, 0, 0, width, height);
            resolve({ type: "image", content: tempCanvas.toDataURL("image/jpeg", 0.88) });
          };
          img.onerror = function () {
            resolve({ type: "image", content: ev.target.result });
          };
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      if (file.type.startsWith("video/")) {
        if (file.size > 4 * 1024 * 1024) {
          reject(new Error("<= 4 MB"));
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          resolve({ type: "video", content: ev.target.result });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      reject(new Error(t("pickMedia")));
    });
  }

  function showBoardView() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    navBoardBtn.classList.add("active");
    navDiaryBtn.classList.remove("active");
    renderBoard();
    renderAllCalendars();
    syncDrawCanvasSize();
  }

  function showPinGate() {
    stopSharedAudio();
    boardView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");

    const savedPin = localStorage.getItem(PIN_KEY);
    pinInput.value = "";
    pinConfirmInput.value = "";
    pinErrorText.classList.add("hidden");

    if (!savedPin) {
      pinGateTitle.textContent = t("pinCreateTitle");
      pinGateSubtitle.textContent = t("pinCreateSubtitle");
      pinConfirmInput.classList.remove("hidden");
      pinConfirmInput.required = true;
      pinSubmitBtn.textContent = t("pinCreateBtn");
    } else {
      pinGateTitle.textContent = t("pinLoginTitle");
      pinGateSubtitle.textContent = t("pinLoginSubtitle");
      pinConfirmInput.classList.add("hidden");
      pinConfirmInput.required = false;
      pinSubmitBtn.textContent = t("pinOpenBtn");
    }
  }

  function openDiarySection() {
    if (!diaryUnlocked) {
      showPinGate();
      return;
    }
    boardView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");
    renderPlans();
    renderAllCalendars();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoardView);
  navDiaryBtn.addEventListener("click", function () {
    diaryUnlocked = false;
    showPinGate();
  });
  document.getElementById("lockDiaryBtn").addEventListener("click", showBoardView);

  document.getElementById("pinGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY);
    const entered = pinInput.value.trim();

    if (!savedPin) {
      const confirmVal = pinConfirmInput.value.trim();
      if (entered.length < 4) {
        pinErrorText.textContent = t("pinShortErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      if (entered !== confirmVal) {
        pinErrorText.textContent = t("pinMismatchErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PIN_KEY, entered);
      diaryUnlocked = true;
      openDiarySection();
      return;
    }

    if (entered !== savedPin) {
      pinErrorText.textContent = t("pinWrongErr");
      pinErrorText.classList.remove("hidden");
      return;
    }

    diaryUnlocked = true;
    openDiarySection();
  });

  const togglePlanBtn = document.getElementById("togglePlanBtn");
  const planBox = document.getElementById("planBox");
  togglePlanBtn.addEventListener("click", function () {
    planBox.classList.toggle("open");
  });

  const openChangePinBtn = document.getElementById("openChangePinBtn");
  const changePinBox = document.getElementById("changePinBox");
  openChangePinBtn.addEventListener("click", function () {
    changePinBox.classList.toggle("open");
  });

  document.getElementById("changePinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const oldVal = document.getElementById("oldPinInput").value.trim();
    const newVal = document.getElementById("newPinInput").value.trim();
    const msg = document.getElementById("changePinMsg");
    const currentPin = localStorage.getItem(PIN_KEY);

    if (oldVal !== currentPin) {
      msg.textContent = t("oldPinWrong");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    if (newVal.length < 4) {
      msg.textContent = t("newPinShort");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    localStorage.setItem(PIN_KEY, newVal);
    document.getElementById("oldPinInput").value = "";
    document.getElementById("newPinInput").value = "";
    msg.textContent = t("pinUpdated");
    msg.style.color = "#2e7d32";
    msg.classList.remove("hidden");
  });

  function loadPlans() {
    try {
      return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function savePlans(list) {
    safeSetStorage(PLANS_KEY, JSON.stringify(list));
  }

  function renderPlans() {
    const planList = document.getElementById("planList");
    if (!planList) return;
    const plans = loadPlans();
    planList.innerHTML = "";
    if (!plans.length) {
      const empty = document.createElement("li");
      empty.className = "subtitle";
      empty.textContent = t("noPlans");
      planList.appendChild(empty);
      return;
    }
    plans.forEach(function (plan, index) {
      const li = document.createElement("li");
      li.className = "plan-item";

      const span = document.createElement("span");
      span.className = "plan-text" + (plan.done ? " crossed" : "");
      span.textContent = plan.title;
      span.addEventListener("click", function () {
        plans[index].done = !plans[index].done;
        savePlans(plans);
        renderPlans();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        plans.splice(index, 1);
        savePlans(plans);
        renderPlans();
      });

      li.append(span, delBtn);
      planList.appendChild(li);
    });
  }

  document.getElementById("addPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("planInput");
    const title = input.value.trim();
    if (!title) return;
    const plans = loadPlans();
    plans.unshift({ id: Date.now(), title: title, done: false });
    savePlans(plans);
    input.value = "";
    renderPlans();
  });

  function renderItemsIntoCanvas(targetCanvas, itemList, options) {
    const isEditable = Boolean(options && options.editable);
    const onChange = options && options.onChange;
    targetCanvas.innerHTML = "";

    function applyTransform(el, item) {
      el.style.transform = "rotate(" + (item.rot || 0) + "deg) scale(" + (item.scale || 1) + ")";
    }

    itemList.forEach(function (item) {
      item.rot = item.rot || 0;
      item.scale = item.scale || 1;

      const el = document.createElement("div");
      el.className = "board-item";
      el.style.left = (item.x || 20) + "px";
      el.style.top = (item.y || 20) + "px";
      applyTransform(el, item);

      if (item.type === "image") {
        el.classList.add("has-image");
        const img = document.createElement("img");
        img.src = item.content;
        img.alt = "";
        if (!isEditable) {
          img.style.cursor = "zoom-in";
          img.addEventListener("click", function (e) {
            e.stopPropagation();
            openImageLightbox(item.content);
          });
        }
        el.appendChild(img);
      } else if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.content;
        vid.controls = true;
        vid.playsInline = true;
        el.appendChild(vid);
      } else if (item.type === "audio" && item.content && item.content.src) {
        const row = document.createElement("div");
        row.className = "audio-sticker-row";

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "audio-play-mini";
        playBtn.textContent = "▶️";
        playBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          toggleCardAudio(item.content.src, playBtn);
        });

        const label = document.createElement("span");
        label.className = "audio-sticker-name";
        label.textContent = "🎵 " + (item.content.name || "Audio");

        row.append(playBtn, label);
        el.appendChild(row);
      } else {
        const txt = document.createElement("div");
        txt.textContent = typeof item.content === "string" ? item.content : "";
        el.appendChild(txt);
      }

      if (item.date_key) {
        const dateTag = document.createElement("div");
        dateTag.className = "item-date-tag";
        dateTag.textContent = formatFullDateLabel(item.date_key);
        el.appendChild(dateTag);
      }

      if (isEditable) {
        const tools = document.createElement("div");
        tools.className = "item-tools";

        const rotBtn = document.createElement("button");
        rotBtn.type = "button";
        rotBtn.className = "tool-btn";
        rotBtn.textContent = "↻";
        rotBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.rot = ((item.rot || 0) + 12) % 360;
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "tool-btn";
        zoomBtn.textContent = "+";
        zoomBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.scale = (item.scale || 1) >= 1.5 ? 1 : Number(((item.scale || 1) + 0.25).toFixed(2));
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          const idx = itemList.indexOf(item);
          if (idx !== -1) {
            itemList.splice(idx, 1);
            if (onChange) onChange();
            renderItemsIntoCanvas(targetCanvas, itemList, options);
          }
        });

        tools.append(rotBtn, zoomBtn, delBtn);
        el.appendChild(tools);

        let offsetX = 0;
        let offsetY = 0;
        let startX = 0;
        let startY = 0;
        let movedDistance = 0;
        let dragging = false;

        function startDrag(cx, cy) {
          dragging = true;
          movedDistance = 0;
          startX = cx;
          startY = cy;
          const rect = el.getBoundingClientRect();
          offsetX = cx - rect.left;
          offsetY = cy - rect.top;
        }

        function moveDrag(cx, cy) {
          if (!dragging) return;
          movedDistance = Math.hypot(cx - startX, cy - startY);
          const cRect = targetCanvas.getBoundingClientRect();
          const x = Math.max(0, Math.min(cx - cRect.left - offsetX, targetCanvas.clientWidth - el.offsetWidth));
          const y = Math.max(0, Math.min(cy - cRect.top - offsetY, targetCanvas.clientHeight - el.offsetHeight));
          el.style.left = x + "px";
          el.style.top = y + "px";
          item.x = Math.round(x);
          item.y = Math.round(y);
        }

        function endDrag() {
          if (dragging) {
            const wasTap = movedDistance < 6;
            dragging = false;
            if (movedDistance >= 6 && onChange) {
              onChange();
            } else if (wasTap && item.type === "image") {
              openImageLightbox(item.content);
            }
          }
        }

        el.addEventListener("mousedown", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO") {
            startDrag(e.clientX, e.clientY);
          }
        });
        document.addEventListener("mousemove", function (e) {
          moveDrag(e.clientX, e.clientY);
        });
        document.addEventListener("mouseup", endDrag);

        el.addEventListener("touchstart", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO" && e.touches[0]) {
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchmove", function (e) {
          if (dragging && e.touches[0]) {
            moveDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchend", endDrag);
      }

      targetCanvas.appendChild(el);
    });
  }

  function updateBrushSizeLabel() {
    const size = Math.max(1, Math.min(48, Number(brushSizeInput && brushSizeInput.value) || 6));
    if (brushSizeValue) {
      brushSizeValue.textContent = size + "px";
    }
    if (brushSizePreview) {
      const visualDot = Math.max(4, Math.min(34, size));
      brushSizePreview.style.width = visualDot + "px";
      brushSizePreview.style.height = visualDot + "px";
      brushSizePreview.style.background = (brushColorInput && brushColorInput.value) || "#2563eb";
      brushSizePreview.classList.toggle("eraser-mode", eraserEnabled);
    }
  }

  if (brushSizeInput) {
    updateBrushSizeLabel();
    brushSizeInput.addEventListener("input", updateBrushSizeLabel);
  }
  if (brushColorInput) {
    brushColorInput.addEventListener("input", updateBrushSizeLabel);
  }

  const drawCtx = drawCanvas.getContext("2d");
  const previewCtx = previewCanvas.getContext("2d");
  let isStroking = false;
  let hasDrawnStroke = false;
  let canvasDpr = 1;
  let shapeStartPoint = null;
  let shapeCurrentPoint = null;

  function clearPreviewLayer() {
    if (!previewCtx) return;
    previewCtx.save();
    previewCtx.setTransform(1, 0, 0, 1, 0, 0);
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewCtx.restore();
  }

  function traceShapePath(ctx, shapeType, p1, p2) {
    const x1 = p1.x;
    const y1 = p1.y;
    const x2 = p2.x;
    const y2 = p2.y;
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);

    ctx.beginPath();

    if (shapeType === "line") {
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      return;
    }

    if (shapeType === "rect") {
      ctx.rect(minX, minY, w, h);
      return;
    }

    if (shapeType === "circle") {
      const rx = w / 2;
      const ry = h / 2;
      ctx.ellipse(minX + rx, minY + ry, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
      return;
    }

    if (shapeType === "triangle") {
      ctx.moveTo(minX + w / 2, minY);
      ctx.lineTo(minX + w, minY + h);
      ctx.lineTo(minX, minY + h);
      ctx.closePath();
      return;
    }

    if (shapeType === "arrow") {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = Math.min(28, Math.max(10, Math.hypot(x2 - x1, y2 - y1) * 0.32));
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      return;
    }

    if (shapeType === "star") {
      const cx = minX + w / 2;
      const cy = minY + h / 2;
      const outerRx = Math.max(4, w / 2);
      const outerRy = Math.max(4, h / 2);
      const innerRx = outerRx * 0.42;
      const innerRy = outerRy * 0.42;
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = (i * Math.PI) / spikes - Math.PI / 2;
        const isOuter = i % 2 === 0;
        const px = cx + Math.cos(rad) * (isOuter ? outerRx : innerRx);
        const py = cy + Math.sin(rad) * (isOuter ? outerRy : innerRy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
  }

  function renderShapeGuide(shapeType, p1, p2) {
    clearPreviewLayer();
    if (!previewCtx || !p1 || !p2) return;
    const strokeCol = (brushColorInput && brushColorInput.value) || "#2563eb";
    const lineW = Number(brushSizeInput && brushSizeInput.value) || 6;

    if (shapeHintEnabled) {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = Math.max(1.5, Math.min(lineW, 4));
      previewCtx.setLineDash([6, 5]);
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();

      const minX = Math.min(p1.x, p2.x);
      const minY = Math.min(p1.y, p2.y);
      const w = Math.round(Math.abs(p2.x - p1.x));
      const h = Math.round(Math.abs(p2.y - p1.y));
      const infoText = w + " × " + h + " px";

      previewCtx.setLineDash([]);
      previewCtx.font = "600 12px system-ui, -apple-system, sans-serif";
      const metrics = previewCtx.measureText(infoText);
      const boxW = metrics.width + 14;
      const boxH = 22;
      const boxX = Math.max(6, Math.min(minX, boardContainer.clientWidth - boxW - 6));
      const boxY = minY > 30 ? minY - 28 : Math.min(boardContainer.clientHeight - boxH - 6, Math.max(p1.y, p2.y) + 8);

      previewCtx.fillStyle = "rgba(22, 35, 59, 0.86)";
      previewCtx.fillRect(boxX, boxY, boxW, boxH);
      previewCtx.fillStyle = "#ffffff";
      previewCtx.fillText(infoText, boxX + 7, boxY + 15);
      previewCtx.restore();
    } else {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = lineW;
      previewCtx.lineCap = "round";
      previewCtx.lineJoin = "round";
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();
      previewCtx.restore();
    }
  }

  function commitShapeToMainCanvas(shapeType, p1, p2) {
    if (!p1 || !p2) return;
    drawCtx.save();
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.strokeStyle = (brushColorInput && brushColorInput.value) || "#2563eb";
    drawCtx.lineWidth = Number(brushSizeInput && brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    traceShapePath(drawCtx, shapeType, p1, p2);
    drawCtx.stroke();
    drawCtx.restore();
    hasDrawnStroke = true;
    saveDrawingData();
  }

  function saveDrawingData() {
    if (!hasDrawnStroke) {
      localStorage.removeItem(DRAWING_KEY);
      return;
    }
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  }

  function syncDrawCanvasSize() {
    const cssW = Math.max(1, boardContainer.clientWidth);
    const cssH = Math.max(1, boardContainer.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);

    if (drawCanvas.width === targetW && drawCanvas.height === targetH && canvasDpr === dpr) return;

    const prevDataUrl = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : localStorage.getItem(DRAWING_KEY);
    canvasDpr = dpr;
    drawCanvas.width = targetW;
    drawCanvas.height = targetH;
    previewCanvas.width = targetW;
    previewCanvas.height = targetH;
    drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    previewCtx.lineCap = "round";
    previewCtx.lineJoin = "round";

    if (prevDataUrl) {
      const img = new Image();
      img.onload = function () {
        drawCtx.save();
        drawCtx.setTransform(1, 0, 0, 1, 0, 0);
        drawCtx.drawImage(img, 0, 0, targetW, targetH);
        drawCtx.restore();
        hasDrawnStroke = true;
      };
      img.src = prevDataUrl;
    }
  }

  function syncToolButtons() {
    const activeCanvas = drawingEnabled || eraserEnabled;
    boardContainer.classList.toggle("drawing-active", activeCanvas);
    if (toggleDrawBtn) {
      const penActive = drawingEnabled && !eraserEnabled;
      toggleDrawBtn.classList.toggle("active-tool", penActive);
      toggleDrawBtn.textContent = penActive ? t("drawOn") : t("drawOff");
    }
    if (toggleEraserBtn) {
      toggleEraserBtn.classList.toggle("active-tool", eraserEnabled);
    }
    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.classList.toggle("active-tool", shapeHintEnabled);
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }
    updateBrushSizeLabel();
  }

  function setDrawingMode(enabled) {
    drawingEnabled = enabled;
    if (!enabled) eraserEnabled = false;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  function setEraserMode(enabled) {
    eraserEnabled = enabled;
    drawingEnabled = enabled;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  toggleDrawBtn.addEventListener("click", function () {
    if (drawingEnabled && !eraserEnabled) {
      setDrawingMode(false);
    } else {
      eraserEnabled = false;
      setDrawingMode(true);
    }
  });

  if (toggleEraserBtn) {
    toggleEraserBtn.addEventListener("click", function () {
      if (eraserEnabled) {
        setEraserMode(false);
      } else {
        setEraserMode(true);
      }
    });
  }

  if (shapeSelect) {
    shapeSelect.addEventListener("change", function () {
      if (shapeSelect.value !== "free") {
        eraserEnabled = false;
        setDrawingMode(true);
      }
    });
  }

  if (toggleShapeHintBtn) {
    toggleShapeHintBtn.addEventListener("click", function () {
      shapeHintEnabled = !shapeHintEnabled;
      syncToolButtons();
      if (isStroking && shapeStartPoint && shapeCurrentPoint && getSelectedShape() !== "free") {
        renderShapeGuide(getSelectedShape(), shapeStartPoint, shapeCurrentPoint);
      }
    });
  }

  if (fillCanvasBtn) {
    fillCanvasBtn.addEventListener("click", function () {
      syncDrawCanvasSize();
      syncSelectedDateToNow();
      const fillColor = (brushColorInput && brushColorInput.value) || "#2563eb";
      drawCtx.save();
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.fillStyle = fillColor;
      drawCtx.fillRect(0, 0, boardContainer.clientWidth, boardContainer.clientHeight);
      drawCtx.restore();
      hasDrawnStroke = true;
      saveDrawingData();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    });
  }

  clearDrawingBtn.addEventListener("click", function () {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
  });

  function getCanvasPoint(clientX, clientY) {
    const rect = previewCanvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startStroke(clientX, clientY) {
    if (!drawingEnabled && !eraserEnabled) return;
    isStroking = true;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeStartPoint = pt;
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    hasDrawnStroke = true;
    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.beginPath();
    drawCtx.moveTo(pt.x, pt.y);
    drawCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function moveStroke(clientX, clientY) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking) return;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function endStroke() {
    if (!isStroking) return;
    const activeShape = getSelectedShape();
    isStroking = false;

    if (activeShape !== "free") {
      clearPreviewLayer();
      if (shapeStartPoint && shapeCurrentPoint) {
        commitShapeToMainCanvas(activeShape, shapeStartPoint, shapeCurrentPoint);
        syncSelectedDateToNow();
        recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
        renderAllCalendars();
      }
      shapeStartPoint = null;
      shapeCurrentPoint = null;
      return;
    }

    drawCtx.closePath();
    saveDrawingData();
    if (!eraserEnabled) {
      syncSelectedDateToNow();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    }
  }

  previewCanvas.addEventListener("mousedown", function (e) {
    startStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mousemove", function (e) {
    moveStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", endStroke);

  previewCanvas.addEventListener("touchstart", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !e.touches[0]) return;
    e.preventDefault();
    startStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchmove", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking || !e.touches[0]) return;
    e.preventDefault();
    moveStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchend", endStroke);
  window.addEventListener("resize", syncDrawCanvasSize);

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function saveEntries(list) {
    return safeSetStorage(ENTRIES_KEY, JSON.stringify(list));
  }

  const momentModal = document.getElementById("momentModal");
  const modalWindow = momentModal.querySelector(".modal-window");
  const modalBoardCanvas = document.getElementById("modalBoardCanvas");
  let activeEntryId = null;
  let activeModalItems = [];
  let initialModalItems = [];
  let initialModalContent = "";
  let isModalEditing = false;

  function refreshModalCanvas() {
    renderItemsIntoCanvas(modalBoardCanvas, activeModalItems, { editable: isModalEditing });
  }

  function closeMomentModal() {
    stopSharedAudio();
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    momentModal.classList.remove("open");
    momentModal.setAttribute("aria-hidden", "true");
  }

  function openMomentModal(entry) {
    activeEntryId = entry.id;
    initialModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    activeModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    initialModalContent = entry.content || "";
    isModalEditing = false;
    modalWindow.classList.remove("editing");

    document.getElementById("modalMomentTitle").textContent = entry.title || t("momentTitle");
    document.getElementById("modalMomentMeta").textContent = entry.created_at;

    const textEl = document.getElementById("modalMomentText");
    textEl.innerHTML = "";
    const p = document.createElement("div");
    p.textContent = entry.content || "";
    textEl.appendChild(p);

    if (entry.drawing_data) {
      const sketchImg = document.createElement("img");
      sketchImg.src = entry.drawing_data;
      sketchImg.alt = "";
      sketchImg.className = "moment-sketch-preview";
      sketchImg.addEventListener("click", function () {
        openImageLightbox(entry.drawing_data);
      });
      textEl.appendChild(sketchImg);
    }

    document.getElementById("modalContentTextarea").value = entry.content || "";

    refreshModalCanvas();
    momentModal.classList.add("open");
    momentModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("modalEditBtn").addEventListener("click", function () {
    isModalEditing = true;
    modalWindow.classList.add("editing");
    refreshModalCanvas();
  });

  document.getElementById("modalCancelEditBtn").addEventListener("click", function () {
    activeModalItems = JSON.parse(JSON.stringify(initialModalItems));
    document.getElementById("modalContentTextarea").value = initialModalContent;
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    refreshModalCanvas();
  });

  function addItemToModal(type, content) {
    if (!isModalEditing) return;
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    activeModalItems.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: formatDateKey(new Date()),
      x: 24 + ((activeModalItems.length * 30) % 240),
      y: 24 + ((activeModalItems.length * 24) % 180),
      rot: 0,
      scale: 1
    });
    refreshModalCanvas();
  }

  document.getElementById("modalAddNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("modalNoteInput");
    addItemToModal("note", inp.value.trim());
    inp.value = "";
  });

  const modalFileInput = document.getElementById("modalMediaFileInput");
  const modalFileLabel = document.getElementById("modalMediaFileLabel");
  const modalFileName = document.getElementById("modalMediaFileName");
  setupMediaPicker(modalFileInput, modalFileLabel, modalFileName);

  document.getElementById("modalAddMediaBtn").addEventListener("click", async function () {
    const file = modalFileInput.files && modalFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItemToModal(media.type, media.content);
      modalFileInput.value = "";
      modalFileName.textContent = t("pickMedia");
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("modalSaveForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const entries = loadEntries();
    const idx = entries.findIndex(function (item) {
      return item.id === activeEntryId;
    });
    if (idx !== -1) {
      entries[idx].content = document.getElementById("modalContentTextarea").value.trim();
      entries[idx].board_items = activeModalItems;
      if (saveEntries(entries)) {
        renderEntries();
        renderAllCalendars();
        openMomentModal(entries[idx]);
      }
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeMomentModal);
  momentModal.addEventListener("click", function (e) {
    if (e.target === momentModal) closeMomentModal();
  });

  function renderEntries() {
    const container = document.getElementById("entriesList");
    if (!container) return;
    const entries = loadEntries();
    container.innerHTML = "";

    if (!entries.length) {
      const card = document.createElement("div");
      card.className = "card";
      const p = document.createElement("p");
      p.className = "subtitle";
      p.textContent = t("noEntries");
      card.appendChild(p);
      container.appendChild(card);
      return;
    }

    entries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "entry-card";

      const top = document.createElement("div");
      top.className = "entry-top";

      const info = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.textContent = entry.title;
      const metaEl = document.createElement("div");
      metaEl.className = "entry-meta";
      metaEl.textContent = entry.created_at;
      info.append(titleEl, metaEl);

      const actions = document.createElement("div");
      actions.className = "header-actions";

      const hasMomentVisuals = (Array.isArray(entry.board_items) && entry.board_items.length > 0) || Boolean(entry.drawing_data);
      if (hasMomentVisuals) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "secondary-btn";
        viewBtn.textContent = t("openMomentBtn");
        viewBtn.addEventListener("click", function () {
          openMomentModal(entry);
        });
        actions.appendChild(viewBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.textContent = t("deleteBtn");
      delBtn.addEventListener("click", function () {
        const updated = loadEntries().filter(function (it) {
          return it.id !== entry.id;
        });
        saveEntries(updated);
        renderEntries();
        renderAllCalendars();
      });
      actions.appendChild(delBtn);

      top.append(info, actions);
      card.appendChild(top);

      if (entry.content) {
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = entry.content;
        card.appendChild(body);
      }

      container.appendChild(card);
    });
  }

  document.getElementById("newEntryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInp = document.getElementById("entryTitleInput");
    const contentInp = document.getElementById("entryContentInput");

    syncSelectedDateToNow();
    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: titleInp.value.trim(),
      content: contentInp.value.trim(),
      board_items: [],
      drawing_data: null
    });
    if (saveEntries(entries)) {
      titleInp.value = "";
      contentInp.value = "";
      renderEntries();
      renderAllCalendars();
    }
  });

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    return safeSetStorage(BOARD_KEY, JSON.stringify(items));
  }

  function renderBoard() {
    renderItemsIntoCanvas(itemsLayer, items, { editable: true, onChange: saveItems });
  }

  function addItem(type, content) {
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    setDrawingMode(false);
    syncSelectedDateToNow();
    items.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: selectedDateKey,
      x: 28 + ((items.length * 32) % 260),
      y: 28 + ((items.length * 26) % 200),
      rot: 0,
      scale: 1
    });
    if (!saveItems()) {
      items.pop();
      return;
    }
    renderBoard();
    renderAllCalendars();
  }

  document.getElementById("addNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("noteInput");
    const noteText = inp.value.trim();
    if (!noteText) return;
    addItem("note", noteText);
    recordHappenedEvent(selectedDateKey, t("boardNoteEventPrefix") + "«" + noteText + "»", "board");
    inp.value = "";
    renderAllCalendars();
  });

  const boardFileInput = document.getElementById("mediaFileInput");
  const boardFileLabel = document.getElementById("mediaFileLabel");
  const boardFileName = document.getElementById("mediaFileName");
  setupMediaPicker(boardFileInput, boardFileLabel, boardFileName);

  document.getElementById("addMediaBtn").addEventListener("click", async function () {
    const file = boardFileInput.files && boardFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItem(media.type, media.content);
      recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + file.name, "board");
      boardFileInput.value = "";
      boardFileName.textContent = t("pickMedia");
      renderAllCalendars();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("clearBoardBtn").addEventListener("click", function () {
    stopSharedAudio();
    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
    stopSharedAudio();
    syncSelectedDateToNow();
    const notes = items.filter(function (it) {
      return it.type === "note";
    }).map(function (it) {
      return "«" + it.content + "»";
    });
    const imgs = items.filter(function (it) {
      return it.type === "image";
    }).length;
    const vids = items.filter(function (it) {
      return it.type === "video";
    }).length;
    const audios = items.filter(function (it) {
      return it.type === "audio";
    }).length;
    const drawingSnapshot = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;

    const parts = [];
    if (notes.length) parts.push(t("notesPrefix") + notes.join(", "));
    if (imgs > 0) parts.push(t("photosCount") + imgs);
    if (vids > 0) parts.push(t("videosCount") + vids);
    if (audios > 0) parts.push(t("audioCount") + audios);
    if (drawingSnapshot) parts.push(t("hasSketch"));
    if (!parts.length) parts.push(t("momentTitle"));

    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: t("momentTitle"),
      content: parts.join("\n"),
      board_items: JSON.parse(JSON.stringify(items)),
      drawing_data: drawingSnapshot
    });
    if (!saveEntries(entries)) return;

    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
    showPinGate();
  });

  applyLanguage(currentLang);
  syncDrawCanvasSize();
  renderBoard();
  renderAllCalendars();
})();
(function () {
  const THEME_KEY = "boy_mood_diary_theme";
  const NIGHT_KEY = "boy_mood_diary_night";
  const LANG_KEY = "boy_mood_diary_lang";
  const BOARD_KEY = "boy_mood_diary_board_items";
  const DRAWING_KEY = "boy_mood_diary_board_drawing";
  const PIN_KEY = "boy_mood_diary_pin_code";
  const ENTRIES_KEY = "boy_mood_diary_entries_v1";
  const PLANS_KEY = "boy_mood_diary_plans_v1";
  const CALENDAR_NOTES_KEY = "boy_mood_diary_calendar_notes_v1";
  const HAPPENED_KEY = "boy_mood_diary_happened_v1";
  const MEDIA_PERM_KEY = "boy_mood_diary_media_permission";

  const TRANSLATIONS = {
    ru: {
      navBoard: "Борд настроения",
      navDiary: "Дневник",
      themeLabel: "Тема оформления",
      langLabel: "Язык сайта",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Музыка",
      nightOff: "🌙 Ночной черновик",
      nightOn: "🌙 Ночь: вкл",
      boardTitle: "Борд настроения",
      boardSubtitle: "Добавляй заметки, фото, видео и треки, рисуй на холсте и отправляй момент в дневник.",
      notePlaceholder: "Запиши мысль, идею или цитату...",
      addNoteBtn: "✍️ + Заметка",
      addNoteShort: "+ Заметка",
      pickMedia: "Выбрать фото или видео",
      addMediaBtn: "✨ Добавить на холст",
      addShort: "✨ Добавить",
      drawOff: "✏️ Рисовать",
      drawOn: "✏️ Рисую: вкл",
      eraserBtn: "🧼 Ластик",
      fillBtn: "🪣 Заливка",
      shapeSelectAria: "Фигуры как в Paint",
      shapeFree: "〰️ Кисть",
      shapeLine: "📏 Линия",
      shapeRect: "⬜ Прямоугольник",
      shapeCircle: "⭕ Круг",
      shapeTriangle: "🔺 Треугольник",
      shapeStar: "⭐ Звезда",
      shapeArrow: "➡️ Стрелка",
      shapeHintOn: "💡 Подсказка: вкл",
      shapeHintOff: "💡 Подсказка: выкл",
      colorTitle: "Цвет кисти",
      colorLabel: "Цвет:",
      sizeTitle: "Толщина кисти и ластика",
      sizeLabel: "Толщина:",
      clearDrawingBtn: "🗑️ Стереть рисунок",
      sendToDiaryBtn: "🚀 Отправить в дневник",
      calendarBtn: "📅 Календарь",
      clearBoardBtn: "Очистить холст",
      pinLoginTitle: "Вход в личный дневник",
      pinLoginSubtitle: "Введи ПИН-код, чтобы открыть свои записи.",
      pinCreateTitle: "Придумай ПИН-код для дневника",
      pinCreateSubtitle: "Он будет защищать твои записи при каждом входе.",
      pinPlaceholder: "Введи ПИН-код (минимум 4 символа)",
      pinConfirmPlaceholder: "Повтори ПИН-код",
      pinOpenBtn: "Открыть дневник",
      pinCreateBtn: "Создать ПИН и войти",
      pinShortErr: "ПИН-код должен быть не короче 4 символов.",
      pinMismatchErr: "ПИН-коды не совпадают.",
      pinWrongErr: "Неверный ПИН-код. Попробуй ещё раз.",
      diaryTitle: "Мой дневник",
      diarySubtitle: "Личные записи, моменты с борда и твои цели на день.",
      plansBtn: "🎯 Задачи",
      changePinBtn: "🔑 Сменить ПИН",
      logoutBtn: "🔒 Выйти",
      plansHeading: "Мои задачи и цели",
      planPlaceholder: "Добавить новую задачу или цель...",
      addPlanBtn: "+ Добавить",
      noPlans: "Пока задач нет — добавь первую выше.",
      calendarHeading: "Календарь заметок и событий",
      selectedDayLabel: "Выбранная дата:",
      dayNotesHeading: "✍️ Заметки на этот день",
      calendarNotePlaceholder: "Заметка на этот день...",
      addCalendarNoteBtn: "+ Заметка",
      noCalendarNotes: "На этот день заметок пока нет.",
      happenedHeading: "🔥 Что произошло в этот день",
      happenedPlaceholder: "Что случилось или запомнилось...",
      addHappenedBtn: "+ Событие",
      noHappened: "Пока ничего не отмечено за этот день.",
      fromDiaryBadge: "Дневник",
      fromBoardBadge: "Борд",
      boardNoteEventPrefix: "Заметка на борде: ",
      boardMediaEventPrefix: "Добавлено на борд: ",
      boardSketchEvent: "Нарисован рисунок на холсте",
      weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      changePinHeading: "Смена ПИН-кода",
      oldPinPlaceholder: "Текущий ПИН-код",
      newPinPlaceholder: "Новый ПИН-код (минимум 4 символа)",
      saveNewPinBtn: "Сохранить новый ПИН",
      oldPinWrong: "Текущий ПИН-код введён неверно.",
      newPinShort: "Новый ПИН-код должен быть не короче 4 символов.",
      pinUpdated: "ПИН-код успешно обновлён!",
      newEntryHeading: "Новая запись",
      entryTitlePlaceholder: "Заголовок записи...",
      entryBodyPlaceholder: "О чём ты думаешь сегодня?...",
      saveEntryBtn: "Сохранить запись",
      noEntries: "В дневнике пока пусто. Напиши первую запись или отправь момент с борда.",
      openMomentBtn: "🖼️ Открыть момент",
      deleteBtn: "Удалить",
      momentTitle: "Момент с борда настроения",
      lightboxTitle: "Рисунок",
      editBtn: "✏️ Исправить",
      cancelBtn: "Отмена",
      momentDescPlaceholder: "Описание момента...",
      saveChangesBtn: "💾 Сохранить изменения",
      permBadge: "📱 Доступ к галерее",
      permTitle: "Разрешить доступ к фото и видео?",
      permDesc: "Сайт откроет галерею или файлы твоего устройства, чтобы ты мог добавить выбранное фото или короткое видео на борд настроения.",
      permDeny: "Не разрешать",
      permAllow: "Разрешить",
      notesPrefix: "Мысли и цитаты: ",
      photosCount: "Фото из галереи на холсте: ",
      videosCount: "Видео из галереи на холсте: ",
      audioCount: "Аудиофайлов на холсте: ",
      hasSketch: "Есть рисунок с холста.",
      storageFullErr: "Не хватает памяти браузера для такого большого файла. Попробуй файл поменьше или удали старые записи."
    },
    en: {
      navBoard: "Mood Board",
      navDiary: "Diary",
      themeLabel: "Theme",
      langLabel: "Site language",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Music",
      nightOff: "🌙 Night draft",
      nightOn: "🌙 Night: on",
      boardTitle: "Mood Board",
      boardSubtitle: "Add notes, photos, videos, and tracks, draw on the canvas, and send the moment to your diary.",
      notePlaceholder: "Write a thought, idea, or quote...",
      addNoteBtn: "✍️ + Note",
      addNoteShort: "+ Note",
      pickMedia: "Choose photo or video",
      addMediaBtn: "✨ Add to canvas",
      addShort: "✨ Add",
      drawOff: "✏️ Draw",
      drawOn: "✏️ Drawing: on",
      eraserBtn: "🧼 Eraser",
      fillBtn: "🪣 Fill",
      shapeSelectAria: "Paint shapes",
      shapeFree: "〰️ Brush",
      shapeLine: "📏 Line",
      shapeRect: "⬜ Rectangle",
      shapeCircle: "⭕ Circle",
      shapeTriangle: "🔺 Triangle",
      shapeStar: "⭐ Star",
      shapeArrow: "➡️ Arrow",
      shapeHintOn: "💡 Hint: on",
      shapeHintOff: "💡 Hint: off",
      colorTitle: "Brush color",
      colorLabel: "Color:",
      sizeTitle: "Brush & eraser size",
      sizeLabel: "Size:",
      clearDrawingBtn: "🗑️ Clear drawing",
      sendToDiaryBtn: "🚀 Send to diary",
      calendarBtn: "📅 Calendar",
      clearBoardBtn: "Clear canvas",
      pinLoginTitle: "Diary Login",
      pinLoginSubtitle: "Enter your PIN to open your entries.",
      pinCreateTitle: "Create a PIN for your diary",
      pinCreateSubtitle: "It will protect your entries every time you sign in.",
      pinPlaceholder: "Enter PIN (at least 4 characters)",
      pinConfirmPlaceholder: "Confirm PIN",
      pinOpenBtn: "Open diary",
      pinCreateBtn: "Create PIN & enter",
      pinShortErr: "PIN must be at least 4 characters long.",
      pinMismatchErr: "PINs do not match.",
      pinWrongErr: "Incorrect PIN. Try again.",
      diaryTitle: "My Diary",
      diarySubtitle: "Personal logs, board moments, and your daily targets.",
      plansBtn: "🎯 Goals",
      changePinBtn: "🔑 Change PIN",
      logoutBtn: "🔒 Lock",
      plansHeading: "My Goals & Tasks",
      planPlaceholder: "Add a new goal or task...",
      addPlanBtn: "+ Add",
      noPlans: "No goals yet — add your first one above.",
      calendarHeading: "Notes & Events Calendar",
      selectedDayLabel: "Selected date:",
      dayNotesHeading: "✍️ Notes for this day",
      calendarNotePlaceholder: "Note for this day...",
      addCalendarNoteBtn: "+ Note",
      noCalendarNotes: "No notes for this day yet.",
      happenedHeading: "🔥 What happened today",
      happenedPlaceholder: "What happened or stood out...",
      addHappenedBtn: "+ Event",
      noHappened: "Nothing logged for this day yet.",
      fromDiaryBadge: "Diary",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board note: ",
      boardMediaEventPrefix: "Added to board: ",
      boardSketchEvent: "Drew a sketch on canvas",
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      changePinHeading: "Change PIN",
      oldPinPlaceholder: "Current PIN",
      newPinPlaceholder: "New PIN (at least 4 characters)",
      saveNewPinBtn: "Save new PIN",
      oldPinWrong: "Current PIN is incorrect.",
      newPinShort: "New PIN must be at least 4 characters long.",
      pinUpdated: "PIN updated successfully!",
      newEntryHeading: "New Entry",
      entryTitlePlaceholder: "Entry title...",
      entryBodyPlaceholder: "What are you thinking about today?...",
      saveEntryBtn: "Save entry",
      noEntries: "Your diary is empty. Write your first entry or send a moment from the board.",
      openMomentBtn: "🖼️ Open moment",
      deleteBtn: "Delete",
      momentTitle: "Mood Board Moment",
      lightboxTitle: "Artwork",
      editBtn: "✏️ Edit",
      cancelBtn: "Cancel",
      momentDescPlaceholder: "Moment description...",
      saveChangesBtn: "💾 Save changes",
      permBadge: "📱 Gallery Access",
      permTitle: "Allow access to photos and videos?",
      permDesc: "The site will open your device gallery or files so you can add a selected photo or short video to the mood board.",
      permDeny: "Don't allow",
      permAllow: "Allow",
      notesPrefix: "Thoughts & quotes: ",
      photosCount: "Gallery photos on canvas: ",
      videosCount: "Gallery videos on canvas: ",
      audioCount: "Audio tracks on canvas: ",
      hasSketch: "Includes a canvas drawing.",
      storageFullErr: "Browser storage is full for a file this large. Try a smaller file or remove old entries."
    },
    uz: {
      navBoard: "Kayfiyat taxtasi",
      navDiary: "Kundalik",
      themeLabel: "Mavzu",
      langLabel: "Sayt tili",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musiqa",
      nightOff: "🌙 Tungi qoralama",
      nightOn: "🌙 Tun: yoqilgan",
      boardTitle: "Kayfiyat taxtasi",
      boardSubtitle: "Eslatma, rasm, video va trek qo'shing, xolstga chizing va lahzani kundalikka yuboring.",
      notePlaceholder: "Fikr, g'oya yoki iqtibos yozing...",
      addNoteBtn: "✍️ + Eslatma",
      addNoteShort: "+ Eslatma",
      pickMedia: "Rasm yoki video tanlash",
      addMediaBtn: "✨ Xolstga qo'shish",
      addShort: "✨ Qo'shish",
      drawOff: "✏️ Chizish",
      drawOn: "✏️ Chizish: yoqilgan",
      eraserBtn: "🧼 O'chirg'ich",
      fillBtn: "🪣 Bo'yash",
      shapeSelectAria: "Paint shakllari",
      shapeFree: "〰️ Mo'yqalam",
      shapeLine: "📏 Chiziq",
      shapeRect: "⬜ To'rtburchak",
      shapeCircle: "⭕ Doira",
      shapeTriangle: "🔺 Uchburchak",
      shapeStar: "⭐ Yulduz",
      shapeArrow: "➡️ Strelka",
      shapeHintOn: "💡 Ko'rsatma: yoq",
      shapeHintOff: "💡 Ko'rsatma: o'ch",
      colorTitle: "Mo'yqalam rangi",
      colorLabel: "Rang:",
      sizeTitle: "Mo'yqalam va o'chirg'ich qalinligi",
      sizeLabel: "Qalinlik:",
      clearDrawingBtn: "🗑️ Chizmani o'chirish",
      sendToDiaryBtn: "🚀 Kundalikka yuborish",
      calendarBtn: "📅 Taqvim",
      clearBoardBtn: "Xolstni tozalash",
      pinLoginTitle: "Kundalikka kirish",
      pinLoginSubtitle: "Yozuvlarni ochish uchun PIN-kodni kiriting.",
      pinCreateTitle: "Kundalik uchun PIN-kod yarating",
      pinCreateSubtitle: "U har safar kirishda yozuvlaringizni himoya qiladi.",
      pinPlaceholder: "PIN-kodni kiriting (kamida 4 belgi)",
      pinConfirmPlaceholder: "PIN-kodni takrorlang",
      pinOpenBtn: "Kundalikni ochish",
      pinCreateBtn: "PIN yaratish va kirish",
      pinShortErr: "PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinMismatchErr: "PIN-kodlar mos kelmadi.",
      pinWrongErr: "PIN-kod noto'g'ri. Qayta urinib ko'ring.",
      diaryTitle: "Mening kundaligim",
      diarySubtitle: "Shaxsiy yozuvlar, taxtadagi lahzalar va maqsadlaringiz.",
      plansBtn: "🎯 Maqsadlar",
      changePinBtn: "🔑 PIN-ni o'zgartirish",
      logoutBtn: "🔒 Chiqish",
      plansHeading: "Mening maqsadlarim",
      planPlaceholder: "Yangi vazifa yoki maqsad qo'shish...",
      addPlanBtn: "+ Qo'shish",
      noPlans: "Hali vazifalar yo'q — birinchisini yuqorida qo'shing.",
      calendarHeading: "Eslatmalar va voqealar taqvimi",
      selectedDayLabel: "Tanlangan sana:",
      dayNotesHeading: "✍️ Shu kun uchun eslatmalar",
      calendarNotePlaceholder: "Shu kun uchun eslatma...",
      addCalendarNoteBtn: "+ Eslatma",
      noCalendarNotes: "Bu kun uchun hali eslatmalar yo'q.",
      happenedHeading: "🔥 Bugun nima bo'ldi",
      happenedPlaceholder: "Nima sodir bo'ldi yoki esda qoldi...",
      addHappenedBtn: "+ Voqea",
      noHappened: "Bu kun uchun hali hech narsa belgilanmagan.",
      fromDiaryBadge: "Kundalik",
      fromBoardBadge: "Taxta",
      boardNoteEventPrefix: "Taxtadagi eslatma: ",
      boardMediaEventPrefix: "Taxtaga qo'shildi: ",
      boardSketchEvent: "Xolstga rasm chizildi",
      weekdays: ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"],
      changePinHeading: "PIN-kodni o'zgartirish",
      oldPinPlaceholder: "Joriy PIN-kod",
      newPinPlaceholder: "Yangi PIN-kod (kamida 4 belgi)",
      saveNewPinBtn: "Yangi PIN-ni saqlash",
      oldPinWrong: "Joriy PIN-kod noto'g'ri.",
      newPinShort: "Yangi PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinUpdated: "PIN-kod muvaffaqiyatli yangilandi!",
      newEntryHeading: "Yangi yozuv",
      entryTitlePlaceholder: "Yozuv sarlavhasi...",
      entryBodyPlaceholder: "Bugun nimalar haqida o'ylayapsiz?...",
      saveEntryBtn: "Yozuvni saqlash",
      noEntries: "Kundalik hozircha bo'sh. Birinchi yozuvni yozing yoki taxtadan lahza yuboring.",
      openMomentBtn: "🖼️ Lahzani ochish",
      deleteBtn: "O'chirish",
      momentTitle: "Kayfiyat taxtasidagi lahza",
      lightboxTitle: "Rasm",
      editBtn: "✏️ Tahrirlash",
      cancelBtn: "Bekor qilish",
      momentDescPlaceholder: "Lahza tavsifi...",
      saveChangesBtn: "💾 O'zgarishlarni saqlash",
      permBadge: "📱 Galereyaga ruxsat",
      permTitle: "Foto va videolarga ruxsat berasizmi?",
      permDesc: "Sayt qurilmadagi galereya yoki fayllarni ochib, tanlangan rasm yoki qisqa videoni taxtaga qo'shadi.",
      permDeny: "Ruxsat bermaslik",
      permAllow: "Ruxsat berish",
      notesPrefix: "Fikrlar va iqtiboslar: ",
      photosCount: "Xolstdagi galereya rasmlari: ",
      videosCount: "Xolstdagi galereya videolari: ",
      audioCount: "Xolstdagi audiofayllar: ",
      hasSketch: "Xolstdan chizma mavjud.",
      storageFullErr: "Bunday katta fayl uchun brauzer xotirasi yetarli emas. Kichikroq fayl tanlang yoki eski yozuvlarni o'chiring."
    },
    zh: {
      navBoard: "心情板",
      navDiary: "日记",
      themeLabel: "主题风格",
      langLabel: "网站语言",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 音乐",
      nightOff: "🌙 夜间草稿",
      nightOn: "🌙 夜间：开启",
      boardTitle: "心情板",
      boardSubtitle: "添加笔记、照片、视频和音轨，在画布上涂鸦，并将当下瞬间发送到日记。",
      notePlaceholder: "写下一句话、想法或灵感...",
      addNoteBtn: "✍️ + 笔记",
      addNoteShort: "+ 笔记",
      pickMedia: "选择照片或视频",
      addMediaBtn: "✨ 添加到画布",
      addShort: "✨ 添加",
      drawOff: "✏️ 画笔",
      drawOn: "✏️ 画笔：开启",
      eraserBtn: "🧼 橡皮擦",
      fillBtn: "🪣 填充",
      shapeSelectAria: "画图形状",
      shapeFree: "〰️ 画笔",
      shapeLine: "📏 直线",
      shapeRect: "⬜ 矩形",
      shapeCircle: "⭕ 圆形",
      shapeTriangle: "🔺 三角形",
      shapeStar: "⭐ 星形",
      shapeArrow: "➡️ 箭头",
      shapeHintOn: "💡 辅助线：开",
      shapeHintOff: "💡 辅助线：关",
      colorTitle: "画笔颜色",
      colorLabel: "颜色：",
      sizeTitle: "画笔和橡皮大小",
      sizeLabel: "粗细：",
      clearDrawingBtn: "🗑️ 清除涂鸦",
      sendToDiaryBtn: "🚀 发送到日记",
      calendarBtn: "📅 日历",
      clearBoardBtn: "清空画布",
      pinLoginTitle: "登录个人日记",
      pinLoginSubtitle: "输入 PIN 码以打开你的日记。",
      pinCreateTitle: "为你的日记创建 PIN 码",
      pinCreateSubtitle: "每次登录时都会保护你的内容。",
      pinPlaceholder: "输入 PIN 码（至少 4 位）",
      pinConfirmPlaceholder: "再次输入 PIN 码",
      pinOpenBtn: "打开日记",
      pinCreateBtn: "创建 PIN 并进入",
      pinShortErr: "PIN 码至少需要 4 个字符。",
      pinMismatchErr: "两次输入的 PIN 码不一致。",
      pinWrongErr: "PIN 码错误，请重试。",
      diaryTitle: "我的日记",
      diarySubtitle: "个人记录、心情板瞬间和你的目标。",
      plansBtn: "🎯 目标",
      changePinBtn: "🔑 修改 PIN",
      logoutBtn: "🔒 锁定",
      plansHeading: "我的目标与任务",
      planPlaceholder: "添加新目标或任务...",
      addPlanBtn: "+ 添加",
      noPlans: "还没有目标，在上方添加第一条吧。",
      calendarHeading: "便签与大事记日历",
      selectedDayLabel: "已选日期：",
      dayNotesHeading: "✍️ 当天便签",
      calendarNotePlaceholder: "添加这一天的便签...",
      addCalendarNoteBtn: "+ 便签",
      noCalendarNotes: "这一天还没有便签。",
      happenedHeading: "🔥 这一天发生了什么",
      happenedPlaceholder: "记录今天发生的事或难忘瞬间...",
      addHappenedBtn: "+ 事件",
      noHappened: "这一天还没有记录事件。",
      fromDiaryBadge: "日记",
      fromBoardBadge: "心情板",
      boardNoteEventPrefix: "心情板便签：",
      boardMediaEventPrefix: "已添加到心情板：",
      boardSketchEvent: "在画布上画了草图",
      weekdays: ["一", "二", "三", "四", "五", "六", "日"],
      changePinHeading: "修改 PIN 码",
      oldPinPlaceholder: "当前 PIN 码",
      newPinPlaceholder: "新 PIN 码（至少 4 位）",
      saveNewPinBtn: "保存新 PIN 码",
      oldPinWrong: "当前 PIN 码不正确。",
      newPinShort: "新 PIN 码至少需要 4 个字符。",
      pinUpdated: "PIN 码已更新！",
      newEntryHeading: "新日记",
      entryTitlePlaceholder: "日记标题...",
      entryBodyPlaceholder: "今天在想什么？...",
      saveEntryBtn: "保存日记",
      noEntries: "日记里还没有内容。写下第一篇日记，或从心情板发送一个瞬间。",
      openMomentBtn: "🖼️ 查看瞬间",
      deleteBtn: "删除",
      momentTitle: "心情板瞬间",
      lightboxTitle: "图片",
      editBtn: "✏️ 编辑",
      cancelBtn: "取消",
      momentDescPlaceholder: "瞬间描述...",
      saveChangesBtn: "💾 保存修改",
      permBadge: "📱 图库访问",
      permTitle: "允许访问照片和视频吗？",
      permDesc: "网站将打开设备图库或文件，方便你将照片或短视频添加到心情板。",
      permDeny: "不允许",
      permAllow: "允许",
      notesPrefix: "想法与摘录：",
      photosCount: "画布上的照片数量：",
      videosCount: "画布上的视频数量：",
      audioCount: "画布上的音频数量：",
      hasSketch: "包含画布涂鸦。",
      storageFullErr: "浏览器存储空间不足，无法保存这么大的文件。请换小一点的文件或删除旧记录。"
    },
    ko: {
      navBoard: "무드 보드",
      navDiary: "일기",
      themeLabel: "테마",
      langLabel: "사이트 언어",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 음악",
      nightOff: "🌙 야간 초안",
      nightOn: "🌙 야간: 켜짐",
      boardTitle: "무드 보드",
      boardSubtitle: "메모, 사진, 동영상, 트랙을 추가하고 캔버스에 그림을 그린 뒤 일기로 보내세요.",
      notePlaceholder: "생각이나 아이디어를 적어보세요...",
      addNoteBtn: "✍️ + 메모",
      addNoteShort: "+ 메모",
      pickMedia: "사진 또는 동영상 선택",
      addMediaBtn: "✨ 캔버스에 추가",
      addShort: "✨ 추가",
      drawOff: "✏️ 그리기",
      drawOn: "✏️ 그리기: 켜짐",
      eraserBtn: "🧼 지우개",
      fillBtn: "🪣 채우기",
      shapeSelectAria: "그림판 도형",
      shapeFree: "〰️ 브러시",
      shapeLine: "📏 직선",
      shapeRect: "⬜ 사각형",
      shapeCircle: "⭕ 원",
      shapeTriangle: "🔺 삼각형",
      shapeStar: "⭐ 별",
      shapeArrow: "➡️ 화살표",
      shapeHintOn: "💡 안내선: 켜짐",
      shapeHintOff: "💡 안내선: 꺼짐",
      colorTitle: "브러시 색상",
      colorLabel: "색상:",
      sizeTitle: "브러시 및 지우개 크기",
      sizeLabel: "크기:",
      clearDrawingBtn: "🗑️ 그림 지우기",
      sendToDiaryBtn: "🚀 일기로 보내기",
      calendarBtn: "📅 캘린더",
      clearBoardBtn: "캔버스 비우기",
      pinLoginTitle: "일기장 로그인",
      pinLoginSubtitle: "기록을 열려면 PIN 번호를 입력하세요.",
      pinCreateTitle: "일기장 PIN 번호 만들기",
      pinCreateSubtitle: "로그인할 때마다 기록을 안전하게 보호합니다.",
      pinPlaceholder: "PIN 입력 (4자 이상)",
      pinConfirmPlaceholder: "PIN 다시 입력",
      pinOpenBtn: "일기장 열기",
      pinCreateBtn: "PIN 만들고 들어가기",
      pinShortErr: "PIN은 4자 이상이어야 합니다.",
      pinMismatchErr: "PIN이 일치하지 않습니다.",
      pinWrongErr: "잘못된 PIN입니다. 다시 시도하세요.",
      diaryTitle: "내 일기",
      diarySubtitle: "개인 기록, 보드 순간, 그리고 오늘의 목표.",
      plansBtn: "🎯 목표",
      changePinBtn: "🔑 PIN 변경",
      logoutBtn: "🔒 잠금",
      plansHeading: "내 목표 및 할 일",
      planPlaceholder: "새 목표나 할 일 추가...",
      addPlanBtn: "+ 추가",
      noPlans: "아직 목표가 없습니다. 위에서 첫 목표를 추가하세요.",
      calendarHeading: "메모 및 하루 기록 캘린더",
      selectedDayLabel: "선택한 날짜:",
      dayNotesHeading: "✍️ 이 날의 메모",
      calendarNotePlaceholder: "이 날의 메모...",
      addCalendarNoteBtn: "+ 메모",
      noCalendarNotes: "이 날의 메모가 아직 없습니다.",
      happenedHeading: "🔥 이 날 있었던 일",
      happenedPlaceholder: "있었던 일이나 기억할 점...",
      addHappenedBtn: "+ 기록",
      noHappened: "이 날 기록된 일이 아직 없습니다.",
      fromDiaryBadge: "일기",
      fromBoardBadge: "보드",
      boardNoteEventPrefix: "보드 메모: ",
      boardMediaEventPrefix: "보드에 추가됨: ",
      boardSketchEvent: "캔버스에 그림을 그림",
      weekdays: ["월", "화", "수", "목", "금", "토", "일"],
      changePinHeading: "PIN 번호 변경",
      oldPinPlaceholder: "현재 PIN",
      newPinPlaceholder: "새 PIN (4자 이상)",
      saveNewPinBtn: "새 PIN 저장",
      oldPinWrong: "현재 PIN이 올바르지 않습니다.",
      newPinShort: "새 PIN은 4자 이상이어야 합니다.",
      pinUpdated: "PIN이 업데이트되었습니다!",
      newEntryHeading: "새 일기",
      entryTitlePlaceholder: "제목...",
      entryBodyPlaceholder: "오늘 어떤 생각이 드나요?...",
      saveEntryBtn: "일기 저장",
      noEntries: "일기가 비어 있습니다. 첫 일기를 쓰거나 보드에서 순간을 보내세요.",
      openMomentBtn: "🖼️ 순간 보기",
      deleteBtn: "삭제",
      momentTitle: "무드 보드 순간",
      lightboxTitle: "그림",
      editBtn: "✏️ 수정",
      cancelBtn: "취소",
      momentDescPlaceholder: "순간 설명...",
      saveChangesBtn: "💾 변경사항 저장",
      permBadge: "📱 갤러리 접근",
      permTitle: "사진 및 동영상 접근을 허용할까요?",
      permDesc: "무드 보드에 사진이나 짧은 동영상을 추가할 수 있도록 기기 갤러리 또는 파일을 엽니다.",
      permDeny: "허용 안 함",
      permAllow: "허용",
      notesPrefix: "생각과 문구: ",
      photosCount: "캔버스 사진 수: ",
      videosCount: "캔버스 동영상 수: ",
      audioCount: "캔버스 오디오 수: ",
      hasSketch: "캔버스 그림이 포함되어 있습니다.",
      storageFullErr: "파일이 너무 커서 브라우저 저장 공간이 부족합니다. 더 작은 파일을 선택하거나 오래된 기록을 삭제하세요."
    },
    de: {
      navBoard: "Moodboard",
      navDiary: "Tagebuch",
      themeLabel: "Design",
      langLabel: "Sprache",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musik",
      nightOff: "🌙 Nachtentwurf",
      nightOn: "🌙 Nacht: an",
      boardTitle: "Moodboard",
      boardSubtitle: "Füge Notizen, Fotos, Videos und Tracks hinzu, male auf der Leinwand und sende den Moment ins Tagebuch.",
      notePlaceholder: "Schreibe einen Gedanken, eine Idee oder ein Zitat...",
      addNoteBtn: "✍️ + Notiz",
      addNoteShort: "+ Notiz",
      pickMedia: "Foto oder Video wählen",
      addMediaBtn: "✨ Zur Leinwand hinzufügen",
      addShort: "✨ Hinzufügen",
      drawOff: "✏️ Zeichnen",
      drawOn: "✏️ Zeichnen: an",
      eraserBtn: "🧼 Radierer",
      fillBtn: "🪣 Füllen",
      shapeSelectAria: "Paint-Formen",
      shapeFree: "〰️ Pinsel",
      shapeLine: "📏 Linie",
      shapeRect: "⬜ Rechteck",
      shapeCircle: "⭕ Kreis",
      shapeTriangle: "🔺 Dreieck",
      shapeStar: "⭐ Stern",
      shapeArrow: "➡️ Pfeil",
      shapeHintOn: "💡 Hilfe: an",
      shapeHintOff: "💡 Hilfe: aus",
      colorTitle: "Pinselfarbe",
      colorLabel: "Farbe:",
      sizeTitle: "Pinsel- und Radiergröße",
      sizeLabel: "Größe:",
      clearDrawingBtn: "🗑️ Zeichnung löschen",
      sendToDiaryBtn: "🚀 Ans Tagebuch senden",
      calendarBtn: "📅 Kalender",
      clearBoardBtn: "Leinwand leeren",
      pinLoginTitle: "Tagebuch-Login",
      pinLoginSubtitle: "Gib deinen PIN ein, um deine Einträge zu öffnen.",
      pinCreateTitle: "PIN für dein Tagebuch erstellen",
      pinCreateSubtitle: "Schützt deine Einträge bei jedem Login.",
      pinPlaceholder: "PIN eingeben (mind. 4 Zeichen)",
      pinConfirmPlaceholder: "PIN wiederholen",
      pinOpenBtn: "Tagebuch öffnen",
      pinCreateBtn: "PIN erstellen & öffnen",
      pinShortErr: "Der PIN muss mindestens 4 Zeichen lang sein.",
      pinMismatchErr: "Die PINs stimmen nicht überein.",
      pinWrongErr: "Falscher PIN. Bitte versuche es erneut.",
      diaryTitle: "Mein Tagebuch",
      diarySubtitle: "Persönliche Einträge, Board-Momente und deine Ziele.",
      plansBtn: "🎯 Ziele",
      changePinBtn: "🔑 PIN ändern",
      logoutBtn: "🔒 Sperren",
      plansHeading: "Meine Ziele & Aufgaben",
      planPlaceholder: "Neues Ziel oder Aufgabe hinzufügen...",
      addPlanBtn: "+ Hinzufügen",
      noPlans: "Noch keine Ziele — füge oben das erste hinzu.",
      calendarHeading: "Notiz- & Ereigniskalender",
      selectedDayLabel: "Ausgewähltes Datum:",
      dayNotesHeading: "✍️ Notizen für diesen Tag",
      calendarNotePlaceholder: "Notiz für diesen Tag...",
      addCalendarNoteBtn: "+ Notiz",
      noCalendarNotes: "Noch keine Notizen für diesen Tag.",
      happenedHeading: "🔥 Was an diesem Tag geschah",
      happenedPlaceholder: "Was ist passiert oder geblieben...",
      addHappenedBtn: "+ Ereignis",
      noHappened: "Für diesen Tag ist noch nichts eingetragen.",
      fromDiaryBadge: "Tagebuch",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board-Notiz: ",
      boardMediaEventPrefix: "Zum Board hinzugefügt: ",
      boardSketchEvent: "Skizze auf Leinwand gezeichnet",
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      changePinHeading: "PIN ändern",
      oldPinPlaceholder: "Aktueller PIN",
      newPinPlaceholder: "Neuer PIN (mind. 4 Zeichen)",
      saveNewPinBtn: "Neuen PIN speichern",
      oldPinWrong: "Der aktuelle PIN ist falsch.",
      newPinShort: "Der neue PIN muss mindestens 4 Zeichen lang sein.",
      pinUpdated: "PIN erfolgreich aktualisiert!",
      newEntryHeading: "Neuer Eintrag",
      entryTitlePlaceholder: "Titel des Eintrags...",
      entryBodyPlaceholder: "Worüber denkst du heute nach?...",
      saveEntryBtn: "Eintrag speichern",
      noEntries: "Dein Tagebuch ist noch leer. Schreibe den ersten Eintrag oder sende einen Moment vom Board.",
      openMomentBtn: "🖼️ Moment öffnen",
      deleteBtn: "Löschen",
      momentTitle: "Moodboard-Moment",
      lightboxTitle: "Bild",
      editBtn: "✏️ Bearbeiten",
      cancelBtn: "Abbrechen",
      momentDescPlaceholder: "Beschreibung des Moments...",
      saveChangesBtn: "💾 Änderungen speichern",
      permBadge: "📱 Galeriezugriff",
      permTitle: "Zugriff auf Fotos und Videos erlauben?",
      permDesc: "Die Website öffnet Galerie oder Dateien deines Geräts, um Fotos oder kurze Videos hinzuzufügen.",
      permDeny: "Nicht erlauben",
      permAllow: "Erlauben",
      notesPrefix: "Gedanken & Zitate: ",
      photosCount: "Galeriefotos auf der Leinwand: ",
      videosCount: "Galerievideos auf der Leinwand: ",
      audioCount: "Audiodateien auf der Leinwand: ",
      hasSketch: "Enthält eine Leinwandzeichnung.",
      storageFullErr: "Der Browserspeicher reicht für eine so große Datei nicht aus. Wähle eine kleinere Datei oder lösche alte Einträge."
    },
    es: {
      navBoard: "Tablero de ánimo",
      navDiary: "Diario",
      themeLabel: "Tema",
      langLabel: "Idioma del sitio",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Música",
      nightOff: "🌙 Borrador nocturno",
      nightOn: "🌙 Noche: activada",
      boardTitle: "Tablero de ánimo",
      boardSubtitle: "Añade notas, fotos, videos y pistas, dibuja en el lienzo y envía el momento al diario.",
      notePlaceholder: "Escribe un pensamiento, idea o cita...",
      addNoteBtn: "✍️ + Nota",
      addNoteShort: "+ Nota",
      pickMedia: "Elegir foto o video",
      addMediaBtn: "✨ Añadir al lienzo",
      addShort: "✨ Añadir",
      drawOff: "✏️ Dibujar",
      drawOn: "✏️ Dibujando: activado",
      eraserBtn: "🧼 Borrador",
      fillBtn: "🪣 Rellenar",
      shapeSelectAria: "Formas de Paint",
      shapeFree: "〰️ Pincel",
      shapeLine: "📏 Línea",
      shapeRect: "⬜ Rectángulo",
      shapeCircle: "⭕ Círculo",
      shapeTriangle: "🔺 Triángulo",
      shapeStar: "⭐ Estrella",
      shapeArrow: "➡️ Flecha",
      shapeHintOn: "💡 Guía: on",
      shapeHintOff: "💡 Guía: off",
      colorTitle: "Color del pincel",
      colorLabel: "Color:",
      sizeTitle: "Tamaño de pincel y borrador",
      sizeLabel: "Tamaño:",
      clearDrawingBtn: "🗑️ Borrar dibujo",
      sendToDiaryBtn: "🚀 Enviar al diario",
      calendarBtn: "📅 Calendario",
      clearBoardBtn: "Limpiar lienzo",
      pinLoginTitle: "Acceso al diario",
      pinLoginSubtitle: "Introduce tu PIN para abrir tus entradas.",
      pinCreateTitle: "Crea un PIN para tu diario",
      pinCreateSubtitle: "Protegerá tus entradas cada vez que entres.",
      pinPlaceholder: "Introduce el PIN (mín. 4 caracteres)",
      pinConfirmPlaceholder: "Repite el PIN",
      pinOpenBtn: "Abrir diario",
      pinCreateBtn: "Crear PIN y entrar",
      pinShortErr: "El PIN debe tener al menos 4 caracteres.",
      pinMismatchErr: "Los PIN no coinciden.",
      pinWrongErr: "PIN incorrecto. Inténtalo de nuevo.",
      diaryTitle: "Mi diario",
      diarySubtitle: "Notas personales, momentos del tablero y tus metas.",
      plansBtn: "🎯 Metas",
      changePinBtn: "🔑 Cambiar PIN",
      logoutBtn: "🔒 Bloquear",
      plansHeading: "Mis metas y tareas",
      planPlaceholder: "Añadir una nueva meta o tarea...",
      addPlanBtn: "+ Añadir",
      noPlans: "Aún no hay metas — añade la primera arriba.",
      calendarHeading: "Calendario de notas y sucesos",
      selectedDayLabel: "Fecha seleccionada:",
      dayNotesHeading: "✍️ Notas de este día",
      calendarNotePlaceholder: "Nota para este día...",
      addCalendarNoteBtn: "+ Nota",
      noCalendarNotes: "Aún no hay notas para este día.",
      happenedHeading: "🔥 Qué pasó este día",
      happenedPlaceholder: "Qué ocurrió o se quedó en la memoria...",
      addHappenedBtn: "+ Suceso",
      noHappened: "Aún no hay nada anotado para este día.",
      fromDiaryBadge: "Diario",
      fromBoardBadge: "Tablero",
      boardNoteEventPrefix: "Nota en tablero: ",
      boardMediaEventPrefix: "Añadido al tablero: ",
      boardSketchEvent: "Boceto dibujado en el lienzo",
      weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      changePinHeading: "Cambiar PIN",
      oldPinPlaceholder: "PIN actual",
      newPinPlaceholder: "Nuevo PIN (mín. 4 caracteres)",
      saveNewPinBtn: "Guardar nuevo PIN",
      oldPinWrong: "El PIN actual es incorrecto.",
      newPinShort: "El nuevo PIN debe tener al menos 4 caracteres.",
      pinUpdated: "¡PIN actualizado correctamente!",
      newEntryHeading: "Nueva entrada",
      entryTitlePlaceholder: "Título de la entrada...",
      entryBodyPlaceholder: "¿En qué piensas hoy?...",
      saveEntryBtn: "Guardar entrada",
      noEntries: "Tu diario está vacío. Escribe tu primera entrada o envía un momento desde el tablero.",
      openMomentBtn: "🖼️ Abrir momento",
      deleteBtn: "Eliminar",
      momentTitle: "Momento del tablero",
      lightboxTitle: "Imagen",
      editBtn: "✏️ Editar",
      cancelBtn: "Cancelar",
      momentDescPlaceholder: "Descripción del momento...",
      saveChangesBtn: "💾 Guardar cambios",
      permBadge: "📱 Acceso a galería",
      permTitle: "¿Permitir acceso a fotos y videos?",
      permDesc: "El sitio abrirá la galería o archivos de tu dispositivo para añadir fotos o videos cortos.",
      permDeny: "No permitir",
      permAllow: "Permitir",
      notesPrefix: "Pensamientos y citas: ",
      photosCount: "Fotos de galería en el lienzo: ",
      videosCount: "Videos de galería en el lienzo: ",
      audioCount: "Archivos de audio en el lienzo: ",
      hasSketch: "Incluye un dibujo del lienzo.",
      storageFullErr: "No hay suficiente memoria en el navegador para un archivo tan grande. Prueba con uno más pequeño o borra entradas antiguas."
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.ru[key] || key;
  }

  function getLocale() {
    const localeMap = {
      ru: "ru-RU",
      en: "en-US",
      uz: "uz-UZ",
      zh: "zh-CN",
      ko: "ko-KR",
      de: "de-DE",
      es: "es-ES"
    };
    return localeMap[currentLang] || "ru-RU";
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (err) {
      alert(t("storageFullErr"));
      return false;
    }
  }

  function formatDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatFullDateLabel(dateKey) {
    const parts = (dateKey || "").split("-");
    if (parts.length !== 3) return dateKey || "";
    const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dObj.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function formatNowDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return dateStr + " · " + timeStr;
  }

  function parseEntryDateKey(createdAtStr) {
    if (!createdAtStr || typeof createdAtStr !== "string") return "";
    const isoMatch = createdAtStr.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (isoMatch) {
      return isoMatch[1] + "-" + isoMatch[2].padStart(2, "0") + "-" + isoMatch[3].padStart(2, "0");
    }
    const datePart = createdAtStr.trim().split(/\s+/)[0];
    const dotMatch = datePart.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (dotMatch) {
      return dotMatch[3] + "-" + dotMatch[2].padStart(2, "0") + "-" + dotMatch[1].padStart(2, "0");
    }
    const slashMatch = datePart.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (slashMatch) {
      return slashMatch[3] + "-" + slashMatch[1].padStart(2, "0") + "-" + slashMatch[2].padStart(2, "0");
    }
    return "";
  }

  const todayObj = new Date();
  let viewYear = todayObj.getFullYear();
  let viewMonth = todayObj.getMonth();
  let selectedDateKey = formatDateKey(todayObj);

  function syncSelectedDateToNow() {
    const now = new Date();
    selectedDateKey = formatDateKey(now);
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    updateAutoDateBadges();
  }

  function updateAutoDateBadges() {
    const nowText = "📅 " + formatNowDateTime();
    const selText = "📅 " + formatFullDateLabel(selectedDateKey);

    const boardBadge = document.getElementById("boardAutoDateBadge");
    if (boardBadge) boardBadge.textContent = nowText + " (" + selText.replace(/^📅\s*/, "") + ")";

    const diaryBadge = document.getElementById("diaryAutoDateBadge");
    if (diaryBadge) diaryBadge.textContent = nowText;

    const entryBadge = document.getElementById("newEntryAutoDate");
    if (entryBadge) entryBadge.textContent = nowText;
  }

  function loadCalendarNotes() {
    try {
      return JSON.parse(localStorage.getItem(CALENDAR_NOTES_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveCalendarNotes(map) {
    return safeSetStorage(CALENDAR_NOTES_KEY, JSON.stringify(map));
  }

  function loadHappenedMap() {
    try {
      return JSON.parse(localStorage.getItem(HAPPENED_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveHappenedMap(map) {
    return safeSetStorage(HAPPENED_KEY, JSON.stringify(map));
  }

  function recordHappenedEvent(dayKey, text, sourceTag) {
    if (!dayKey || !text) return;
    const map = loadHappenedMap();
    if (!Array.isArray(map[dayKey])) {
      map[dayKey] = [];
    }
    const entryObj = { text: text, source: sourceTag || "manual" };
    const exists = map[dayKey].some(function (item) {
      const existingText = typeof item === "string" ? item : (item && item.text) || "";
      return existingText === text;
    });
    if (!exists) {
      map[dayKey].unshift(entryObj);
      saveHappenedMap(map);
    }
  }

  function normalizeCalendarNote(item) {
    if (typeof item === "string") {
      return { text: item, done: false };
    }
    return {
      text: item && item.text ? item.text : "",
      done: Boolean(item && item.done)
    };
  }

  function renderHappenedList(listEl, dayKey) {
    if (!listEl) return;
    listEl.innerHTML = "";

    const happenedMap = loadHappenedMap();
    const rawList = Array.isArray(happenedMap[dayKey]) ? happenedMap[dayKey] : [];

    const allEntries = loadEntries();
    const autoEntries = allEntries.filter(function (entry) {
      const eKey = entry.date_key || parseEntryDateKey(entry.created_at);
      return eKey === dayKey;
    });

    if (!rawList.length && !autoEntries.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noHappened");
      listEl.appendChild(emptyLi);
      return;
    }

    autoEntries.forEach(function (entry) {
      const li = document.createElement("li");
      li.className = "plan-item happened-auto-item";

      const span = document.createElement("span");
      span.className = "plan-text";
      const summary = entry.title + (entry.content ? " — " + entry.content.split("\n")[0] : "");
      span.textContent = summary;

      const badge = document.createElement("span");
      badge.className = "happened-badge";
      badge.textContent = t("fromDiaryBadge");

      li.append(span, badge);
      listEl.appendChild(li);
    });

    rawList.forEach(function (itemObj, idx) {
      const isObj = typeof itemObj === "object" && itemObj !== null;
      const text = isObj ? itemObj.text || "" : String(itemObj || "");
      const source = isObj ? itemObj.source || "manual" : "manual";

      const li = document.createElement("li");
      li.className = "plan-item" + (source === "board" ? " happened-auto-item" : "");

      const span = document.createElement("span");
      span.className = "plan-text";
      span.textContent = text;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        const updated = loadHappenedMap();
        if (Array.isArray(updated[dayKey])) {
          updated[dayKey].splice(idx, 1);
          if (!updated[dayKey].length) {
            delete updated[dayKey];
          }
          saveHappenedMap(updated);
          renderAllCalendars();
        }
      });

      if (source === "board") {
        const badge = document.createElement("span");
        badge.className = "happened-badge";
        badge.textContent = t("fromBoardBadge");
        li.append(span, badge, delBtn);
      } else {
        li.append(span, delBtn);
      }

      listEl.appendChild(li);
    });
  }

  function renderCalendarInstance(ids) {
    const monthLabelEl = document.getElementById(ids.monthLabel);
    const weekdaysEl = document.getElementById(ids.weekdays);
    const gridEl = document.getElementById(ids.grid);
    const selectedDateEl = document.getElementById(ids.selectedDate);
    const notesListEl = document.getElementById(ids.notesList);
    const happenedListEl = document.getElementById(ids.happenedList);

    if (!monthLabelEl || !weekdaysEl || !gridEl || !selectedDateEl || !notesListEl) return;

    const locale = getLocale();
    const monthDate = new Date(viewYear, viewMonth, 1);
    const monthName = monthDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
    monthLabelEl.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    selectedDateEl.textContent = formatFullDateLabel(selectedDateKey);

    weekdaysEl.innerHTML = "";
    const daysShort = t("weekdays");
    daysShort.forEach(function (wd) {
      const el = document.createElement("div");
      el.className = "calendar-weekday";
      el.textContent = wd;
      weekdaysEl.appendChild(el);
    });

    const notesMap = loadCalendarNotes();
    const happenedMap = loadHappenedMap();
    const entryDateSet = new Set(
      loadEntries()
        .map(function (en) { return en.date_key || parseEntryDateKey(en.created_at); })
        .filter(Boolean)
    );
    const todayKey = formatDateKey(new Date());

    function hasActivityOnDay(key) {
      const hasNote = Array.isArray(notesMap[key]) && notesMap[key].length > 0;
      const hasManualHappened = Array.isArray(happenedMap[key]) && happenedMap[key].length > 0;
      return hasNote || hasManualHappened || entryDateSet.has(key);
    }

    gridEl.innerHTML = "";
    const firstDayIndex = (monthDate.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = prevMonthDays - i;
      const prevDate = new Date(viewYear, viewMonth - 1, dayNum);
      const key = formatDateKey(prevDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(dayNum);
      btn.addEventListener("click", function () {
        viewYear = prevDate.getFullYear();
        viewMonth = prevDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(viewYear, viewMonth, d);
      const key = formatDateKey(currentDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn";
      if (key === todayKey) btn.classList.add("today-day");
      if (key === selectedDateKey) btn.classList.add("selected-day");

      const numSpan = document.createElement("span");
      numSpan.textContent = String(d);
      btn.appendChild(numSpan);

      if (hasActivityOnDay(key)) {
        const dot = document.createElement("span");
        dot.className = "calendar-dot";
        btn.appendChild(dot);
      }

      btn.addEventListener("click", function () {
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    const totalCells = gridEl.children.length;
    const trailingCells = (7 - (totalCells % 7)) % 7;
    for (let n = 1; n <= trailingCells; n++) {
      const nextDate = new Date(viewYear, viewMonth + 1, n);
      const key = formatDateKey(nextDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(n);
      btn.addEventListener("click", function () {
        viewYear = nextDate.getFullYear();
        viewMonth = nextDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    notesListEl.innerHTML = "";
    const rawDayNotes = Array.isArray(notesMap[selectedDateKey]) ? notesMap[selectedDateKey] : [];
    if (!rawDayNotes.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noCalendarNotes");
      notesListEl.appendChild(emptyLi);
    } else {
      rawDayNotes.forEach(function (rawItem, idx) {
        const noteObj = normalizeCalendarNote(rawItem);
        const li = document.createElement("li");
        li.className = "plan-item";

        const span = document.createElement("span");
        span.className = "plan-text" + (noteObj.done ? " crossed" : "");
        span.textContent = noteObj.text;
        span.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey]) && updatedMap[selectedDateKey][idx] !== undefined) {
            const item = normalizeCalendarNote(updatedMap[selectedDateKey][idx]);
            item.done = !item.done;
            updatedMap[selectedDateKey][idx] = item;
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "secondary-btn tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey])) {
            updatedMap[selectedDateKey].splice(idx, 1);
            if (!updatedMap[selectedDateKey].length) {
              delete updatedMap[selectedDateKey];
            }
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        li.append(span, delBtn);
        notesListEl.appendChild(li);
      });
    }

    renderHappenedList(happenedListEl, selectedDateKey);
  }

  function renderAllCalendars() {
    updateAutoDateBadges();
    renderCalendarInstance({
      monthLabel: "boardCalendarMonthLabel",
      weekdays: "boardCalendarWeekdays",
      grid: "boardCalendarGrid",
      selectedDate: "boardSelectedDateLabel",
      notesList: "boardCalendarNotesList",
      happenedList: "boardHappenedList"
    });
    renderCalendarInstance({
      monthLabel: "calendarMonthLabel",
      weekdays: "calendarWeekdays",
      grid: "calendarGrid",
      selectedDate: "selectedDateLabel",
      notesList: "calendarNotesList",
      happenedList: "diaryHappenedList"
    });
  }

  function bindCalendarControls(prevId, nextId, noteFormId, noteInputId, happenedFormId, happenedInputId) {
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const noteFormEl = document.getElementById(noteFormId);
    const happenedFormEl = document.getElementById(happenedFormId);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderAllCalendars();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderAllCalendars();
      });
    }

    if (noteFormEl) {
      noteFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(noteInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadCalendarNotes();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, done: false });
        if (saveCalendarNotes(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }

    if (happenedFormEl) {
      happenedFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(happenedInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadHappenedMap();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, source: "manual" });
        if (saveHappenedMap(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }
  }

  bindCalendarControls(
    "boardPrevMonthBtn",
    "boardNextMonthBtn",
    "boardCalendarNoteForm",
    "boardCalendarNoteInput",
    "boardHappenedForm",
    "boardHappenedInput"
  );
  bindCalendarControls(
    "prevMonthBtn",
    "nextMonthBtn",
    "calendarNoteForm",
    "calendarNoteInput",
    "diaryHappenedForm",
    "diaryHappenedInput"
  );

  const toggleBoardCalendarBtn = document.getElementById("toggleBoardCalendarBtn");
  const boardCalendarBox = document.getElementById("boardCalendarBox");
  if (toggleBoardCalendarBtn && boardCalendarBox) {
    toggleBoardCalendarBtn.addEventListener("click", function () {
      const isHidden = boardCalendarBox.classList.contains("hidden");
      boardCalendarBox.classList.toggle("hidden", !isHidden);
      if (isHidden) renderAllCalendars();
    });
  }

  let diaryUnlocked = false;
  let pendingMediaInput = null;
  let drawingEnabled = false;
  let eraserEnabled = false;
  let shapeHintEnabled = true;

  const lightboxModal = document.getElementById("imageLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  function openImageLightbox(src) {
    if (!lightboxModal || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeImageLightbox() {
    if (!lightboxModal || !lightboxImg) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeImageLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) closeImageLightbox();
    });
  }

  const sharedAudio = new Audio();
  let activeAudioBtn = null;

  function stopSharedAudio() {
    sharedAudio.pause();
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  }

  function toggleCardAudio(src, btnEl) {
    if (!src) return;
    if (activeAudioBtn === btnEl && !sharedAudio.paused) {
      stopSharedAudio();
      return;
    }
    stopSharedAudio();
    sharedAudio.src = src;
    activeAudioBtn = btnEl;
    btnEl.textContent = "⏸️";
    sharedAudio.play().catch(function () {
      stopSharedAudio();
    });
  }

  sharedAudio.addEventListener("ended", stopSharedAudio);
  sharedAudio.addEventListener("pause", function () {
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  });

  const boardView = document.getElementById("boardView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");

  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const shapeSelect = document.getElementById("shapeSelect");
  const toggleShapeHintBtn = document.getElementById("toggleShapeHintBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const previewCanvas = document.getElementById("previewCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const nightBtn = document.getElementById("nightDraftBtn");
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  function getSelectedShape() {
    if (eraserEnabled) return "free";
    return (shapeSelect && shapeSelect.value) || "free";
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key));
    });

    if (nightBtn) {
      const isNight = document.body.classList.contains("night-mode");
      nightBtn.textContent = isNight ? t("nightOn") : t("nightOff");
    }

    if (toggleDrawBtn) {
      toggleDrawBtn.textContent = drawingEnabled && !eraserEnabled ? t("drawOn") : t("drawOff");
    }

    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }

    const boardFileInput = document.getElementById("mediaFileInput");
    const boardFileName = document.getElementById("mediaFileName");
    if (boardFileName && (!boardFileInput || !boardFileInput.files || !boardFileInput.files[0])) {
      boardFileName.textContent = t("pickMedia");
    }

    const modalFileInput = document.getElementById("modalMediaFileInput");
    const modalFileName = document.getElementById("modalMediaFileName");
    if (modalFileName && (!modalFileInput || !modalFileInput.files || !modalFileInput.files[0])) {
      modalFileName.textContent = t("pickMedia");
    }

    const savedPin = localStorage.getItem(PIN_KEY);
    if (pinGateTitle && pinGateSubtitle && pinSubmitBtn) {
      if (!savedPin) {
        pinGateTitle.textContent = t("pinCreateTitle");
        pinGateSubtitle.textContent = t("pinCreateSubtitle");
        pinSubmitBtn.textContent = t("pinCreateBtn");
      } else {
        pinGateTitle.textContent = t("pinLoginTitle");
        pinGateSubtitle.textContent = t("pinLoginSubtitle");
        pinSubmitBtn.textContent = t("pinOpenBtn");
      }
    }

    renderPlans();
    renderBoard();
    renderAllCalendars();
    renderEntries();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem(THEME_KEY) || "cyber";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", function (e) {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(THEME_KEY, e.target.value);
    });
  }

  function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    localStorage.setItem(NIGHT_KEY, enabled ? "1" : "0");
    if (nightBtn) {
      nightBtn.textContent = enabled ? t("nightOn") : t("nightOff");
    }
  }
  setNightMode(localStorage.getItem(NIGHT_KEY) === "1");
  if (nightBtn) {
    nightBtn.addEventListener("click", function () {
      setNightMode(!document.body.classList.contains("night-mode"));
    });
  }

  const permModal = document.getElementById("mediaPermissionModal");
  const allowPermBtn = document.getElementById("allowMediaPermissionBtn");
  const denyPermBtn = document.getElementById("denyMediaPermissionBtn");

  function openPermissionModal(fileInputEl) {
    pendingMediaInput = fileInputEl;
    permModal.classList.add("open");
    permModal.setAttribute("aria-hidden", "false");
  }

  function closePermissionModal() {
    permModal.classList.remove("open");
    permModal.setAttribute("aria-hidden", "true");
    pendingMediaInput = null;
  }

  allowPermBtn.addEventListener("click", function () {
    localStorage.setItem(MEDIA_PERM_KEY, "granted");
    const targetInput = pendingMediaInput;
    closePermissionModal();
    if (targetInput) targetInput.click();
  });

  denyPermBtn.addEventListener("click", closePermissionModal);
  permModal.addEventListener("click", function (e) {
    if (e.target === permModal) closePermissionModal();
  });

  const musicPickBtn = document.getElementById("musicPickBtn");
  const audioPickInput = document.getElementById("audioPickInput");
  if (musicPickBtn && audioPickInput) {
    musicPickBtn.addEventListener("click", function () {
      audioPickInput.click();
    });
    audioPickInput.addEventListener("change", function () {
      const file = audioPickInput.files && audioPickInput.files[0];
      if (!file) return;
      if (file.size > 3.5 * 1024 * 1024) {
        alert(t("storageFullErr"));
        audioPickInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const cleanName = file.name.replace(/\.[^/.]+$/, "");
        addItem("audio", {
          name: cleanName,
          src: ev.target.result
        });
        recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + cleanName, "board");
        renderAllCalendars();
      };
      reader.readAsDataURL(file);
      audioPickInput.value = "";
    });
  }

  function setupMediaPicker(fileInputEl, labelEl, textEl) {
    labelEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (localStorage.getItem(MEDIA_PERM_KEY) === "granted") {
        fileInputEl.click();
      } else {
        openPermissionModal(fileInputEl);
      }
    });

    fileInputEl.addEventListener("change", function () {
      const file = fileInputEl.files && fileInputEl.files[0];
      textEl.textContent = file ? file.name : t("pickMedia");
    });
  }

  function readGalleryMedia(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error(t("pickMedia")));
        return;
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          const img = new Image();
          img.onload = function () {
            const maxSide = 1200;
            let width = img.width;
            let height = img.height;
            if (width > maxSide || height > maxSide) {
              if (width > height) {
                height = Math.round((height * maxSide) / width);
                width = maxSide;
              } else {
                width = Math.round((width * maxSide) / height);
                height = maxSide;
              }
            }
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = width;
            tempCanvas.height = height;
            const tCtx = tempCanvas.getContext("2d");
            tCtx.drawImage(img, 0, 0, width, height);
            resolve({ type: "image", content: tempCanvas.toDataURL("image/jpeg", 0.88) });
          };
          img.onerror = function () {
            resolve({ type: "image", content: ev.target.result });
          };
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      if (file.type.startsWith("video/")) {
        if (file.size > 4 * 1024 * 1024) {
          reject(new Error("<= 4 MB"));
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          resolve({ type: "video", content: ev.target.result });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      reject(new Error(t("pickMedia")));
    });
  }

  function showBoardView() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    navBoardBtn.classList.add("active");
    navDiaryBtn.classList.remove("active");
    renderBoard();
    renderAllCalendars();
    syncDrawCanvasSize();
  }

  function showPinGate() {
    stopSharedAudio();
    boardView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");

    const savedPin = localStorage.getItem(PIN_KEY);
    pinInput.value = "";
    pinConfirmInput.value = "";
    pinErrorText.classList.add("hidden");

    if (!savedPin) {
      pinGateTitle.textContent = t("pinCreateTitle");
      pinGateSubtitle.textContent = t("pinCreateSubtitle");
      pinConfirmInput.classList.remove("hidden");
      pinConfirmInput.required = true;
      pinSubmitBtn.textContent = t("pinCreateBtn");
    } else {
      pinGateTitle.textContent = t("pinLoginTitle");
      pinGateSubtitle.textContent = t("pinLoginSubtitle");
      pinConfirmInput.classList.add("hidden");
      pinConfirmInput.required = false;
      pinSubmitBtn.textContent = t("pinOpenBtn");
    }
  }

  function openDiarySection() {
    if (!diaryUnlocked) {
      showPinGate();
      return;
    }
    boardView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");
    renderPlans();
    renderAllCalendars();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoardView);
  navDiaryBtn.addEventListener("click", function () {
    diaryUnlocked = false;
    showPinGate();
  });
  document.getElementById("lockDiaryBtn").addEventListener("click", showBoardView);

  document.getElementById("pinGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY);
    const entered = pinInput.value.trim();

    if (!savedPin) {
      const confirmVal = pinConfirmInput.value.trim();
      if (entered.length < 4) {
        pinErrorText.textContent = t("pinShortErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      if (entered !== confirmVal) {
        pinErrorText.textContent = t("pinMismatchErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PIN_KEY, entered);
      diaryUnlocked = true;
      openDiarySection();
      return;
    }

    if (entered !== savedPin) {
      pinErrorText.textContent = t("pinWrongErr");
      pinErrorText.classList.remove("hidden");
      return;
    }

    diaryUnlocked = true;
    openDiarySection();
  });

  const togglePlanBtn = document.getElementById("togglePlanBtn");
  const planBox = document.getElementById("planBox");
  togglePlanBtn.addEventListener("click", function () {
    planBox.classList.toggle("open");
  });

  const openChangePinBtn = document.getElementById("openChangePinBtn");
  const changePinBox = document.getElementById("changePinBox");
  openChangePinBtn.addEventListener("click", function () {
    changePinBox.classList.toggle("open");
  });

  document.getElementById("changePinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const oldVal = document.getElementById("oldPinInput").value.trim();
    const newVal = document.getElementById("newPinInput").value.trim();
    const msg = document.getElementById("changePinMsg");
    const currentPin = localStorage.getItem(PIN_KEY);

    if (oldVal !== currentPin) {
      msg.textContent = t("oldPinWrong");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    if (newVal.length < 4) {
      msg.textContent = t("newPinShort");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    localStorage.setItem(PIN_KEY, newVal);
    document.getElementById("oldPinInput").value = "";
    document.getElementById("newPinInput").value = "";
    msg.textContent = t("pinUpdated");
    msg.style.color = "#2e7d32";
    msg.classList.remove("hidden");
  });

  function loadPlans() {
    try {
      return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function savePlans(list) {
    safeSetStorage(PLANS_KEY, JSON.stringify(list));
  }

  function renderPlans() {
    const planList = document.getElementById("planList");
    if (!planList) return;
    const plans = loadPlans();
    planList.innerHTML = "";
    if (!plans.length) {
      const empty = document.createElement("li");
      empty.className = "subtitle";
      empty.textContent = t("noPlans");
      planList.appendChild(empty);
      return;
    }
    plans.forEach(function (plan, index) {
      const li = document.createElement("li");
      li.className = "plan-item";

      const span = document.createElement("span");
      span.className = "plan-text" + (plan.done ? " crossed" : "");
      span.textContent = plan.title;
      span.addEventListener("click", function () {
        plans[index].done = !plans[index].done;
        savePlans(plans);
        renderPlans();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        plans.splice(index, 1);
        savePlans(plans);
        renderPlans();
      });

      li.append(span, delBtn);
      planList.appendChild(li);
    });
  }

  document.getElementById("addPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("planInput");
    const title = input.value.trim();
    if (!title) return;
    const plans = loadPlans();
    plans.unshift({ id: Date.now(), title: title, done: false });
    savePlans(plans);
    input.value = "";
    renderPlans();
  });

  function renderItemsIntoCanvas(targetCanvas, itemList, options) {
    const isEditable = Boolean(options && options.editable);
    const onChange = options && options.onChange;
    targetCanvas.innerHTML = "";

    function applyTransform(el, item) {
      el.style.transform = "rotate(" + (item.rot || 0) + "deg) scale(" + (item.scale || 1) + ")";
    }

    itemList.forEach(function (item) {
      item.rot = item.rot || 0;
      item.scale = item.scale || 1;

      const el = document.createElement("div");
      el.className = "board-item";
      el.style.left = (item.x || 20) + "px";
      el.style.top = (item.y || 20) + "px";
      applyTransform(el, item);

      if (item.type === "image") {
        el.classList.add("has-image");
        const img = document.createElement("img");
        img.src = item.content;
        img.alt = "";
        if (!isEditable) {
          img.style.cursor = "zoom-in";
          img.addEventListener("click", function (e) {
            e.stopPropagation();
            openImageLightbox(item.content);
          });
        }
        el.appendChild(img);
      } else if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.content;
        vid.controls = true;
        vid.playsInline = true;
        el.appendChild(vid);
      } else if (item.type === "audio" && item.content && item.content.src) {
        const row = document.createElement("div");
        row.className = "audio-sticker-row";

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "audio-play-mini";
        playBtn.textContent = "▶️";
        playBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          toggleCardAudio(item.content.src, playBtn);
        });

        const label = document.createElement("span");
        label.className = "audio-sticker-name";
        label.textContent = "🎵 " + (item.content.name || "Audio");

        row.append(playBtn, label);
        el.appendChild(row);
      } else {
        const txt = document.createElement("div");
        txt.textContent = typeof item.content === "string" ? item.content : "";
        el.appendChild(txt);
      }

      if (item.date_key) {
        const dateTag = document.createElement("div");
        dateTag.className = "item-date-tag";
        dateTag.textContent = formatFullDateLabel(item.date_key);
        el.appendChild(dateTag);
      }

      if (isEditable) {
        const tools = document.createElement("div");
        tools.className = "item-tools";

        const rotBtn = document.createElement("button");
        rotBtn.type = "button";
        rotBtn.className = "tool-btn";
        rotBtn.textContent = "↻";
        rotBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.rot = ((item.rot || 0) + 12) % 360;
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "tool-btn";
        zoomBtn.textContent = "+";
        zoomBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.scale = (item.scale || 1) >= 1.5 ? 1 : Number(((item.scale || 1) + 0.25).toFixed(2));
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          const idx = itemList.indexOf(item);
          if (idx !== -1) {
            itemList.splice(idx, 1);
            if (onChange) onChange();
            renderItemsIntoCanvas(targetCanvas, itemList, options);
          }
        });

        tools.append(rotBtn, zoomBtn, delBtn);
        el.appendChild(tools);

        let offsetX = 0;
        let offsetY = 0;
        let startX = 0;
        let startY = 0;
        let movedDistance = 0;
        let dragging = false;

        function startDrag(cx, cy) {
          dragging = true;
          movedDistance = 0;
          startX = cx;
          startY = cy;
          const rect = el.getBoundingClientRect();
          offsetX = cx - rect.left;
          offsetY = cy - rect.top;
        }

        function moveDrag(cx, cy) {
          if (!dragging) return;
          movedDistance = Math.hypot(cx - startX, cy - startY);
          const cRect = targetCanvas.getBoundingClientRect();
          const x = Math.max(0, Math.min(cx - cRect.left - offsetX, targetCanvas.clientWidth - el.offsetWidth));
          const y = Math.max(0, Math.min(cy - cRect.top - offsetY, targetCanvas.clientHeight - el.offsetHeight));
          el.style.left = x + "px";
          el.style.top = y + "px";
          item.x = Math.round(x);
          item.y = Math.round(y);
        }

        function endDrag() {
          if (dragging) {
            const wasTap = movedDistance < 6;
            dragging = false;
            if (movedDistance >= 6 && onChange) {
              onChange();
            } else if (wasTap && item.type === "image") {
              openImageLightbox(item.content);
            }
          }
        }

        el.addEventListener("mousedown", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO") {
            startDrag(e.clientX, e.clientY);
          }
        });
        document.addEventListener("mousemove", function (e) {
          moveDrag(e.clientX, e.clientY);
        });
        document.addEventListener("mouseup", endDrag);

        el.addEventListener("touchstart", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO" && e.touches[0]) {
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchmove", function (e) {
          if (dragging && e.touches[0]) {
            moveDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchend", endDrag);
      }

      targetCanvas.appendChild(el);
    });
  }

  function updateBrushSizeLabel() {
    const size = Math.max(1, Math.min(48, Number(brushSizeInput && brushSizeInput.value) || 6));
    if (brushSizeValue) {
      brushSizeValue.textContent = size + "px";
    }
    if (brushSizePreview) {
      const visualDot = Math.max(4, Math.min(34, size));
      brushSizePreview.style.width = visualDot + "px";
      brushSizePreview.style.height = visualDot + "px";
      brushSizePreview.style.background = (brushColorInput && brushColorInput.value) || "#2563eb";
      brushSizePreview.classList.toggle("eraser-mode", eraserEnabled);
    }
  }

  if (brushSizeInput) {
    updateBrushSizeLabel();
    brushSizeInput.addEventListener("input", updateBrushSizeLabel);
  }
  if (brushColorInput) {
    brushColorInput.addEventListener("input", updateBrushSizeLabel);
  }

  const drawCtx = drawCanvas.getContext("2d");
  const previewCtx = previewCanvas.getContext("2d");
  let isStroking = false;
  let hasDrawnStroke = false;
  let canvasDpr = 1;
  let shapeStartPoint = null;
  let shapeCurrentPoint = null;

  function clearPreviewLayer() {
    if (!previewCtx) return;
    previewCtx.save();
    previewCtx.setTransform(1, 0, 0, 1, 0, 0);
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewCtx.restore();
  }

  function traceShapePath(ctx, shapeType, p1, p2) {
    const x1 = p1.x;
    const y1 = p1.y;
    const x2 = p2.x;
    const y2 = p2.y;
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);

    ctx.beginPath();

    if (shapeType === "line") {
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      return;
    }

    if (shapeType === "rect") {
      ctx.rect(minX, minY, w, h);
      return;
    }

    if (shapeType === "circle") {
      const rx = w / 2;
      const ry = h / 2;
      ctx.ellipse(minX + rx, minY + ry, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
      return;
    }

    if (shapeType === "triangle") {
      ctx.moveTo(minX + w / 2, minY);
      ctx.lineTo(minX + w, minY + h);
      ctx.lineTo(minX, minY + h);
      ctx.closePath();
      return;
    }

    if (shapeType === "arrow") {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = Math.min(28, Math.max(10, Math.hypot(x2 - x1, y2 - y1) * 0.32));
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      return;
    }

    if (shapeType === "star") {
      const cx = minX + w / 2;
      const cy = minY + h / 2;
      const outerRx = Math.max(4, w / 2);
      const outerRy = Math.max(4, h / 2);
      const innerRx = outerRx * 0.42;
      const innerRy = outerRy * 0.42;
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = (i * Math.PI) / spikes - Math.PI / 2;
        const isOuter = i % 2 === 0;
        const px = cx + Math.cos(rad) * (isOuter ? outerRx : innerRx);
        const py = cy + Math.sin(rad) * (isOuter ? outerRy : innerRy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
  }

  function renderShapeGuide(shapeType, p1, p2) {
    clearPreviewLayer();
    if (!previewCtx || !p1 || !p2) return;
    const strokeCol = (brushColorInput && brushColorInput.value) || "#2563eb";
    const lineW = Number(brushSizeInput && brushSizeInput.value) || 6;

    if (shapeHintEnabled) {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = Math.max(1.5, Math.min(lineW, 4));
      previewCtx.setLineDash([6, 5]);
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();

      const minX = Math.min(p1.x, p2.x);
      const minY = Math.min(p1.y, p2.y);
      const w = Math.round(Math.abs(p2.x - p1.x));
      const h = Math.round(Math.abs(p2.y - p1.y));
      const infoText = w + " × " + h + " px";

      previewCtx.setLineDash([]);
      previewCtx.font = "600 12px system-ui, -apple-system, sans-serif";
      const metrics = previewCtx.measureText(infoText);
      const boxW = metrics.width + 14;
      const boxH = 22;
      const boxX = Math.max(6, Math.min(minX, boardContainer.clientWidth - boxW - 6));
      const boxY = minY > 30 ? minY - 28 : Math.min(boardContainer.clientHeight - boxH - 6, Math.max(p1.y, p2.y) + 8);

      previewCtx.fillStyle = "rgba(22, 35, 59, 0.86)";
      previewCtx.fillRect(boxX, boxY, boxW, boxH);
      previewCtx.fillStyle = "#ffffff";
      previewCtx.fillText(infoText, boxX + 7, boxY + 15);
      previewCtx.restore();
    } else {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = lineW;
      previewCtx.lineCap = "round";
      previewCtx.lineJoin = "round";
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();
      previewCtx.restore();
    }
  }

  function commitShapeToMainCanvas(shapeType, p1, p2) {
    if (!p1 || !p2) return;
    drawCtx.save();
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.strokeStyle = (brushColorInput && brushColorInput.value) || "#2563eb";
    drawCtx.lineWidth = Number(brushSizeInput && brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    traceShapePath(drawCtx, shapeType, p1, p2);
    drawCtx.stroke();
    drawCtx.restore();
    hasDrawnStroke = true;
    saveDrawingData();
  }

  function saveDrawingData() {
    if (!hasDrawnStroke) {
      localStorage.removeItem(DRAWING_KEY);
      return;
    }
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  }

  function syncDrawCanvasSize() {
    const cssW = Math.max(1, boardContainer.clientWidth);
    const cssH = Math.max(1, boardContainer.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);

    if (drawCanvas.width === targetW && drawCanvas.height === targetH && canvasDpr === dpr) return;

    const prevDataUrl = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : localStorage.getItem(DRAWING_KEY);
    canvasDpr = dpr;
    drawCanvas.width = targetW;
    drawCanvas.height = targetH;
    previewCanvas.width = targetW;
    previewCanvas.height = targetH;
    drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    previewCtx.lineCap = "round";
    previewCtx.lineJoin = "round";

    if (prevDataUrl) {
      const img = new Image();
      img.onload = function () {
        drawCtx.save();
        drawCtx.setTransform(1, 0, 0, 1, 0, 0);
        drawCtx.drawImage(img, 0, 0, targetW, targetH);
        drawCtx.restore();
        hasDrawnStroke = true;
      };
      img.src = prevDataUrl;
    }
  }

  function syncToolButtons() {
    const activeCanvas = drawingEnabled || eraserEnabled;
    boardContainer.classList.toggle("drawing-active", activeCanvas);
    if (toggleDrawBtn) {
      const penActive = drawingEnabled && !eraserEnabled;
      toggleDrawBtn.classList.toggle("active-tool", penActive);
      toggleDrawBtn.textContent = penActive ? t("drawOn") : t("drawOff");
    }
    if (toggleEraserBtn) {
      toggleEraserBtn.classList.toggle("active-tool", eraserEnabled);
    }
    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.classList.toggle("active-tool", shapeHintEnabled);
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }
    updateBrushSizeLabel();
  }

  function setDrawingMode(enabled) {
    drawingEnabled = enabled;
    if (!enabled) eraserEnabled = false;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  function setEraserMode(enabled) {
    eraserEnabled = enabled;
    drawingEnabled = enabled;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  toggleDrawBtn.addEventListener("click", function () {
    if (drawingEnabled && !eraserEnabled) {
      setDrawingMode(false);
    } else {
      eraserEnabled = false;
      setDrawingMode(true);
    }
  });

  if (toggleEraserBtn) {
    toggleEraserBtn.addEventListener("click", function () {
      if (eraserEnabled) {
        setEraserMode(false);
      } else {
        setEraserMode(true);
      }
    });
  }

  if (shapeSelect) {
    shapeSelect.addEventListener("change", function () {
      if (shapeSelect.value !== "free") {
        eraserEnabled = false;
        setDrawingMode(true);
      }
    });
  }

  if (toggleShapeHintBtn) {
    toggleShapeHintBtn.addEventListener("click", function () {
      shapeHintEnabled = !shapeHintEnabled;
      syncToolButtons();
      if (isStroking && shapeStartPoint && shapeCurrentPoint && getSelectedShape() !== "free") {
        renderShapeGuide(getSelectedShape(), shapeStartPoint, shapeCurrentPoint);
      }
    });
  }

  if (fillCanvasBtn) {
    fillCanvasBtn.addEventListener("click", function () {
      syncDrawCanvasSize();
      syncSelectedDateToNow();
      const fillColor = (brushColorInput && brushColorInput.value) || "#2563eb";
      drawCtx.save();
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.fillStyle = fillColor;
      drawCtx.fillRect(0, 0, boardContainer.clientWidth, boardContainer.clientHeight);
      drawCtx.restore();
      hasDrawnStroke = true;
      saveDrawingData();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    });
  }

  clearDrawingBtn.addEventListener("click", function () {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
  });

  function getCanvasPoint(clientX, clientY) {
    const rect = previewCanvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startStroke(clientX, clientY) {
    if (!drawingEnabled && !eraserEnabled) return;
    isStroking = true;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeStartPoint = pt;
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    hasDrawnStroke = true;
    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.beginPath();
    drawCtx.moveTo(pt.x, pt.y);
    drawCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function moveStroke(clientX, clientY) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking) return;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function endStroke() {
    if (!isStroking) return;
    const activeShape = getSelectedShape();
    isStroking = false;

    if (activeShape !== "free") {
      clearPreviewLayer();
      if (shapeStartPoint && shapeCurrentPoint) {
        commitShapeToMainCanvas(activeShape, shapeStartPoint, shapeCurrentPoint);
        syncSelectedDateToNow();
        recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
        renderAllCalendars();
      }
      shapeStartPoint = null;
      shapeCurrentPoint = null;
      return;
    }

    drawCtx.closePath();
    saveDrawingData();
    if (!eraserEnabled) {
      syncSelectedDateToNow();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    }
  }

  previewCanvas.addEventListener("mousedown", function (e) {
    startStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mousemove", function (e) {
    moveStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", endStroke);

  previewCanvas.addEventListener("touchstart", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !e.touches[0]) return;
    e.preventDefault();
    startStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchmove", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking || !e.touches[0]) return;
    e.preventDefault();
    moveStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchend", endStroke);
  window.addEventListener("resize", syncDrawCanvasSize);

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function saveEntries(list) {
    return safeSetStorage(ENTRIES_KEY, JSON.stringify(list));
  }

  const momentModal = document.getElementById("momentModal");
  const modalWindow = momentModal.querySelector(".modal-window");
  const modalBoardCanvas = document.getElementById("modalBoardCanvas");
  let activeEntryId = null;
  let activeModalItems = [];
  let initialModalItems = [];
  let initialModalContent = "";
  let isModalEditing = false;

  function refreshModalCanvas() {
    renderItemsIntoCanvas(modalBoardCanvas, activeModalItems, { editable: isModalEditing });
  }

  function closeMomentModal() {
    stopSharedAudio();
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    momentModal.classList.remove("open");
    momentModal.setAttribute("aria-hidden", "true");
  }

  function openMomentModal(entry) {
    activeEntryId = entry.id;
    initialModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    activeModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    initialModalContent = entry.content || "";
    isModalEditing = false;
    modalWindow.classList.remove("editing");

    document.getElementById("modalMomentTitle").textContent = entry.title || t("momentTitle");
    document.getElementById("modalMomentMeta").textContent = entry.created_at;

    const textEl = document.getElementById("modalMomentText");
    textEl.innerHTML = "";
    const p = document.createElement("div");
    p.textContent = entry.content || "";
    textEl.appendChild(p);

    if (entry.drawing_data) {
      const sketchImg = document.createElement("img");
      sketchImg.src = entry.drawing_data;
      sketchImg.alt = "";
      sketchImg.className = "moment-sketch-preview";
      sketchImg.addEventListener("click", function () {
        openImageLightbox(entry.drawing_data);
      });
      textEl.appendChild(sketchImg);
    }

    document.getElementById("modalContentTextarea").value = entry.content || "";

    refreshModalCanvas();
    momentModal.classList.add("open");
    momentModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("modalEditBtn").addEventListener("click", function () {
    isModalEditing = true;
    modalWindow.classList.add("editing");
    refreshModalCanvas();
  });

  document.getElementById("modalCancelEditBtn").addEventListener("click", function () {
    activeModalItems = JSON.parse(JSON.stringify(initialModalItems));
    document.getElementById("modalContentTextarea").value = initialModalContent;
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    refreshModalCanvas();
  });

  function addItemToModal(type, content) {
    if (!isModalEditing) return;
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    activeModalItems.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: formatDateKey(new Date()),
      x: 24 + ((activeModalItems.length * 30) % 240),
      y: 24 + ((activeModalItems.length * 24) % 180),
      rot: 0,
      scale: 1
    });
    refreshModalCanvas();
  }

  document.getElementById("modalAddNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("modalNoteInput");
    addItemToModal("note", inp.value.trim());
    inp.value = "";
  });

  const modalFileInput = document.getElementById("modalMediaFileInput");
  const modalFileLabel = document.getElementById("modalMediaFileLabel");
  const modalFileName = document.getElementById("modalMediaFileName");
  setupMediaPicker(modalFileInput, modalFileLabel, modalFileName);

  document.getElementById("modalAddMediaBtn").addEventListener("click", async function () {
    const file = modalFileInput.files && modalFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItemToModal(media.type, media.content);
      modalFileInput.value = "";
      modalFileName.textContent = t("pickMedia");
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("modalSaveForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const entries = loadEntries();
    const idx = entries.findIndex(function (item) {
      return item.id === activeEntryId;
    });
    if (idx !== -1) {
      entries[idx].content = document.getElementById("modalContentTextarea").value.trim();
      entries[idx].board_items = activeModalItems;
      if (saveEntries(entries)) {
        renderEntries();
        renderAllCalendars();
        openMomentModal(entries[idx]);
      }
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeMomentModal);
  momentModal.addEventListener("click", function (e) {
    if (e.target === momentModal) closeMomentModal();
  });

  function renderEntries() {
    const container = document.getElementById("entriesList");
    if (!container) return;
    const entries = loadEntries();
    container.innerHTML = "";

    if (!entries.length) {
      const card = document.createElement("div");
      card.className = "card";
      const p = document.createElement("p");
      p.className = "subtitle";
      p.textContent = t("noEntries");
      card.appendChild(p);
      container.appendChild(card);
      return;
    }

    entries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "entry-card";

      const top = document.createElement("div");
      top.className = "entry-top";

      const info = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.textContent = entry.title;
      const metaEl = document.createElement("div");
      metaEl.className = "entry-meta";
      metaEl.textContent = entry.created_at;
      info.append(titleEl, metaEl);

      const actions = document.createElement("div");
      actions.className = "header-actions";

      const hasMomentVisuals = (Array.isArray(entry.board_items) && entry.board_items.length > 0) || Boolean(entry.drawing_data);
      if (hasMomentVisuals) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "secondary-btn";
        viewBtn.textContent = t("openMomentBtn");
        viewBtn.addEventListener("click", function () {
          openMomentModal(entry);
        });
        actions.appendChild(viewBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.textContent = t("deleteBtn");
      delBtn.addEventListener("click", function () {
        const updated = loadEntries().filter(function (it) {
          return it.id !== entry.id;
        });
        saveEntries(updated);
        renderEntries();
        renderAllCalendars();
      });
      actions.appendChild(delBtn);

      top.append(info, actions);
      card.appendChild(top);

      if (entry.content) {
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = entry.content;
        card.appendChild(body);
      }

      container.appendChild(card);
    });
  }

  document.getElementById("newEntryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInp = document.getElementById("entryTitleInput");
    const contentInp = document.getElementById("entryContentInput");

    syncSelectedDateToNow();
    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: titleInp.value.trim(),
      content: contentInp.value.trim(),
      board_items: [],
      drawing_data: null
    });
    if (saveEntries(entries)) {
      titleInp.value = "";
      contentInp.value = "";
      renderEntries();
      renderAllCalendars();
    }
  });

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    return safeSetStorage(BOARD_KEY, JSON.stringify(items));
  }

  function renderBoard() {
    renderItemsIntoCanvas(itemsLayer, items, { editable: true, onChange: saveItems });
  }

  function addItem(type, content) {
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    setDrawingMode(false);
    syncSelectedDateToNow();
    items.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: selectedDateKey,
      x: 28 + ((items.length * 32) % 260),
      y: 28 + ((items.length * 26) % 200),
      rot: 0,
      scale: 1
    });
    if (!saveItems()) {
      items.pop();
      return;
    }
    renderBoard();
    renderAllCalendars();
  }

  document.getElementById("addNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("noteInput");
    const noteText = inp.value.trim();
    if (!noteText) return;
    addItem("note", noteText);
    recordHappenedEvent(selectedDateKey, t("boardNoteEventPrefix") + "«" + noteText + "»", "board");
    inp.value = "";
    renderAllCalendars();
  });

  const boardFileInput = document.getElementById("mediaFileInput");
  const boardFileLabel = document.getElementById("mediaFileLabel");
  const boardFileName = document.getElementById("mediaFileName");
  setupMediaPicker(boardFileInput, boardFileLabel, boardFileName);

  document.getElementById("addMediaBtn").addEventListener("click", async function () {
    const file = boardFileInput.files && boardFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItem(media.type, media.content);
      recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + file.name, "board");
      boardFileInput.value = "";
      boardFileName.textContent = t("pickMedia");
      renderAllCalendars();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("clearBoardBtn").addEventListener("click", function () {
    stopSharedAudio();
    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
    stopSharedAudio();
    syncSelectedDateToNow();
    const notes = items.filter(function (it) {
      return it.type === "note";
    }).map(function (it) {
      return "«" + it.content + "»";
    });
    const imgs = items.filter(function (it) {
      return it.type === "image";
    }).length;
    const vids = items.filter(function (it) {
      return it.type === "video";
    }).length;
    const audios = items.filter(function (it) {
      return it.type === "audio";
    }).length;
    const drawingSnapshot = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;

    const parts = [];
    if (notes.length) parts.push(t("notesPrefix") + notes.join(", "));
    if (imgs > 0) parts.push(t("photosCount") + imgs);
    if (vids > 0) parts.push(t("videosCount") + vids);
    if (audios > 0) parts.push(t("audioCount") + audios);
    if (drawingSnapshot) parts.push(t("hasSketch"));
    if (!parts.length) parts.push(t("momentTitle"));

    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: t("momentTitle"),
      content: parts.join("\n"),
      board_items: JSON.parse(JSON.stringify(items)),
      drawing_data: drawingSnapshot
    });
    if (!saveEntries(entries)) return;

    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
    showPinGate();
  });

  applyLanguage(currentLang);
  syncDrawCanvasSize();
  renderBoard();
  renderAllCalendars();
})();
(function () {
  const THEME_KEY = "boy_mood_diary_theme";
  const NIGHT_KEY = "boy_mood_diary_night";
  const LANG_KEY = "boy_mood_diary_lang";
  const BOARD_KEY = "boy_mood_diary_board_items";
  const DRAWING_KEY = "boy_mood_diary_board_drawing";
  const PIN_KEY = "boy_mood_diary_pin_code";
  const ENTRIES_KEY = "boy_mood_diary_entries_v1";
  const PLANS_KEY = "boy_mood_diary_plans_v1";
  const CALENDAR_NOTES_KEY = "boy_mood_diary_calendar_notes_v1";
  const HAPPENED_KEY = "boy_mood_diary_happened_v1";
  const MEDIA_PERM_KEY = "boy_mood_diary_media_permission";

  const TRANSLATIONS = {
    ru: {
      navBoard: "Борд настроения",
      navDiary: "Дневник",
      themeLabel: "Тема оформления",
      langLabel: "Язык сайта",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Музыка",
      nightOff: "🌙 Ночной черновик",
      nightOn: "🌙 Ночь: вкл",
      boardTitle: "Борд настроения",
      boardSubtitle: "Добавляй заметки, фото, видео и треки, рисуй на холсте и отправляй момент в дневник.",
      notePlaceholder: "Запиши мысль, идею или цитату...",
      addNoteBtn: "✍️ + Заметка",
      addNoteShort: "+ Заметка",
      pickMedia: "Выбрать фото или видео",
      addMediaBtn: "✨ Добавить на холст",
      addShort: "✨ Добавить",
      drawOff: "✏️ Рисовать",
      drawOn: "✏️ Рисую: вкл",
      eraserBtn: "🧼 Ластик",
      fillBtn: "🪣 Заливка",
      shapeSelectAria: "Фигуры как в Paint",
      shapeFree: "〰️ Кисть",
      shapeLine: "📏 Линия",
      shapeRect: "⬜ Прямоугольник",
      shapeCircle: "⭕ Круг",
      shapeTriangle: "🔺 Треугольник",
      shapeStar: "⭐ Звезда",
      shapeArrow: "➡️ Стрелка",
      shapeHintOn: "💡 Подсказка: вкл",
      shapeHintOff: "💡 Подсказка: выкл",
      colorTitle: "Цвет кисти",
      colorLabel: "Цвет:",
      sizeTitle: "Толщина кисти и ластика",
      sizeLabel: "Толщина:",
      clearDrawingBtn: "🗑️ Стереть рисунок",
      sendToDiaryBtn: "🚀 Отправить в дневник",
      calendarBtn: "📅 Календарь",
      clearBoardBtn: "Очистить холст",
      pinLoginTitle: "Вход в личный дневник",
      pinLoginSubtitle: "Введи ПИН-код, чтобы открыть свои записи.",
      pinCreateTitle: "Придумай ПИН-код для дневника",
      pinCreateSubtitle: "Он будет защищать твои записи при каждом входе.",
      pinPlaceholder: "Введи ПИН-код (минимум 4 символа)",
      pinConfirmPlaceholder: "Повтори ПИН-код",
      pinOpenBtn: "Открыть дневник",
      pinCreateBtn: "Создать ПИН и войти",
      pinShortErr: "ПИН-код должен быть не короче 4 символов.",
      pinMismatchErr: "ПИН-коды не совпадают.",
      pinWrongErr: "Неверный ПИН-код. Попробуй ещё раз.",
      diaryTitle: "Мой дневник",
      diarySubtitle: "Личные записи, моменты с борда и твои цели на день.",
      plansBtn: "🎯 Задачи",
      changePinBtn: "🔑 Сменить ПИН",
      logoutBtn: "🔒 Выйти",
      plansHeading: "Мои задачи и цели",
      planPlaceholder: "Добавить новую задачу или цель...",
      addPlanBtn: "+ Добавить",
      noPlans: "Пока задач нет — добавь первую выше.",
      calendarHeading: "Календарь заметок и событий",
      selectedDayLabel: "Выбранная дата:",
      dayNotesHeading: "✍️ Заметки на этот день",
      calendarNotePlaceholder: "Заметка на этот день...",
      addCalendarNoteBtn: "+ Заметка",
      noCalendarNotes: "На этот день заметок пока нет.",
      happenedHeading: "🔥 Что произошло в этот день",
      happenedPlaceholder: "Что случилось или запомнилось...",
      addHappenedBtn: "+ Событие",
      noHappened: "Пока ничего не отмечено за этот день.",
      fromDiaryBadge: "Дневник",
      fromBoardBadge: "Борд",
      boardNoteEventPrefix: "Заметка на борде: ",
      boardMediaEventPrefix: "Добавлено на борд: ",
      boardSketchEvent: "Нарисован рисунок на холсте",
      weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      changePinHeading: "Смена ПИН-кода",
      oldPinPlaceholder: "Текущий ПИН-код",
      newPinPlaceholder: "Новый ПИН-код (минимум 4 символа)",
      saveNewPinBtn: "Сохранить новый ПИН",
      oldPinWrong: "Текущий ПИН-код введён неверно.",
      newPinShort: "Новый ПИН-код должен быть не короче 4 символов.",
      pinUpdated: "ПИН-код успешно обновлён!",
      newEntryHeading: "Новая запись",
      entryTitlePlaceholder: "Заголовок записи...",
      entryBodyPlaceholder: "О чём ты думаешь сегодня?...",
      saveEntryBtn: "Сохранить запись",
      noEntries: "В дневнике пока пусто. Напиши первую запись или отправь момент с борда.",
      openMomentBtn: "🖼️ Открыть момент",
      deleteBtn: "Удалить",
      momentTitle: "Момент с борда настроения",
      lightboxTitle: "Рисунок",
      editBtn: "✏️ Исправить",
      cancelBtn: "Отмена",
      momentDescPlaceholder: "Описание момента...",
      saveChangesBtn: "💾 Сохранить изменения",
      permBadge: "📱 Доступ к галерее",
      permTitle: "Разрешить доступ к фото и видео?",
      permDesc: "Сайт откроет галерею или файлы твоего устройства, чтобы ты мог добавить выбранное фото или короткое видео на борд настроения.",
      permDeny: "Не разрешать",
      permAllow: "Разрешить",
      notesPrefix: "Мысли и цитаты: ",
      photosCount: "Фото из галереи на холсте: ",
      videosCount: "Видео из галереи на холсте: ",
      audioCount: "Аудиофайлов на холсте: ",
      hasSketch: "Есть рисунок с холста.",
      storageFullErr: "Не хватает памяти браузера для такого большого файла. Попробуй файл поменьше или удали старые записи."
    },
    en: {
      navBoard: "Mood Board",
      navDiary: "Diary",
      themeLabel: "Theme",
      langLabel: "Site language",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Music",
      nightOff: "🌙 Night draft",
      nightOn: "🌙 Night: on",
      boardTitle: "Mood Board",
      boardSubtitle: "Add notes, photos, videos, and tracks, draw on the canvas, and send the moment to your diary.",
      notePlaceholder: "Write a thought, idea, or quote...",
      addNoteBtn: "✍️ + Note",
      addNoteShort: "+ Note",
      pickMedia: "Choose photo or video",
      addMediaBtn: "✨ Add to canvas",
      addShort: "✨ Add",
      drawOff: "✏️ Draw",
      drawOn: "✏️ Drawing: on",
      eraserBtn: "🧼 Eraser",
      fillBtn: "🪣 Fill",
      shapeSelectAria: "Paint shapes",
      shapeFree: "〰️ Brush",
      shapeLine: "📏 Line",
      shapeRect: "⬜ Rectangle",
      shapeCircle: "⭕ Circle",
      shapeTriangle: "🔺 Triangle",
      shapeStar: "⭐ Star",
      shapeArrow: "➡️ Arrow",
      shapeHintOn: "💡 Hint: on",
      shapeHintOff: "💡 Hint: off",
      colorTitle: "Brush color",
      colorLabel: "Color:",
      sizeTitle: "Brush & eraser size",
      sizeLabel: "Size:",
      clearDrawingBtn: "🗑️ Clear drawing",
      sendToDiaryBtn: "🚀 Send to diary",
      calendarBtn: "📅 Calendar",
      clearBoardBtn: "Clear canvas",
      pinLoginTitle: "Diary Login",
      pinLoginSubtitle: "Enter your PIN to open your entries.",
      pinCreateTitle: "Create a PIN for your diary",
      pinCreateSubtitle: "It will protect your entries every time you sign in.",
      pinPlaceholder: "Enter PIN (at least 4 characters)",
      pinConfirmPlaceholder: "Confirm PIN",
      pinOpenBtn: "Open diary",
      pinCreateBtn: "Create PIN & enter",
      pinShortErr: "PIN must be at least 4 characters long.",
      pinMismatchErr: "PINs do not match.",
      pinWrongErr: "Incorrect PIN. Try again.",
      diaryTitle: "My Diary",
      diarySubtitle: "Personal logs, board moments, and your daily targets.",
      plansBtn: "🎯 Goals",
      changePinBtn: "🔑 Change PIN",
      logoutBtn: "🔒 Lock",
      plansHeading: "My Goals & Tasks",
      planPlaceholder: "Add a new goal or task...",
      addPlanBtn: "+ Add",
      noPlans: "No goals yet — add your first one above.",
      calendarHeading: "Notes & Events Calendar",
      selectedDayLabel: "Selected date:",
      dayNotesHeading: "✍️ Notes for this day",
      calendarNotePlaceholder: "Note for this day...",
      addCalendarNoteBtn: "+ Note",
      noCalendarNotes: "No notes for this day yet.",
      happenedHeading: "🔥 What happened today",
      happenedPlaceholder: "What happened or stood out...",
      addHappenedBtn: "+ Event",
      noHappened: "Nothing logged for this day yet.",
      fromDiaryBadge: "Diary",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board note: ",
      boardMediaEventPrefix: "Added to board: ",
      boardSketchEvent: "Drew a sketch on canvas",
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      changePinHeading: "Change PIN",
      oldPinPlaceholder: "Current PIN",
      newPinPlaceholder: "New PIN (at least 4 characters)",
      saveNewPinBtn: "Save new PIN",
      oldPinWrong: "Current PIN is incorrect.",
      newPinShort: "New PIN must be at least 4 characters long.",
      pinUpdated: "PIN updated successfully!",
      newEntryHeading: "New Entry",
      entryTitlePlaceholder: "Entry title...",
      entryBodyPlaceholder: "What are you thinking about today?...",
      saveEntryBtn: "Save entry",
      noEntries: "Your diary is empty. Write your first entry or send a moment from the board.",
      openMomentBtn: "🖼️ Open moment",
      deleteBtn: "Delete",
      momentTitle: "Mood Board Moment",
      lightboxTitle: "Artwork",
      editBtn: "✏️ Edit",
      cancelBtn: "Cancel",
      momentDescPlaceholder: "Moment description...",
      saveChangesBtn: "💾 Save changes",
      permBadge: "📱 Gallery Access",
      permTitle: "Allow access to photos and videos?",
      permDesc: "The site will open your device gallery or files so you can add a selected photo or short video to the mood board.",
      permDeny: "Don't allow",
      permAllow: "Allow",
      notesPrefix: "Thoughts & quotes: ",
      photosCount: "Gallery photos on canvas: ",
      videosCount: "Gallery videos on canvas: ",
      audioCount: "Audio tracks on canvas: ",
      hasSketch: "Includes a canvas drawing.",
      storageFullErr: "Browser storage is full for a file this large. Try a smaller file or remove old entries."
    },
    uz: {
      navBoard: "Kayfiyat taxtasi",
      navDiary: "Kundalik",
      themeLabel: "Mavzu",
      langLabel: "Sayt tili",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musiqa",
      nightOff: "🌙 Tungi qoralama",
      nightOn: "🌙 Tun: yoqilgan",
      boardTitle: "Kayfiyat taxtasi",
      boardSubtitle: "Eslatma, rasm, video va trek qo'shing, xolstga chizing va lahzani kundalikka yuboring.",
      notePlaceholder: "Fikr, g'oya yoki iqtibos yozing...",
      addNoteBtn: "✍️ + Eslatma",
      addNoteShort: "+ Eslatma",
      pickMedia: "Rasm yoki video tanlash",
      addMediaBtn: "✨ Xolstga qo'shish",
      addShort: "✨ Qo'shish",
      drawOff: "✏️ Chizish",
      drawOn: "✏️ Chizish: yoqilgan",
      eraserBtn: "🧼 O'chirg'ich",
      fillBtn: "🪣 Bo'yash",
      shapeSelectAria: "Paint shakllari",
      shapeFree: "〰️ Mo'yqalam",
      shapeLine: "📏 Chiziq",
      shapeRect: "⬜ To'rtburchak",
      shapeCircle: "⭕ Doira",
      shapeTriangle: "🔺 Uchburchak",
      shapeStar: "⭐ Yulduz",
      shapeArrow: "➡️ Strelka",
      shapeHintOn: "💡 Ko'rsatma: yoq",
      shapeHintOff: "💡 Ko'rsatma: o'ch",
      colorTitle: "Mo'yqalam rangi",
      colorLabel: "Rang:",
      sizeTitle: "Mo'yqalam va o'chirg'ich qalinligi",
      sizeLabel: "Qalinlik:",
      clearDrawingBtn: "🗑️ Chizmani o'chirish",
      sendToDiaryBtn: "🚀 Kundalikka yuborish",
      calendarBtn: "📅 Taqvim",
      clearBoardBtn: "Xolstni tozalash",
      pinLoginTitle: "Kundalikka kirish",
      pinLoginSubtitle: "Yozuvlarni ochish uchun PIN-kodni kiriting.",
      pinCreateTitle: "Kundalik uchun PIN-kod yarating",
      pinCreateSubtitle: "U har safar kirishda yozuvlaringizni himoya qiladi.",
      pinPlaceholder: "PIN-kodni kiriting (kamida 4 belgi)",
      pinConfirmPlaceholder: "PIN-kodni takrorlang",
      pinOpenBtn: "Kundalikni ochish",
      pinCreateBtn: "PIN yaratish va kirish",
      pinShortErr: "PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinMismatchErr: "PIN-kodlar mos kelmadi.",
      pinWrongErr: "PIN-kod noto'g'ri. Qayta urinib ko'ring.",
      diaryTitle: "Mening kundaligim",
      diarySubtitle: "Shaxsiy yozuvlar, taxtadagi lahzalar va maqsadlaringiz.",
      plansBtn: "🎯 Maqsadlar",
      changePinBtn: "🔑 PIN-ni o'zgartirish",
      logoutBtn: "🔒 Chiqish",
      plansHeading: "Mening maqsadlarim",
      planPlaceholder: "Yangi vazifa yoki maqsad qo'shish...",
      addPlanBtn: "+ Qo'shish",
      noPlans: "Hali vazifalar yo'q — birinchisini yuqorida qo'shing.",
      calendarHeading: "Eslatmalar va voqealar taqvimi",
      selectedDayLabel: "Tanlangan sana:",
      dayNotesHeading: "✍️ Shu kun uchun eslatmalar",
      calendarNotePlaceholder: "Shu kun uchun eslatma...",
      addCalendarNoteBtn: "+ Eslatma",
      noCalendarNotes: "Bu kun uchun hali eslatmalar yo'q.",
      happenedHeading: "🔥 Bugun nima bo'ldi",
      happenedPlaceholder: "Nima sodir bo'ldi yoki esda qoldi...",
      addHappenedBtn: "+ Voqea",
      noHappened: "Bu kun uchun hali hech narsa belgilanmagan.",
      fromDiaryBadge: "Kundalik",
      fromBoardBadge: "Taxta",
      boardNoteEventPrefix: "Taxtadagi eslatma: ",
      boardMediaEventPrefix: "Taxtaga qo'shildi: ",
      boardSketchEvent: "Xolstga rasm chizildi",
      weekdays: ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"],
      changePinHeading: "PIN-kodni o'zgartirish",
      oldPinPlaceholder: "Joriy PIN-kod",
      newPinPlaceholder: "Yangi PIN-kod (kamida 4 belgi)",
      saveNewPinBtn: "Yangi PIN-ni saqlash",
      oldPinWrong: "Joriy PIN-kod noto'g'ri.",
      newPinShort: "Yangi PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinUpdated: "PIN-kod muvaffaqiyatli yangilandi!",
      newEntryHeading: "Yangi yozuv",
      entryTitlePlaceholder: "Yozuv sarlavhasi...",
      entryBodyPlaceholder: "Bugun nimalar haqida o'ylayapsiz?...",
      saveEntryBtn: "Yozuvni saqlash",
      noEntries: "Kundalik hozircha bo'sh. Birinchi yozuvni yozing yoki taxtadan lahza yuboring.",
      openMomentBtn: "🖼️ Lahzani ochish",
      deleteBtn: "O'chirish",
      momentTitle: "Kayfiyat taxtasidagi lahza",
      lightboxTitle: "Rasm",
      editBtn: "✏️ Tahrirlash",
      cancelBtn: "Bekor qilish",
      momentDescPlaceholder: "Lahza tavsifi...",
      saveChangesBtn: "💾 O'zgarishlarni saqlash",
      permBadge: "📱 Galereyaga ruxsat",
      permTitle: "Foto va videolarga ruxsat berasizmi?",
      permDesc: "Sayt qurilmadagi galereya yoki fayllarni ochib, tanlangan rasm yoki qisqa videoni taxtaga qo'shadi.",
      permDeny: "Ruxsat bermaslik",
      permAllow: "Ruxsat berish",
      notesPrefix: "Fikrlar va iqtiboslar: ",
      photosCount: "Xolstdagi galereya rasmlari: ",
      videosCount: "Xolstdagi galereya videolari: ",
      audioCount: "Xolstdagi audiofayllar: ",
      hasSketch: "Xolstdan chizma mavjud.",
      storageFullErr: "Bunday katta fayl uchun brauzer xotirasi yetarli emas. Kichikroq fayl tanlang yoki eski yozuvlarni o'chiring."
    },
    zh: {
      navBoard: "心情板",
      navDiary: "日记",
      themeLabel: "主题风格",
      langLabel: "网站语言",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 音乐",
      nightOff: "🌙 夜间草稿",
      nightOn: "🌙 夜间：开启",
      boardTitle: "心情板",
      boardSubtitle: "添加笔记、照片、视频和音轨，在画布上涂鸦，并将当下瞬间发送到日记。",
      notePlaceholder: "写下一句话、想法或灵感...",
      addNoteBtn: "✍️ + 笔记",
      addNoteShort: "+ 笔记",
      pickMedia: "选择照片或视频",
      addMediaBtn: "✨ 添加到画布",
      addShort: "✨ 添加",
      drawOff: "✏️ 画笔",
      drawOn: "✏️ 画笔：开启",
      eraserBtn: "🧼 橡皮擦",
      fillBtn: "🪣 填充",
      shapeSelectAria: "画图形状",
      shapeFree: "〰️ 画笔",
      shapeLine: "📏 直线",
      shapeRect: "⬜ 矩形",
      shapeCircle: "⭕ 圆形",
      shapeTriangle: "🔺 三角形",
      shapeStar: "⭐ 星形",
      shapeArrow: "➡️ 箭头",
      shapeHintOn: "💡 辅助线：开",
      shapeHintOff: "💡 辅助线：关",
      colorTitle: "画笔颜色",
      colorLabel: "颜色：",
      sizeTitle: "画笔和橡皮大小",
      sizeLabel: "粗细：",
      clearDrawingBtn: "🗑️ 清除涂鸦",
      sendToDiaryBtn: "🚀 发送到日记",
      calendarBtn: "📅 日历",
      clearBoardBtn: "清空画布",
      pinLoginTitle: "登录个人日记",
      pinLoginSubtitle: "输入 PIN 码以打开你的日记。",
      pinCreateTitle: "为你的日记创建 PIN 码",
      pinCreateSubtitle: "每次登录时都会保护你的内容。",
      pinPlaceholder: "输入 PIN 码（至少 4 位）",
      pinConfirmPlaceholder: "再次输入 PIN 码",
      pinOpenBtn: "打开日记",
      pinCreateBtn: "创建 PIN 并进入",
      pinShortErr: "PIN 码至少需要 4 个字符。",
      pinMismatchErr: "两次输入的 PIN 码不一致。",
      pinWrongErr: "PIN 码错误，请重试。",
      diaryTitle: "我的日记",
      diarySubtitle: "个人记录、心情板瞬间和你的目标。",
      plansBtn: "🎯 目标",
      changePinBtn: "🔑 修改 PIN",
      logoutBtn: "🔒 锁定",
      plansHeading: "我的目标与任务",
      planPlaceholder: "添加新目标或任务...",
      addPlanBtn: "+ 添加",
      noPlans: "还没有目标，在上方添加第一条吧。",
      calendarHeading: "便签与大事记日历",
      selectedDayLabel: "已选日期：",
      dayNotesHeading: "✍️ 当天便签",
      calendarNotePlaceholder: "添加这一天的便签...",
      addCalendarNoteBtn: "+ 便签",
      noCalendarNotes: "这一天还没有便签。",
      happenedHeading: "🔥 这一天发生了什么",
      happenedPlaceholder: "记录今天发生的事或难忘瞬间...",
      addHappenedBtn: "+ 事件",
      noHappened: "这一天还没有记录事件。",
      fromDiaryBadge: "日记",
      fromBoardBadge: "心情板",
      boardNoteEventPrefix: "心情板便签：",
      boardMediaEventPrefix: "已添加到心情板：",
      boardSketchEvent: "在画布上画了草图",
      weekdays: ["一", "二", "三", "四", "五", "六", "日"],
      changePinHeading: "修改 PIN 码",
      oldPinPlaceholder: "当前 PIN 码",
      newPinPlaceholder: "新 PIN 码（至少 4 位）",
      saveNewPinBtn: "保存新 PIN 码",
      oldPinWrong: "当前 PIN 码不正确。",
      newPinShort: "新 PIN 码至少需要 4 个字符。",
      pinUpdated: "PIN 码已更新！",
      newEntryHeading: "新日记",
      entryTitlePlaceholder: "日记标题...",
      entryBodyPlaceholder: "今天在想什么？...",
      saveEntryBtn: "保存日记",
      noEntries: "日记里还没有内容。写下第一篇日记，或从心情板发送一个瞬间。",
      openMomentBtn: "🖼️ 查看瞬间",
      deleteBtn: "删除",
      momentTitle: "心情板瞬间",
      lightboxTitle: "图片",
      editBtn: "✏️ 编辑",
      cancelBtn: "取消",
      momentDescPlaceholder: "瞬间描述...",
      saveChangesBtn: "💾 保存修改",
      permBadge: "📱 图库访问",
      permTitle: "允许访问照片和视频吗？",
      permDesc: "网站将打开设备图库或文件，方便你将照片或短视频添加到心情板。",
      permDeny: "不允许",
      permAllow: "允许",
      notesPrefix: "想法与摘录：",
      photosCount: "画布上的照片数量：",
      videosCount: "画布上的视频数量：",
      audioCount: "画布上的音频数量：",
      hasSketch: "包含画布涂鸦。",
      storageFullErr: "浏览器存储空间不足，无法保存这么大的文件。请换小一点的文件或删除旧记录。"
    },
    ko: {
      navBoard: "무드 보드",
      navDiary: "일기",
      themeLabel: "테마",
      langLabel: "사이트 언어",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 음악",
      nightOff: "🌙 야간 초안",
      nightOn: "🌙 야간: 켜짐",
      boardTitle: "무드 보드",
      boardSubtitle: "메모, 사진, 동영상, 트랙을 추가하고 캔버스에 그림을 그린 뒤 일기로 보내세요.",
      notePlaceholder: "생각이나 아이디어를 적어보세요...",
      addNoteBtn: "✍️ + 메모",
      addNoteShort: "+ 메모",
      pickMedia: "사진 또는 동영상 선택",
      addMediaBtn: "✨ 캔버스에 추가",
      addShort: "✨ 추가",
      drawOff: "✏️ 그리기",
      drawOn: "✏️ 그리기: 켜짐",
      eraserBtn: "🧼 지우개",
      fillBtn: "🪣 채우기",
      shapeSelectAria: "그림판 도형",
      shapeFree: "〰️ 브러시",
      shapeLine: "📏 직선",
      shapeRect: "⬜ 사각형",
      shapeCircle: "⭕ 원",
      shapeTriangle: "🔺 삼각형",
      shapeStar: "⭐ 별",
      shapeArrow: "➡️ 화살표",
      shapeHintOn: "💡 안내선: 켜짐",
      shapeHintOff: "💡 안내선: 꺼짐",
      colorTitle: "브러시 색상",
      colorLabel: "색상:",
      sizeTitle: "브러시 및 지우개 크기",
      sizeLabel: "크기:",
      clearDrawingBtn: "🗑️ 그림 지우기",
      sendToDiaryBtn: "🚀 일기로 보내기",
      calendarBtn: "📅 캘린더",
      clearBoardBtn: "캔버스 비우기",
      pinLoginTitle: "일기장 로그인",
      pinLoginSubtitle: "기록을 열려면 PIN 번호를 입력하세요.",
      pinCreateTitle: "일기장 PIN 번호 만들기",
      pinCreateSubtitle: "로그인할 때마다 기록을 안전하게 보호합니다.",
      pinPlaceholder: "PIN 입력 (4자 이상)",
      pinConfirmPlaceholder: "PIN 다시 입력",
      pinOpenBtn: "일기장 열기",
      pinCreateBtn: "PIN 만들고 들어가기",
      pinShortErr: "PIN은 4자 이상이어야 합니다.",
      pinMismatchErr: "PIN이 일치하지 않습니다.",
      pinWrongErr: "잘못된 PIN입니다. 다시 시도하세요.",
      diaryTitle: "내 일기",
      diarySubtitle: "개인 기록, 보드 순간, 그리고 오늘의 목표.",
      plansBtn: "🎯 목표",
      changePinBtn: "🔑 PIN 변경",
      logoutBtn: "🔒 잠금",
      plansHeading: "내 목표 및 할 일",
      planPlaceholder: "새 목표나 할 일 추가...",
      addPlanBtn: "+ 추가",
      noPlans: "아직 목표가 없습니다. 위에서 첫 목표를 추가하세요.",
      calendarHeading: "메모 및 하루 기록 캘린더",
      selectedDayLabel: "선택한 날짜:",
      dayNotesHeading: "✍️ 이 날의 메모",
      calendarNotePlaceholder: "이 날의 메모...",
      addCalendarNoteBtn: "+ 메모",
      noCalendarNotes: "이 날의 메모가 아직 없습니다.",
      happenedHeading: "🔥 이 날 있었던 일",
      happenedPlaceholder: "있었던 일이나 기억할 점...",
      addHappenedBtn: "+ 기록",
      noHappened: "이 날 기록된 일이 아직 없습니다.",
      fromDiaryBadge: "일기",
      fromBoardBadge: "보드",
      boardNoteEventPrefix: "보드 메모: ",
      boardMediaEventPrefix: "보드에 추가됨: ",
      boardSketchEvent: "캔버스에 그림을 그림",
      weekdays: ["월", "화", "수", "목", "금", "토", "일"],
      changePinHeading: "PIN 번호 변경",
      oldPinPlaceholder: "현재 PIN",
      newPinPlaceholder: "새 PIN (4자 이상)",
      saveNewPinBtn: "새 PIN 저장",
      oldPinWrong: "현재 PIN이 올바르지 않습니다.",
      newPinShort: "새 PIN은 4자 이상이어야 합니다.",
      pinUpdated: "PIN이 업데이트되었습니다!",
      newEntryHeading: "새 일기",
      entryTitlePlaceholder: "제목...",
      entryBodyPlaceholder: "오늘 어떤 생각이 드나요?...",
      saveEntryBtn: "일기 저장",
      noEntries: "일기가 비어 있습니다. 첫 일기를 쓰거나 보드에서 순간을 보내세요.",
      openMomentBtn: "🖼️ 순간 보기",
      deleteBtn: "삭제",
      momentTitle: "무드 보드 순간",
      lightboxTitle: "그림",
      editBtn: "✏️ 수정",
      cancelBtn: "취소",
      momentDescPlaceholder: "순간 설명...",
      saveChangesBtn: "💾 변경사항 저장",
      permBadge: "📱 갤러리 접근",
      permTitle: "사진 및 동영상 접근을 허용할까요?",
      permDesc: "무드 보드에 사진이나 짧은 동영상을 추가할 수 있도록 기기 갤러리 또는 파일을 엽니다.",
      permDeny: "허용 안 함",
      permAllow: "허용",
      notesPrefix: "생각과 문구: ",
      photosCount: "캔버스 사진 수: ",
      videosCount: "캔버스 동영상 수: ",
      audioCount: "캔버스 오디오 수: ",
      hasSketch: "캔버스 그림이 포함되어 있습니다.",
      storageFullErr: "파일이 너무 커서 브라우저 저장 공간이 부족합니다. 더 작은 파일을 선택하거나 오래된 기록을 삭제하세요."
    },
    de: {
      navBoard: "Moodboard",
      navDiary: "Tagebuch",
      themeLabel: "Design",
      langLabel: "Sprache",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Musik",
      nightOff: "🌙 Nachtentwurf",
      nightOn: "🌙 Nacht: an",
      boardTitle: "Moodboard",
      boardSubtitle: "Füge Notizen, Fotos, Videos und Tracks hinzu, male auf der Leinwand und sende den Moment ins Tagebuch.",
      notePlaceholder: "Schreibe einen Gedanken, eine Idee oder ein Zitat...",
      addNoteBtn: "✍️ + Notiz",
      addNoteShort: "+ Notiz",
      pickMedia: "Foto oder Video wählen",
      addMediaBtn: "✨ Zur Leinwand hinzufügen",
      addShort: "✨ Hinzufügen",
      drawOff: "✏️ Zeichnen",
      drawOn: "✏️ Zeichnen: an",
      eraserBtn: "🧼 Radierer",
      fillBtn: "🪣 Füllen",
      shapeSelectAria: "Paint-Formen",
      shapeFree: "〰️ Pinsel",
      shapeLine: "📏 Linie",
      shapeRect: "⬜ Rechteck",
      shapeCircle: "⭕ Kreis",
      shapeTriangle: "🔺 Dreieck",
      shapeStar: "⭐ Stern",
      shapeArrow: "➡️ Pfeil",
      shapeHintOn: "💡 Hilfe: an",
      shapeHintOff: "💡 Hilfe: aus",
      colorTitle: "Pinselfarbe",
      colorLabel: "Farbe:",
      sizeTitle: "Pinsel- und Radiergröße",
      sizeLabel: "Größe:",
      clearDrawingBtn: "🗑️ Zeichnung löschen",
      sendToDiaryBtn: "🚀 Ans Tagebuch senden",
      calendarBtn: "📅 Kalender",
      clearBoardBtn: "Leinwand leeren",
      pinLoginTitle: "Tagebuch-Login",
      pinLoginSubtitle: "Gib deinen PIN ein, um deine Einträge zu öffnen.",
      pinCreateTitle: "PIN für dein Tagebuch erstellen",
      pinCreateSubtitle: "Schützt deine Einträge bei jedem Login.",
      pinPlaceholder: "PIN eingeben (mind. 4 Zeichen)",
      pinConfirmPlaceholder: "PIN wiederholen",
      pinOpenBtn: "Tagebuch öffnen",
      pinCreateBtn: "PIN erstellen & öffnen",
      pinShortErr: "Der PIN muss mindestens 4 Zeichen lang sein.",
      pinMismatchErr: "Die PINs stimmen nicht überein.",
      pinWrongErr: "Falscher PIN. Bitte versuche es erneut.",
      diaryTitle: "Mein Tagebuch",
      diarySubtitle: "Persönliche Einträge, Board-Momente und deine Ziele.",
      plansBtn: "🎯 Ziele",
      changePinBtn: "🔑 PIN ändern",
      logoutBtn: "🔒 Sperren",
      plansHeading: "Meine Ziele & Aufgaben",
      planPlaceholder: "Neues Ziel oder Aufgabe hinzufügen...",
      addPlanBtn: "+ Hinzufügen",
      noPlans: "Noch keine Ziele — füge oben das erste hinzu.",
      calendarHeading: "Notiz- & Ereigniskalender",
      selectedDayLabel: "Ausgewähltes Datum:",
      dayNotesHeading: "✍️ Notizen für diesen Tag",
      calendarNotePlaceholder: "Notiz für diesen Tag...",
      addCalendarNoteBtn: "+ Notiz",
      noCalendarNotes: "Noch keine Notizen für diesen Tag.",
      happenedHeading: "🔥 Was an diesem Tag geschah",
      happenedPlaceholder: "Was ist passiert oder geblieben...",
      addHappenedBtn: "+ Ereignis",
      noHappened: "Für diesen Tag ist noch nichts eingetragen.",
      fromDiaryBadge: "Tagebuch",
      fromBoardBadge: "Board",
      boardNoteEventPrefix: "Board-Notiz: ",
      boardMediaEventPrefix: "Zum Board hinzugefügt: ",
      boardSketchEvent: "Skizze auf Leinwand gezeichnet",
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      changePinHeading: "PIN ändern",
      oldPinPlaceholder: "Aktueller PIN",
      newPinPlaceholder: "Neuer PIN (mind. 4 Zeichen)",
      saveNewPinBtn: "Neuen PIN speichern",
      oldPinWrong: "Der aktuelle PIN ist falsch.",
      newPinShort: "Der neue PIN muss mindestens 4 Zeichen lang sein.",
      pinUpdated: "PIN erfolgreich aktualisiert!",
      newEntryHeading: "Neuer Eintrag",
      entryTitlePlaceholder: "Titel des Eintrags...",
      entryBodyPlaceholder: "Worüber denkst du heute nach?...",
      saveEntryBtn: "Eintrag speichern",
      noEntries: "Dein Tagebuch ist noch leer. Schreibe den ersten Eintrag oder sende einen Moment vom Board.",
      openMomentBtn: "🖼️ Moment öffnen",
      deleteBtn: "Löschen",
      momentTitle: "Moodboard-Moment",
      lightboxTitle: "Bild",
      editBtn: "✏️ Bearbeiten",
      cancelBtn: "Abbrechen",
      momentDescPlaceholder: "Beschreibung des Moments...",
      saveChangesBtn: "💾 Änderungen speichern",
      permBadge: "📱 Galeriezugriff",
      permTitle: "Zugriff auf Fotos und Videos erlauben?",
      permDesc: "Die Website öffnet Galerie oder Dateien deines Geräts, um Fotos oder kurze Videos hinzuzufügen.",
      permDeny: "Nicht erlauben",
      permAllow: "Erlauben",
      notesPrefix: "Gedanken & Zitate: ",
      photosCount: "Galeriefotos auf der Leinwand: ",
      videosCount: "Galerievideos auf der Leinwand: ",
      audioCount: "Audiodateien auf der Leinwand: ",
      hasSketch: "Enthält eine Leinwandzeichnung.",
      storageFullErr: "Der Browserspeicher reicht für eine so große Datei nicht aus. Wähle eine kleinere Datei oder lösche alte Einträge."
    },
    es: {
      navBoard: "Tablero de ánimo",
      navDiary: "Diario",
      themeLabel: "Tema",
      langLabel: "Idioma del sitio",
      themeCyber: "⚡ Cyber Neon",
      themeRacing: "🏎️ Racing Red",
      themeForest: "🌲 Forest & Wood",
      themeOcean: "🌊 Deep Ocean",
      themeGraphite: "🪨 Graphite Steel",
      musicBtn: "🎵 Música",
      nightOff: "🌙 Borrador nocturno",
      nightOn: "🌙 Noche: activada",
      boardTitle: "Tablero de ánimo",
      boardSubtitle: "Añade notas, fotos, videos y pistas, dibuja en el lienzo y envía el momento al diario.",
      notePlaceholder: "Escribe un pensamiento, idea o cita...",
      addNoteBtn: "✍️ + Nota",
      addNoteShort: "+ Nota",
      pickMedia: "Elegir foto o video",
      addMediaBtn: "✨ Añadir al lienzo",
      addShort: "✨ Añadir",
      drawOff: "✏️ Dibujar",
      drawOn: "✏️ Dibujando: activado",
      eraserBtn: "🧼 Borrador",
      fillBtn: "🪣 Rellenar",
      shapeSelectAria: "Formas de Paint",
      shapeFree: "〰️ Pincel",
      shapeLine: "📏 Línea",
      shapeRect: "⬜ Rectángulo",
      shapeCircle: "⭕ Círculo",
      shapeTriangle: "🔺 Triángulo",
      shapeStar: "⭐ Estrella",
      shapeArrow: "➡️ Flecha",
      shapeHintOn: "💡 Guía: on",
      shapeHintOff: "💡 Guía: off",
      colorTitle: "Color del pincel",
      colorLabel: "Color:",
      sizeTitle: "Tamaño de pincel y borrador",
      sizeLabel: "Tamaño:",
      clearDrawingBtn: "🗑️ Borrar dibujo",
      sendToDiaryBtn: "🚀 Enviar al diario",
      calendarBtn: "📅 Calendario",
      clearBoardBtn: "Limpiar lienzo",
      pinLoginTitle: "Acceso al diario",
      pinLoginSubtitle: "Introduce tu PIN para abrir tus entradas.",
      pinCreateTitle: "Crea un PIN para tu diario",
      pinCreateSubtitle: "Protegerá tus entradas cada vez que entres.",
      pinPlaceholder: "Introduce el PIN (mín. 4 caracteres)",
      pinConfirmPlaceholder: "Repite el PIN",
      pinOpenBtn: "Abrir diario",
      pinCreateBtn: "Crear PIN y entrar",
      pinShortErr: "El PIN debe tener al menos 4 caracteres.",
      pinMismatchErr: "Los PIN no coinciden.",
      pinWrongErr: "PIN incorrecto. Inténtalo de nuevo.",
      diaryTitle: "Mi diario",
      diarySubtitle: "Notas personales, momentos del tablero y tus metas.",
      plansBtn: "🎯 Metas",
      changePinBtn: "🔑 Cambiar PIN",
      logoutBtn: "🔒 Bloquear",
      plansHeading: "Mis metas y tareas",
      planPlaceholder: "Añadir una nueva meta o tarea...",
      addPlanBtn: "+ Añadir",
      noPlans: "Aún no hay metas — añade la primera arriba.",
      calendarHeading: "Calendario de notas y sucesos",
      selectedDayLabel: "Fecha seleccionada:",
      dayNotesHeading: "✍️ Notas de este día",
      calendarNotePlaceholder: "Nota para este día...",
      addCalendarNoteBtn: "+ Nota",
      noCalendarNotes: "Aún no hay notas para este día.",
      happenedHeading: "🔥 Qué pasó este día",
      happenedPlaceholder: "Qué ocurrió o se quedó en la memoria...",
      addHappenedBtn: "+ Suceso",
      noHappened: "Aún no hay nada anotado para este día.",
      fromDiaryBadge: "Diario",
      fromBoardBadge: "Tablero",
      boardNoteEventPrefix: "Nota en tablero: ",
      boardMediaEventPrefix: "Añadido al tablero: ",
      boardSketchEvent: "Boceto dibujado en el lienzo",
      weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      changePinHeading: "Cambiar PIN",
      oldPinPlaceholder: "PIN actual",
      newPinPlaceholder: "Nuevo PIN (mín. 4 caracteres)",
      saveNewPinBtn: "Guardar nuevo PIN",
      oldPinWrong: "El PIN actual es incorrecto.",
      newPinShort: "El nuevo PIN debe tener al menos 4 caracteres.",
      pinUpdated: "¡PIN actualizado correctamente!",
      newEntryHeading: "Nueva entrada",
      entryTitlePlaceholder: "Título de la entrada...",
      entryBodyPlaceholder: "¿En qué piensas hoy?...",
      saveEntryBtn: "Guardar entrada",
      noEntries: "Tu diario está vacío. Escribe tu primera entrada o envía un momento desde el tablero.",
      openMomentBtn: "🖼️ Abrir momento",
      deleteBtn: "Eliminar",
      momentTitle: "Momento del tablero",
      lightboxTitle: "Imagen",
      editBtn: "✏️ Editar",
      cancelBtn: "Cancelar",
      momentDescPlaceholder: "Descripción del momento...",
      saveChangesBtn: "💾 Guardar cambios",
      permBadge: "📱 Acceso a galería",
      permTitle: "¿Permitir acceso a fotos y videos?",
      permDesc: "El sitio abrirá la galería o archivos de tu dispositivo para añadir fotos o videos cortos.",
      permDeny: "No permitir",
      permAllow: "Permitir",
      notesPrefix: "Pensamientos y citas: ",
      photosCount: "Fotos de galería en el lienzo: ",
      videosCount: "Videos de galería en el lienzo: ",
      audioCount: "Archivos de audio en el lienzo: ",
      hasSketch: "Incluye un dibujo del lienzo.",
      storageFullErr: "No hay suficiente memoria en el navegador para un archivo tan grande. Prueba con uno más pequeño o borra entradas antiguas."
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.ru[key] || key;
  }

  function getLocale() {
    const localeMap = {
      ru: "ru-RU",
      en: "en-US",
      uz: "uz-UZ",
      zh: "zh-CN",
      ko: "ko-KR",
      de: "de-DE",
      es: "es-ES"
    };
    return localeMap[currentLang] || "ru-RU";
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (err) {
      alert(t("storageFullErr"));
      return false;
    }
  }

  function formatDateKey(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatFullDateLabel(dateKey) {
    const parts = (dateKey || "").split("-");
    if (parts.length !== 3) return dateKey || "";
    const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dObj.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function formatNowDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return dateStr + " · " + timeStr;
  }

  function parseEntryDateKey(createdAtStr) {
    if (!createdAtStr || typeof createdAtStr !== "string") return "";
    const isoMatch = createdAtStr.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (isoMatch) {
      return isoMatch[1] + "-" + isoMatch[2].padStart(2, "0") + "-" + isoMatch[3].padStart(2, "0");
    }
    const datePart = createdAtStr.trim().split(/\s+/)[0];
    const dotMatch = datePart.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (dotMatch) {
      return dotMatch[3] + "-" + dotMatch[2].padStart(2, "0") + "-" + dotMatch[1].padStart(2, "0");
    }
    const slashMatch = datePart.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (slashMatch) {
      return slashMatch[3] + "-" + slashMatch[1].padStart(2, "0") + "-" + slashMatch[2].padStart(2, "0");
    }
    return "";
  }

  const todayObj = new Date();
  let viewYear = todayObj.getFullYear();
  let viewMonth = todayObj.getMonth();
  let selectedDateKey = formatDateKey(todayObj);

  function syncSelectedDateToNow() {
    const now = new Date();
    selectedDateKey = formatDateKey(now);
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    updateAutoDateBadges();
  }

  function updateAutoDateBadges() {
    const nowText = "📅 " + formatNowDateTime();
    const selText = "📅 " + formatFullDateLabel(selectedDateKey);

    const boardBadge = document.getElementById("boardAutoDateBadge");
    if (boardBadge) boardBadge.textContent = nowText + " (" + selText.replace(/^📅\s*/, "") + ")";

    const diaryBadge = document.getElementById("diaryAutoDateBadge");
    if (diaryBadge) diaryBadge.textContent = nowText;

    const entryBadge = document.getElementById("newEntryAutoDate");
    if (entryBadge) entryBadge.textContent = nowText;
  }

  function loadCalendarNotes() {
    try {
      return JSON.parse(localStorage.getItem(CALENDAR_NOTES_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveCalendarNotes(map) {
    return safeSetStorage(CALENDAR_NOTES_KEY, JSON.stringify(map));
  }

  function loadHappenedMap() {
    try {
      return JSON.parse(localStorage.getItem(HAPPENED_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function saveHappenedMap(map) {
    return safeSetStorage(HAPPENED_KEY, JSON.stringify(map));
  }

  function recordHappenedEvent(dayKey, text, sourceTag) {
    if (!dayKey || !text) return;
    const map = loadHappenedMap();
    if (!Array.isArray(map[dayKey])) {
      map[dayKey] = [];
    }
    const entryObj = { text: text, source: sourceTag || "manual" };
    const exists = map[dayKey].some(function (item) {
      const existingText = typeof item === "string" ? item : (item && item.text) || "";
      return existingText === text;
    });
    if (!exists) {
      map[dayKey].unshift(entryObj);
      saveHappenedMap(map);
    }
  }

  function normalizeCalendarNote(item) {
    if (typeof item === "string") {
      return { text: item, done: false };
    }
    return {
      text: item && item.text ? item.text : "",
      done: Boolean(item && item.done)
    };
  }

  function renderHappenedList(listEl, dayKey) {
    if (!listEl) return;
    listEl.innerHTML = "";

    const happenedMap = loadHappenedMap();
    const rawList = Array.isArray(happenedMap[dayKey]) ? happenedMap[dayKey] : [];

    const allEntries = loadEntries();
    const autoEntries = allEntries.filter(function (entry) {
      const eKey = entry.date_key || parseEntryDateKey(entry.created_at);
      return eKey === dayKey;
    });

    if (!rawList.length && !autoEntries.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noHappened");
      listEl.appendChild(emptyLi);
      return;
    }

    autoEntries.forEach(function (entry) {
      const li = document.createElement("li");
      li.className = "plan-item happened-auto-item";

      const span = document.createElement("span");
      span.className = "plan-text";
      const summary = entry.title + (entry.content ? " — " + entry.content.split("\n")[0] : "");
      span.textContent = summary;

      const badge = document.createElement("span");
      badge.className = "happened-badge";
      badge.textContent = t("fromDiaryBadge");

      li.append(span, badge);
      listEl.appendChild(li);
    });

    rawList.forEach(function (itemObj, idx) {
      const isObj = typeof itemObj === "object" && itemObj !== null;
      const text = isObj ? itemObj.text || "" : String(itemObj || "");
      const source = isObj ? itemObj.source || "manual" : "manual";

      const li = document.createElement("li");
      li.className = "plan-item" + (source === "board" ? " happened-auto-item" : "");

      const span = document.createElement("span");
      span.className = "plan-text";
      span.textContent = text;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        const updated = loadHappenedMap();
        if (Array.isArray(updated[dayKey])) {
          updated[dayKey].splice(idx, 1);
          if (!updated[dayKey].length) {
            delete updated[dayKey];
          }
          saveHappenedMap(updated);
          renderAllCalendars();
        }
      });

      if (source === "board") {
        const badge = document.createElement("span");
        badge.className = "happened-badge";
        badge.textContent = t("fromBoardBadge");
        li.append(span, badge, delBtn);
      } else {
        li.append(span, delBtn);
      }

      listEl.appendChild(li);
    });
  }

  function renderCalendarInstance(ids) {
    const monthLabelEl = document.getElementById(ids.monthLabel);
    const weekdaysEl = document.getElementById(ids.weekdays);
    const gridEl = document.getElementById(ids.grid);
    const selectedDateEl = document.getElementById(ids.selectedDate);
    const notesListEl = document.getElementById(ids.notesList);
    const happenedListEl = document.getElementById(ids.happenedList);

    if (!monthLabelEl || !weekdaysEl || !gridEl || !selectedDateEl || !notesListEl) return;

    const locale = getLocale();
    const monthDate = new Date(viewYear, viewMonth, 1);
    const monthName = monthDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
    monthLabelEl.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    selectedDateEl.textContent = formatFullDateLabel(selectedDateKey);

    weekdaysEl.innerHTML = "";
    const daysShort = t("weekdays");
    daysShort.forEach(function (wd) {
      const el = document.createElement("div");
      el.className = "calendar-weekday";
      el.textContent = wd;
      weekdaysEl.appendChild(el);
    });

    const notesMap = loadCalendarNotes();
    const happenedMap = loadHappenedMap();
    const entryDateSet = new Set(
      loadEntries()
        .map(function (en) { return en.date_key || parseEntryDateKey(en.created_at); })
        .filter(Boolean)
    );
    const todayKey = formatDateKey(new Date());

    function hasActivityOnDay(key) {
      const hasNote = Array.isArray(notesMap[key]) && notesMap[key].length > 0;
      const hasManualHappened = Array.isArray(happenedMap[key]) && happenedMap[key].length > 0;
      return hasNote || hasManualHappened || entryDateSet.has(key);
    }

    gridEl.innerHTML = "";
    const firstDayIndex = (monthDate.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = prevMonthDays - i;
      const prevDate = new Date(viewYear, viewMonth - 1, dayNum);
      const key = formatDateKey(prevDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(dayNum);
      btn.addEventListener("click", function () {
        viewYear = prevDate.getFullYear();
        viewMonth = prevDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(viewYear, viewMonth, d);
      const key = formatDateKey(currentDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn";
      if (key === todayKey) btn.classList.add("today-day");
      if (key === selectedDateKey) btn.classList.add("selected-day");

      const numSpan = document.createElement("span");
      numSpan.textContent = String(d);
      btn.appendChild(numSpan);

      if (hasActivityOnDay(key)) {
        const dot = document.createElement("span");
        dot.className = "calendar-dot";
        btn.appendChild(dot);
      }

      btn.addEventListener("click", function () {
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    const totalCells = gridEl.children.length;
    const trailingCells = (7 - (totalCells % 7)) % 7;
    for (let n = 1; n <= trailingCells; n++) {
      const nextDate = new Date(viewYear, viewMonth + 1, n);
      const key = formatDateKey(nextDate);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day-btn muted-day";
      btn.textContent = String(n);
      btn.addEventListener("click", function () {
        viewYear = nextDate.getFullYear();
        viewMonth = nextDate.getMonth();
        selectedDateKey = key;
        updateAutoDateBadges();
        renderAllCalendars();
      });
      gridEl.appendChild(btn);
    }

    notesListEl.innerHTML = "";
    const rawDayNotes = Array.isArray(notesMap[selectedDateKey]) ? notesMap[selectedDateKey] : [];
    if (!rawDayNotes.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "subtitle";
      emptyLi.textContent = t("noCalendarNotes");
      notesListEl.appendChild(emptyLi);
    } else {
      rawDayNotes.forEach(function (rawItem, idx) {
        const noteObj = normalizeCalendarNote(rawItem);
        const li = document.createElement("li");
        li.className = "plan-item";

        const span = document.createElement("span");
        span.className = "plan-text" + (noteObj.done ? " crossed" : "");
        span.textContent = noteObj.text;
        span.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey]) && updatedMap[selectedDateKey][idx] !== undefined) {
            const item = normalizeCalendarNote(updatedMap[selectedDateKey][idx]);
            item.done = !item.done;
            updatedMap[selectedDateKey][idx] = item;
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "secondary-btn tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function () {
          const updatedMap = loadCalendarNotes();
          if (Array.isArray(updatedMap[selectedDateKey])) {
            updatedMap[selectedDateKey].splice(idx, 1);
            if (!updatedMap[selectedDateKey].length) {
              delete updatedMap[selectedDateKey];
            }
            saveCalendarNotes(updatedMap);
            renderAllCalendars();
          }
        });

        li.append(span, delBtn);
        notesListEl.appendChild(li);
      });
    }

    renderHappenedList(happenedListEl, selectedDateKey);
  }

  function renderAllCalendars() {
    updateAutoDateBadges();
    renderCalendarInstance({
      monthLabel: "boardCalendarMonthLabel",
      weekdays: "boardCalendarWeekdays",
      grid: "boardCalendarGrid",
      selectedDate: "boardSelectedDateLabel",
      notesList: "boardCalendarNotesList",
      happenedList: "boardHappenedList"
    });
    renderCalendarInstance({
      monthLabel: "calendarMonthLabel",
      weekdays: "calendarWeekdays",
      grid: "calendarGrid",
      selectedDate: "selectedDateLabel",
      notesList: "calendarNotesList",
      happenedList: "diaryHappenedList"
    });
  }

  function bindCalendarControls(prevId, nextId, noteFormId, noteInputId, happenedFormId, happenedInputId) {
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const noteFormEl = document.getElementById(noteFormId);
    const happenedFormEl = document.getElementById(happenedFormId);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        renderAllCalendars();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        renderAllCalendars();
      });
    }

    if (noteFormEl) {
      noteFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(noteInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadCalendarNotes();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, done: false });
        if (saveCalendarNotes(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }

    if (happenedFormEl) {
      happenedFormEl.addEventListener("submit", function (e) {
        e.preventDefault();
        const inp = document.getElementById(happenedInputId);
        if (!inp) return;
        const text = inp.value.trim();
        if (!text) return;

        const map = loadHappenedMap();
        if (!Array.isArray(map[selectedDateKey])) {
          map[selectedDateKey] = [];
        }
        map[selectedDateKey].unshift({ text: text, source: "manual" });
        if (saveHappenedMap(map)) {
          inp.value = "";
          renderAllCalendars();
        }
      });
    }
  }

  bindCalendarControls(
    "boardPrevMonthBtn",
    "boardNextMonthBtn",
    "boardCalendarNoteForm",
    "boardCalendarNoteInput",
    "boardHappenedForm",
    "boardHappenedInput"
  );
  bindCalendarControls(
    "prevMonthBtn",
    "nextMonthBtn",
    "calendarNoteForm",
    "calendarNoteInput",
    "diaryHappenedForm",
    "diaryHappenedInput"
  );

  const toggleBoardCalendarBtn = document.getElementById("toggleBoardCalendarBtn");
  const boardCalendarBox = document.getElementById("boardCalendarBox");
  if (toggleBoardCalendarBtn && boardCalendarBox) {
    toggleBoardCalendarBtn.addEventListener("click", function () {
      const isHidden = boardCalendarBox.classList.contains("hidden");
      boardCalendarBox.classList.toggle("hidden", !isHidden);
      if (isHidden) renderAllCalendars();
    });
  }

  let diaryUnlocked = false;
  let pendingMediaInput = null;
  let drawingEnabled = false;
  let eraserEnabled = false;
  let shapeHintEnabled = true;

  const lightboxModal = document.getElementById("imageLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  function openImageLightbox(src) {
    if (!lightboxModal || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeImageLightbox() {
    if (!lightboxModal || !lightboxImg) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeImageLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) closeImageLightbox();
    });
  }

  const sharedAudio = new Audio();
  let activeAudioBtn = null;

  function stopSharedAudio() {
    sharedAudio.pause();
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  }

  function toggleCardAudio(src, btnEl) {
    if (!src) return;
    if (activeAudioBtn === btnEl && !sharedAudio.paused) {
      stopSharedAudio();
      return;
    }
    stopSharedAudio();
    sharedAudio.src = src;
    activeAudioBtn = btnEl;
    btnEl.textContent = "⏸️";
    sharedAudio.play().catch(function () {
      stopSharedAudio();
    });
  }

  sharedAudio.addEventListener("ended", stopSharedAudio);
  sharedAudio.addEventListener("pause", function () {
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  });

  const boardView = document.getElementById("boardView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");

  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const shapeSelect = document.getElementById("shapeSelect");
  const toggleShapeHintBtn = document.getElementById("toggleShapeHintBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const previewCanvas = document.getElementById("previewCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const nightBtn = document.getElementById("nightDraftBtn");
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  function getSelectedShape() {
    if (eraserEnabled) return "free";
    return (shapeSelect && shapeSelect.value) || "free";
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key));
    });

    if (nightBtn) {
      const isNight = document.body.classList.contains("night-mode");
      nightBtn.textContent = isNight ? t("nightOn") : t("nightOff");
    }

    if (toggleDrawBtn) {
      toggleDrawBtn.textContent = drawingEnabled && !eraserEnabled ? t("drawOn") : t("drawOff");
    }

    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }

    const boardFileInput = document.getElementById("mediaFileInput");
    const boardFileName = document.getElementById("mediaFileName");
    if (boardFileName && (!boardFileInput || !boardFileInput.files || !boardFileInput.files[0])) {
      boardFileName.textContent = t("pickMedia");
    }

    const modalFileInput = document.getElementById("modalMediaFileInput");
    const modalFileName = document.getElementById("modalMediaFileName");
    if (modalFileName && (!modalFileInput || !modalFileInput.files || !modalFileInput.files[0])) {
      modalFileName.textContent = t("pickMedia");
    }

    const savedPin = localStorage.getItem(PIN_KEY);
    if (pinGateTitle && pinGateSubtitle && pinSubmitBtn) {
      if (!savedPin) {
        pinGateTitle.textContent = t("pinCreateTitle");
        pinGateSubtitle.textContent = t("pinCreateSubtitle");
        pinSubmitBtn.textContent = t("pinCreateBtn");
      } else {
        pinGateTitle.textContent = t("pinLoginTitle");
        pinGateSubtitle.textContent = t("pinLoginSubtitle");
        pinSubmitBtn.textContent = t("pinOpenBtn");
      }
    }

    renderPlans();
    renderBoard();
    renderAllCalendars();
    renderEntries();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem(THEME_KEY) || "cyber";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", function (e) {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(THEME_KEY, e.target.value);
    });
  }

  function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    localStorage.setItem(NIGHT_KEY, enabled ? "1" : "0");
    if (nightBtn) {
      nightBtn.textContent = enabled ? t("nightOn") : t("nightOff");
    }
  }
  setNightMode(localStorage.getItem(NIGHT_KEY) === "1");
  if (nightBtn) {
    nightBtn.addEventListener("click", function () {
      setNightMode(!document.body.classList.contains("night-mode"));
    });
  }

  const permModal = document.getElementById("mediaPermissionModal");
  const allowPermBtn = document.getElementById("allowMediaPermissionBtn");
  const denyPermBtn = document.getElementById("denyMediaPermissionBtn");

  function openPermissionModal(fileInputEl) {
    pendingMediaInput = fileInputEl;
    permModal.classList.add("open");
    permModal.setAttribute("aria-hidden", "false");
  }

  function closePermissionModal() {
    permModal.classList.remove("open");
    permModal.setAttribute("aria-hidden", "true");
    pendingMediaInput = null;
  }

  allowPermBtn.addEventListener("click", function () {
    localStorage.setItem(MEDIA_PERM_KEY, "granted");
    const targetInput = pendingMediaInput;
    closePermissionModal();
    if (targetInput) targetInput.click();
  });

  denyPermBtn.addEventListener("click", closePermissionModal);
  permModal.addEventListener("click", function (e) {
    if (e.target === permModal) closePermissionModal();
  });

  const musicPickBtn = document.getElementById("musicPickBtn");
  const audioPickInput = document.getElementById("audioPickInput");
  if (musicPickBtn && audioPickInput) {
    musicPickBtn.addEventListener("click", function () {
      audioPickInput.click();
    });
    audioPickInput.addEventListener("change", function () {
      const file = audioPickInput.files && audioPickInput.files[0];
      if (!file) return;
      if (file.size > 3.5 * 1024 * 1024) {
        alert(t("storageFullErr"));
        audioPickInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const cleanName = file.name.replace(/\.[^/.]+$/, "");
        addItem("audio", {
          name: cleanName,
          src: ev.target.result
        });
        recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + cleanName, "board");
        renderAllCalendars();
      };
      reader.readAsDataURL(file);
      audioPickInput.value = "";
    });
  }

  function setupMediaPicker(fileInputEl, labelEl, textEl) {
    labelEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (localStorage.getItem(MEDIA_PERM_KEY) === "granted") {
        fileInputEl.click();
      } else {
        openPermissionModal(fileInputEl);
      }
    });

    fileInputEl.addEventListener("change", function () {
      const file = fileInputEl.files && fileInputEl.files[0];
      textEl.textContent = file ? file.name : t("pickMedia");
    });
  }

  function readGalleryMedia(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error(t("pickMedia")));
        return;
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          const img = new Image();
          img.onload = function () {
            const maxSide = 1200;
            let width = img.width;
            let height = img.height;
            if (width > maxSide || height > maxSide) {
              if (width > height) {
                height = Math.round((height * maxSide) / width);
                width = maxSide;
              } else {
                width = Math.round((width * maxSide) / height);
                height = maxSide;
              }
            }
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = width;
            tempCanvas.height = height;
            const tCtx = tempCanvas.getContext("2d");
            tCtx.drawImage(img, 0, 0, width, height);
            resolve({ type: "image", content: tempCanvas.toDataURL("image/jpeg", 0.88) });
          };
          img.onerror = function () {
            resolve({ type: "image", content: ev.target.result });
          };
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      if (file.type.startsWith("video/")) {
        if (file.size > 4 * 1024 * 1024) {
          reject(new Error("<= 4 MB"));
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          resolve({ type: "video", content: ev.target.result });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      reject(new Error(t("pickMedia")));
    });
  }

  function showBoardView() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    navBoardBtn.classList.add("active");
    navDiaryBtn.classList.remove("active");
    renderBoard();
    renderAllCalendars();
    syncDrawCanvasSize();
  }

  function showPinGate() {
    stopSharedAudio();
    boardView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");

    const savedPin = localStorage.getItem(PIN_KEY);
    pinInput.value = "";
    pinConfirmInput.value = "";
    pinErrorText.classList.add("hidden");

    if (!savedPin) {
      pinGateTitle.textContent = t("pinCreateTitle");
      pinGateSubtitle.textContent = t("pinCreateSubtitle");
      pinConfirmInput.classList.remove("hidden");
      pinConfirmInput.required = true;
      pinSubmitBtn.textContent = t("pinCreateBtn");
    } else {
      pinGateTitle.textContent = t("pinLoginTitle");
      pinGateSubtitle.textContent = t("pinLoginSubtitle");
      pinConfirmInput.classList.add("hidden");
      pinConfirmInput.required = false;
      pinSubmitBtn.textContent = t("pinOpenBtn");
    }
  }

  function openDiarySection() {
    if (!diaryUnlocked) {
      showPinGate();
      return;
    }
    boardView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");
    renderPlans();
    renderAllCalendars();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoardView);
  navDiaryBtn.addEventListener("click", function () {
    diaryUnlocked = false;
    showPinGate();
  });
  document.getElementById("lockDiaryBtn").addEventListener("click", showBoardView);

  document.getElementById("pinGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY);
    const entered = pinInput.value.trim();

    if (!savedPin) {
      const confirmVal = pinConfirmInput.value.trim();
      if (entered.length < 4) {
        pinErrorText.textContent = t("pinShortErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      if (entered !== confirmVal) {
        pinErrorText.textContent = t("pinMismatchErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PIN_KEY, entered);
      diaryUnlocked = true;
      openDiarySection();
      return;
    }

    if (entered !== savedPin) {
      pinErrorText.textContent = t("pinWrongErr");
      pinErrorText.classList.remove("hidden");
      return;
    }

    diaryUnlocked = true;
    openDiarySection();
  });

  const togglePlanBtn = document.getElementById("togglePlanBtn");
  const planBox = document.getElementById("planBox");
  togglePlanBtn.addEventListener("click", function () {
    planBox.classList.toggle("open");
  });

  const openChangePinBtn = document.getElementById("openChangePinBtn");
  const changePinBox = document.getElementById("changePinBox");
  openChangePinBtn.addEventListener("click", function () {
    changePinBox.classList.toggle("open");
  });

  document.getElementById("changePinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const oldVal = document.getElementById("oldPinInput").value.trim();
    const newVal = document.getElementById("newPinInput").value.trim();
    const msg = document.getElementById("changePinMsg");
    const currentPin = localStorage.getItem(PIN_KEY);

    if (oldVal !== currentPin) {
      msg.textContent = t("oldPinWrong");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    if (newVal.length < 4) {
      msg.textContent = t("newPinShort");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    localStorage.setItem(PIN_KEY, newVal);
    document.getElementById("oldPinInput").value = "";
    document.getElementById("newPinInput").value = "";
    msg.textContent = t("pinUpdated");
    msg.style.color = "#2e7d32";
    msg.classList.remove("hidden");
  });

  function loadPlans() {
    try {
      return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function savePlans(list) {
    safeSetStorage(PLANS_KEY, JSON.stringify(list));
  }

  function renderPlans() {
    const planList = document.getElementById("planList");
    if (!planList) return;
    const plans = loadPlans();
    planList.innerHTML = "";
    if (!plans.length) {
      const empty = document.createElement("li");
      empty.className = "subtitle";
      empty.textContent = t("noPlans");
      planList.appendChild(empty);
      return;
    }
    plans.forEach(function (plan, index) {
      const li = document.createElement("li");
      li.className = "plan-item";

      const span = document.createElement("span");
      span.className = "plan-text" + (plan.done ? " crossed" : "");
      span.textContent = plan.title;
      span.addEventListener("click", function () {
        plans[index].done = !plans[index].done;
        savePlans(plans);
        renderPlans();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        plans.splice(index, 1);
        savePlans(plans);
        renderPlans();
      });

      li.append(span, delBtn);
      planList.appendChild(li);
    });
  }

  document.getElementById("addPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("planInput");
    const title = input.value.trim();
    if (!title) return;
    const plans = loadPlans();
    plans.unshift({ id: Date.now(), title: title, done: false });
    savePlans(plans);
    input.value = "";
    renderPlans();
  });

  function renderItemsIntoCanvas(targetCanvas, itemList, options) {
    const isEditable = Boolean(options && options.editable);
    const onChange = options && options.onChange;
    targetCanvas.innerHTML = "";

    function applyTransform(el, item) {
      el.style.transform = "rotate(" + (item.rot || 0) + "deg) scale(" + (item.scale || 1) + ")";
    }

    itemList.forEach(function (item) {
      item.rot = item.rot || 0;
      item.scale = item.scale || 1;

      const el = document.createElement("div");
      el.className = "board-item";
      el.style.left = (item.x || 20) + "px";
      el.style.top = (item.y || 20) + "px";
      applyTransform(el, item);

      if (item.type === "image") {
        el.classList.add("has-image");
        const img = document.createElement("img");
        img.src = item.content;
        img.alt = "";
        if (!isEditable) {
          img.style.cursor = "zoom-in";
          img.addEventListener("click", function (e) {
            e.stopPropagation();
            openImageLightbox(item.content);
          });
        }
        el.appendChild(img);
      } else if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.content;
        vid.controls = true;
        vid.playsInline = true;
        el.appendChild(vid);
      } else if (item.type === "audio" && item.content && item.content.src) {
        const row = document.createElement("div");
        row.className = "audio-sticker-row";

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "audio-play-mini";
        playBtn.textContent = "▶️";
        playBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          toggleCardAudio(item.content.src, playBtn);
        });

        const label = document.createElement("span");
        label.className = "audio-sticker-name";
        label.textContent = "🎵 " + (item.content.name || "Audio");

        row.append(playBtn, label);
        el.appendChild(row);
      } else {
        const txt = document.createElement("div");
        txt.textContent = typeof item.content === "string" ? item.content : "";
        el.appendChild(txt);
      }

      if (item.date_key) {
        const dateTag = document.createElement("div");
        dateTag.className = "item-date-tag";
        dateTag.textContent = formatFullDateLabel(item.date_key);
        el.appendChild(dateTag);
      }

      if (isEditable) {
        const tools = document.createElement("div");
        tools.className = "item-tools";

        const rotBtn = document.createElement("button");
        rotBtn.type = "button";
        rotBtn.className = "tool-btn";
        rotBtn.textContent = "↻";
        rotBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.rot = ((item.rot || 0) + 12) % 360;
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "tool-btn";
        zoomBtn.textContent = "+";
        zoomBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.scale = (item.scale || 1) >= 1.5 ? 1 : Number(((item.scale || 1) + 0.25).toFixed(2));
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          const idx = itemList.indexOf(item);
          if (idx !== -1) {
            itemList.splice(idx, 1);
            if (onChange) onChange();
            renderItemsIntoCanvas(targetCanvas, itemList, options);
          }
        });

        tools.append(rotBtn, zoomBtn, delBtn);
        el.appendChild(tools);

        let offsetX = 0;
        let offsetY = 0;
        let startX = 0;
        let startY = 0;
        let movedDistance = 0;
        let dragging = false;

        function startDrag(cx, cy) {
          dragging = true;
          movedDistance = 0;
          startX = cx;
          startY = cy;
          const rect = el.getBoundingClientRect();
          offsetX = cx - rect.left;
          offsetY = cy - rect.top;
        }

        function moveDrag(cx, cy) {
          if (!dragging) return;
          movedDistance = Math.hypot(cx - startX, cy - startY);
          const cRect = targetCanvas.getBoundingClientRect();
          const x = Math.max(0, Math.min(cx - cRect.left - offsetX, targetCanvas.clientWidth - el.offsetWidth));
          const y = Math.max(0, Math.min(cy - cRect.top - offsetY, targetCanvas.clientHeight - el.offsetHeight));
          el.style.left = x + "px";
          el.style.top = y + "px";
          item.x = Math.round(x);
          item.y = Math.round(y);
        }

        function endDrag() {
          if (dragging) {
            const wasTap = movedDistance < 6;
            dragging = false;
            if (movedDistance >= 6 && onChange) {
              onChange();
            } else if (wasTap && item.type === "image") {
              openImageLightbox(item.content);
            }
          }
        }

        el.addEventListener("mousedown", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO") {
            startDrag(e.clientX, e.clientY);
          }
        });
        document.addEventListener("mousemove", function (e) {
          moveDrag(e.clientX, e.clientY);
        });
        document.addEventListener("mouseup", endDrag);

        el.addEventListener("touchstart", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO" && e.touches[0]) {
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchmove", function (e) {
          if (dragging && e.touches[0]) {
            moveDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchend", endDrag);
      }

      targetCanvas.appendChild(el);
    });
  }

  function updateBrushSizeLabel() {
    const size = Math.max(1, Math.min(48, Number(brushSizeInput && brushSizeInput.value) || 6));
    if (brushSizeValue) {
      brushSizeValue.textContent = size + "px";
    }
    if (brushSizePreview) {
      const visualDot = Math.max(4, Math.min(34, size));
      brushSizePreview.style.width = visualDot + "px";
      brushSizePreview.style.height = visualDot + "px";
      brushSizePreview.style.background = (brushColorInput && brushColorInput.value) || "#2563eb";
      brushSizePreview.classList.toggle("eraser-mode", eraserEnabled);
    }
  }

  if (brushSizeInput) {
    updateBrushSizeLabel();
    brushSizeInput.addEventListener("input", updateBrushSizeLabel);
  }
  if (brushColorInput) {
    brushColorInput.addEventListener("input", updateBrushSizeLabel);
  }

  const drawCtx = drawCanvas.getContext("2d");
  const previewCtx = previewCanvas.getContext("2d");
  let isStroking = false;
  let hasDrawnStroke = false;
  let canvasDpr = 1;
  let shapeStartPoint = null;
  let shapeCurrentPoint = null;

  function clearPreviewLayer() {
    if (!previewCtx) return;
    previewCtx.save();
    previewCtx.setTransform(1, 0, 0, 1, 0, 0);
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewCtx.restore();
  }

  function traceShapePath(ctx, shapeType, p1, p2) {
    const x1 = p1.x;
    const y1 = p1.y;
    const x2 = p2.x;
    const y2 = p2.y;
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);

    ctx.beginPath();

    if (shapeType === "line") {
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      return;
    }

    if (shapeType === "rect") {
      ctx.rect(minX, minY, w, h);
      return;
    }

    if (shapeType === "circle") {
      const rx = w / 2;
      const ry = h / 2;
      ctx.ellipse(minX + rx, minY + ry, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
      return;
    }

    if (shapeType === "triangle") {
      ctx.moveTo(minX + w / 2, minY);
      ctx.lineTo(minX + w, minY + h);
      ctx.lineTo(minX, minY + h);
      ctx.closePath();
      return;
    }

    if (shapeType === "arrow") {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = Math.min(28, Math.max(10, Math.hypot(x2 - x1, y2 - y1) * 0.32));
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      return;
    }

    if (shapeType === "star") {
      const cx = minX + w / 2;
      const cy = minY + h / 2;
      const outerRx = Math.max(4, w / 2);
      const outerRy = Math.max(4, h / 2);
      const innerRx = outerRx * 0.42;
      const innerRy = outerRy * 0.42;
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = (i * Math.PI) / spikes - Math.PI / 2;
        const isOuter = i % 2 === 0;
        const px = cx + Math.cos(rad) * (isOuter ? outerRx : innerRx);
        const py = cy + Math.sin(rad) * (isOuter ? outerRy : innerRy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
  }

  function renderShapeGuide(shapeType, p1, p2) {
    clearPreviewLayer();
    if (!previewCtx || !p1 || !p2) return;
    const strokeCol = (brushColorInput && brushColorInput.value) || "#2563eb";
    const lineW = Number(brushSizeInput && brushSizeInput.value) || 6;

    if (shapeHintEnabled) {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = Math.max(1.5, Math.min(lineW, 4));
      previewCtx.setLineDash([6, 5]);
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();

      const minX = Math.min(p1.x, p2.x);
      const minY = Math.min(p1.y, p2.y);
      const w = Math.round(Math.abs(p2.x - p1.x));
      const h = Math.round(Math.abs(p2.y - p1.y));
      const infoText = w + " × " + h + " px";

      previewCtx.setLineDash([]);
      previewCtx.font = "600 12px system-ui, -apple-system, sans-serif";
      const metrics = previewCtx.measureText(infoText);
      const boxW = metrics.width + 14;
      const boxH = 22;
      const boxX = Math.max(6, Math.min(minX, boardContainer.clientWidth - boxW - 6));
      const boxY = minY > 30 ? minY - 28 : Math.min(boardContainer.clientHeight - boxH - 6, Math.max(p1.y, p2.y) + 8);

      previewCtx.fillStyle = "rgba(22, 35, 59, 0.86)";
      previewCtx.fillRect(boxX, boxY, boxW, boxH);
      previewCtx.fillStyle = "#ffffff";
      previewCtx.fillText(infoText, boxX + 7, boxY + 15);
      previewCtx.restore();
    } else {
      previewCtx.save();
      previewCtx.strokeStyle = strokeCol;
      previewCtx.lineWidth = lineW;
      previewCtx.lineCap = "round";
      previewCtx.lineJoin = "round";
      traceShapePath(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();
      previewCtx.restore();
    }
  }

  function commitShapeToMainCanvas(shapeType, p1, p2) {
    if (!p1 || !p2) return;
    drawCtx.save();
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.strokeStyle = (brushColorInput && brushColorInput.value) || "#2563eb";
    drawCtx.lineWidth = Number(brushSizeInput && brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    traceShapePath(drawCtx, shapeType, p1, p2);
    drawCtx.stroke();
    drawCtx.restore();
    hasDrawnStroke = true;
    saveDrawingData();
  }

  function saveDrawingData() {
    if (!hasDrawnStroke) {
      localStorage.removeItem(DRAWING_KEY);
      return;
    }
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  }

  function syncDrawCanvasSize() {
    const cssW = Math.max(1, boardContainer.clientWidth);
    const cssH = Math.max(1, boardContainer.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);

    if (drawCanvas.width === targetW && drawCanvas.height === targetH && canvasDpr === dpr) return;

    const prevDataUrl = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : localStorage.getItem(DRAWING_KEY);
    canvasDpr = dpr;
    drawCanvas.width = targetW;
    drawCanvas.height = targetH;
    previewCanvas.width = targetW;
    previewCanvas.height = targetH;
    drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    previewCtx.lineCap = "round";
    previewCtx.lineJoin = "round";

    if (prevDataUrl) {
      const img = new Image();
      img.onload = function () {
        drawCtx.save();
        drawCtx.setTransform(1, 0, 0, 1, 0, 0);
        drawCtx.drawImage(img, 0, 0, targetW, targetH);
        drawCtx.restore();
        hasDrawnStroke = true;
      };
      img.src = prevDataUrl;
    }
  }

  function syncToolButtons() {
    const activeCanvas = drawingEnabled || eraserEnabled;
    boardContainer.classList.toggle("drawing-active", activeCanvas);
    if (toggleDrawBtn) {
      const penActive = drawingEnabled && !eraserEnabled;
      toggleDrawBtn.classList.toggle("active-tool", penActive);
      toggleDrawBtn.textContent = penActive ? t("drawOn") : t("drawOff");
    }
    if (toggleEraserBtn) {
      toggleEraserBtn.classList.toggle("active-tool", eraserEnabled);
    }
    if (toggleShapeHintBtn) {
      toggleShapeHintBtn.classList.toggle("active-tool", shapeHintEnabled);
      toggleShapeHintBtn.textContent = shapeHintEnabled ? t("shapeHintOn") : t("shapeHintOff");
    }
    updateBrushSizeLabel();
  }

  function setDrawingMode(enabled) {
    drawingEnabled = enabled;
    if (!enabled) eraserEnabled = false;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  function setEraserMode(enabled) {
    eraserEnabled = enabled;
    drawingEnabled = enabled;
    isStroking = false;
    shapeStartPoint = null;
    shapeCurrentPoint = null;
    clearPreviewLayer();
    syncToolButtons();
    syncDrawCanvasSize();
  }

  toggleDrawBtn.addEventListener("click", function () {
    if (drawingEnabled && !eraserEnabled) {
      setDrawingMode(false);
    } else {
      eraserEnabled = false;
      setDrawingMode(true);
    }
  });

  if (toggleEraserBtn) {
    toggleEraserBtn.addEventListener("click", function () {
      if (eraserEnabled) {
        setEraserMode(false);
      } else {
        setEraserMode(true);
      }
    });
  }

  if (shapeSelect) {
    shapeSelect.addEventListener("change", function () {
      if (shapeSelect.value !== "free") {
        eraserEnabled = false;
        setDrawingMode(true);
      }
    });
  }

  if (toggleShapeHintBtn) {
    toggleShapeHintBtn.addEventListener("click", function () {
      shapeHintEnabled = !shapeHintEnabled;
      syncToolButtons();
      if (isStroking && shapeStartPoint && shapeCurrentPoint && getSelectedShape() !== "free") {
        renderShapeGuide(getSelectedShape(), shapeStartPoint, shapeCurrentPoint);
      }
    });
  }

  if (fillCanvasBtn) {
    fillCanvasBtn.addEventListener("click", function () {
      syncDrawCanvasSize();
      syncSelectedDateToNow();
      const fillColor = (brushColorInput && brushColorInput.value) || "#2563eb";
      drawCtx.save();
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.fillStyle = fillColor;
      drawCtx.fillRect(0, 0, boardContainer.clientWidth, boardContainer.clientHeight);
      drawCtx.restore();
      hasDrawnStroke = true;
      saveDrawingData();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    });
  }

  clearDrawingBtn.addEventListener("click", function () {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
  });

  function getCanvasPoint(clientX, clientY) {
    const rect = previewCanvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startStroke(clientX, clientY) {
    if (!drawingEnabled && !eraserEnabled) return;
    isStroking = true;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeStartPoint = pt;
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    hasDrawnStroke = true;
    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.beginPath();
    drawCtx.moveTo(pt.x, pt.y);
    drawCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function moveStroke(clientX, clientY) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking) return;
    const pt = getCanvasPoint(clientX, clientY);
    const activeShape = getSelectedShape();

    if (activeShape !== "free") {
      shapeCurrentPoint = pt;
      renderShapeGuide(activeShape, shapeStartPoint, shapeCurrentPoint);
      return;
    }

    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#2563eb";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function endStroke() {
    if (!isStroking) return;
    const activeShape = getSelectedShape();
    isStroking = false;

    if (activeShape !== "free") {
      clearPreviewLayer();
      if (shapeStartPoint && shapeCurrentPoint) {
        commitShapeToMainCanvas(activeShape, shapeStartPoint, shapeCurrentPoint);
        syncSelectedDateToNow();
        recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
        renderAllCalendars();
      }
      shapeStartPoint = null;
      shapeCurrentPoint = null;
      return;
    }

    drawCtx.closePath();
    saveDrawingData();
    if (!eraserEnabled) {
      syncSelectedDateToNow();
      recordHappenedEvent(selectedDateKey, t("boardSketchEvent"), "board");
      renderAllCalendars();
    }
  }

  previewCanvas.addEventListener("mousedown", function (e) {
    startStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mousemove", function (e) {
    moveStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", endStroke);

  previewCanvas.addEventListener("touchstart", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !e.touches[0]) return;
    e.preventDefault();
    startStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchmove", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking || !e.touches[0]) return;
    e.preventDefault();
    moveStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchend", endStroke);
  window.addEventListener("resize", syncDrawCanvasSize);

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function saveEntries(list) {
    return safeSetStorage(ENTRIES_KEY, JSON.stringify(list));
  }

  const momentModal = document.getElementById("momentModal");
  const modalWindow = momentModal.querySelector(".modal-window");
  const modalBoardCanvas = document.getElementById("modalBoardCanvas");
  let activeEntryId = null;
  let activeModalItems = [];
  let initialModalItems = [];
  let initialModalContent = "";
  let isModalEditing = false;

  function refreshModalCanvas() {
    renderItemsIntoCanvas(modalBoardCanvas, activeModalItems, { editable: isModalEditing });
  }

  function closeMomentModal() {
    stopSharedAudio();
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    momentModal.classList.remove("open");
    momentModal.setAttribute("aria-hidden", "true");
  }

  function openMomentModal(entry) {
    activeEntryId = entry.id;
    initialModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    activeModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    initialModalContent = entry.content || "";
    isModalEditing = false;
    modalWindow.classList.remove("editing");

    document.getElementById("modalMomentTitle").textContent = entry.title || t("momentTitle");
    document.getElementById("modalMomentMeta").textContent = entry.created_at;

    const textEl = document.getElementById("modalMomentText");
    textEl.innerHTML = "";
    const p = document.createElement("div");
    p.textContent = entry.content || "";
    textEl.appendChild(p);

    if (entry.drawing_data) {
      const sketchImg = document.createElement("img");
      sketchImg.src = entry.drawing_data;
      sketchImg.alt = "";
      sketchImg.className = "moment-sketch-preview";
      sketchImg.addEventListener("click", function () {
        openImageLightbox(entry.drawing_data);
      });
      textEl.appendChild(sketchImg);
    }

    document.getElementById("modalContentTextarea").value = entry.content || "";

    refreshModalCanvas();
    momentModal.classList.add("open");
    momentModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("modalEditBtn").addEventListener("click", function () {
    isModalEditing = true;
    modalWindow.classList.add("editing");
    refreshModalCanvas();
  });

  document.getElementById("modalCancelEditBtn").addEventListener("click", function () {
    activeModalItems = JSON.parse(JSON.stringify(initialModalItems));
    document.getElementById("modalContentTextarea").value = initialModalContent;
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    refreshModalCanvas();
  });

  function addItemToModal(type, content) {
    if (!isModalEditing) return;
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    activeModalItems.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: formatDateKey(new Date()),
      x: 24 + ((activeModalItems.length * 30) % 240),
      y: 24 + ((activeModalItems.length * 24) % 180),
      rot: 0,
      scale: 1
    });
    refreshModalCanvas();
  }

  document.getElementById("modalAddNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("modalNoteInput");
    addItemToModal("note", inp.value.trim());
    inp.value = "";
  });

  const modalFileInput = document.getElementById("modalMediaFileInput");
  const modalFileLabel = document.getElementById("modalMediaFileLabel");
  const modalFileName = document.getElementById("modalMediaFileName");
  setupMediaPicker(modalFileInput, modalFileLabel, modalFileName);

  document.getElementById("modalAddMediaBtn").addEventListener("click", async function () {
    const file = modalFileInput.files && modalFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItemToModal(media.type, media.content);
      modalFileInput.value = "";
      modalFileName.textContent = t("pickMedia");
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("modalSaveForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const entries = loadEntries();
    const idx = entries.findIndex(function (item) {
      return item.id === activeEntryId;
    });
    if (idx !== -1) {
      entries[idx].content = document.getElementById("modalContentTextarea").value.trim();
      entries[idx].board_items = activeModalItems;
      if (saveEntries(entries)) {
        renderEntries();
        renderAllCalendars();
        openMomentModal(entries[idx]);
      }
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeMomentModal);
  momentModal.addEventListener("click", function (e) {
    if (e.target === momentModal) closeMomentModal();
  });

  function renderEntries() {
    const container = document.getElementById("entriesList");
    if (!container) return;
    const entries = loadEntries();
    container.innerHTML = "";

    if (!entries.length) {
      const card = document.createElement("div");
      card.className = "card";
      const p = document.createElement("p");
      p.className = "subtitle";
      p.textContent = t("noEntries");
      card.appendChild(p);
      container.appendChild(card);
      return;
    }

    entries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "entry-card";

      const top = document.createElement("div");
      top.className = "entry-top";

      const info = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.textContent = entry.title;
      const metaEl = document.createElement("div");
      metaEl.className = "entry-meta";
      metaEl.textContent = entry.created_at;
      info.append(titleEl, metaEl);

      const actions = document.createElement("div");
      actions.className = "header-actions";

      const hasMomentVisuals = (Array.isArray(entry.board_items) && entry.board_items.length > 0) || Boolean(entry.drawing_data);
      if (hasMomentVisuals) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "secondary-btn";
        viewBtn.textContent = t("openMomentBtn");
        viewBtn.addEventListener("click", function () {
          openMomentModal(entry);
        });
        actions.appendChild(viewBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.textContent = t("deleteBtn");
      delBtn.addEventListener("click", function () {
        const updated = loadEntries().filter(function (it) {
          return it.id !== entry.id;
        });
        saveEntries(updated);
        renderEntries();
        renderAllCalendars();
      });
      actions.appendChild(delBtn);

      top.append(info, actions);
      card.appendChild(top);

      if (entry.content) {
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = entry.content;
        card.appendChild(body);
      }

      container.appendChild(card);
    });
  }

  document.getElementById("newEntryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInp = document.getElementById("entryTitleInput");
    const contentInp = document.getElementById("entryContentInput");

    syncSelectedDateToNow();
    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: titleInp.value.trim(),
      content: contentInp.value.trim(),
      board_items: [],
      drawing_data: null
    });
    if (saveEntries(entries)) {
      titleInp.value = "";
      contentInp.value = "";
      renderEntries();
      renderAllCalendars();
    }
  });

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    return safeSetStorage(BOARD_KEY, JSON.stringify(items));
  }

  function renderBoard() {
    renderItemsIntoCanvas(itemsLayer, items, { editable: true, onChange: saveItems });
  }

  function addItem(type, content) {
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    setDrawingMode(false);
    syncSelectedDateToNow();
    items.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      date_key: selectedDateKey,
      x: 28 + ((items.length * 32) % 260),
      y: 28 + ((items.length * 26) % 200),
      rot: 0,
      scale: 1
    });
    if (!saveItems()) {
      items.pop();
      return;
    }
    renderBoard();
    renderAllCalendars();
  }

  document.getElementById("addNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("noteInput");
    const noteText = inp.value.trim();
    if (!noteText) return;
    addItem("note", noteText);
    recordHappenedEvent(selectedDateKey, t("boardNoteEventPrefix") + "«" + noteText + "»", "board");
    inp.value = "";
    renderAllCalendars();
  });

  const boardFileInput = document.getElementById("mediaFileInput");
  const boardFileLabel = document.getElementById("mediaFileLabel");
  const boardFileName = document.getElementById("mediaFileName");
  setupMediaPicker(boardFileInput, boardFileLabel, boardFileName);

  document.getElementById("addMediaBtn").addEventListener("click", async function () {
    const file = boardFileInput.files && boardFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItem(media.type, media.content);
      recordHappenedEvent(selectedDateKey, t("boardMediaEventPrefix") + file.name, "board");
      boardFileInput.value = "";
      boardFileName.textContent = t("pickMedia");
      renderAllCalendars();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("clearBoardBtn").addEventListener("click", function () {
    stopSharedAudio();
    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
    stopSharedAudio();
    syncSelectedDateToNow();
    const notes = items.filter(function (it) {
      return it.type === "note";
    }).map(function (it) {
      return "«" + it.content + "»";
    });
    const imgs = items.filter(function (it) {
      return it.type === "image";
    }).length;
    const vids = items.filter(function (it) {
      return it.type === "video";
    }).length;
    const audios = items.filter(function (it) {
      return it.type === "audio";
    }).length;
    const drawingSnapshot = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;

    const parts = [];
    if (notes.length) parts.push(t("notesPrefix") + notes.join(", "));
    if (imgs > 0) parts.push(t("photosCount") + imgs);
    if (vids > 0) parts.push(t("videosCount") + vids);
    if (audios > 0) parts.push(t("audioCount") + audios);
    if (drawingSnapshot) parts.push(t("hasSketch"));
    if (!parts.length) parts.push(t("momentTitle"));

    const formattedDate = formatNowDateTime();
    const entryKey = selectedDateKey;

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      date_key: entryKey,
      created_at: formattedDate,
      title: t("momentTitle"),
      content: parts.join("\n"),
      board_items: JSON.parse(JSON.stringify(items)),
      drawing_data: drawingSnapshot
    });
    if (!saveEntries(entries)) return;

    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreviewLayer();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
    showPinGate();
  });

  applyLanguage(currentLang);
  syncDrawCanvasSize();
  renderBoard();
  renderAllCalendars();
})();
