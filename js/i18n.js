/* ArWi site: English / Russian.
   The page and the builder are written in Russian; in English mode every Russian text node and the title, placeholder,
   aria-label and alt attributes are swapped for the English text from EN below (exact match on the trimmed text, or one
   of the PATTERNS). A MutationObserver does the same for everything the builder renders later, and the original Russian
   is remembered, so switching back to Russian restores it without a reload. English is the default. */
(() => {
'use strict';

const EN = {
  // nav, hero
  'ArWi — в начало': 'ArWi — back to top',
  'Что это': 'About',
  'Возможности': 'Features',
  'Лёгкость': 'Lightweight',
  'Собери стол': 'Build a desktop',
  'Темы': 'Themes',
  'Скоро в Steam · Windows 10 и 11': 'Coming to Steam · Windows 10 and 11',
  'Рабочий стол Windows,': 'Your Windows desktop,',
  'собранный под вас': 'built your way',
  'ArWi — приложение для кастомизации Windows. Свой бар вместо панели задач, панели виджетов, темы, живые обои и мини-папки. И всё это — почти без нагрузки на компьютер.':
    'ArWi is an app for customising Windows. Its own bar instead of the taskbar, widget panels, themes, live wallpapers and mini-folders. All of it with almost no load on your PC.',
  'Собрать свой стол': 'Build your desktop',
  'Следить за релизом': 'Follow the release',
  'Листать вниз': 'Scroll down',

  // about
  'Что такое ArWi': 'What ArWi is',
  'Два принципа, на которых всё держится': 'Two principles everything rests on',
  'Кастомизация без границ': 'Customisation without limits',
  'Бар, панели, виджеты, обои, шрифты, папки на столе, даже системные меню Windows — всё перекрашивается и перестраивается. Не «тёмная тема», а целый образ рабочего стола, который вы собираете сами.':
    'The bar, panels, widgets, wallpapers, fonts, desktop folders, even Windows system menus — everything can be recoloured and rearranged. Not a “dark mode”, but a whole look for your desktop that you put together yourself.',
  'Бережёт ресурсы': 'Light on resources',
  'ArWi работает всегда, поэтому не имеет права мешать. Своё нативное ядро вместо браузера внутри, сон, когда стол не виден, реакция на события вместо постоянных проверок. Игры и работа не замечают, что он запущен.':
    'ArWi is always running, so it has no right to get in the way. Its own native core instead of a browser inside, sleep when the desktop is hidden, reacting to events instead of constant checks. Your games and work won’t notice it is there.',
  'Обычная Windows': 'Plain Windows',
  'Панель задач одной формы и одного цвета': 'A taskbar with one shape and one colour',
  'Виджеты — в отдельном окне с новостями': 'Widgets live in a separate window full of news',
  'Поиск теряется, если раскладка не та': 'Search gets lost if the keyboard layout is wrong',
  'Окна двигаются без магнита и инерции': 'Windows move without magnet or inertia',
  'Обои — картинка, и только': 'A wallpaper is just a picture',
  'С ArWi': 'With ArWi',
  'Бар любой формы, длины, цвета и с любого края': 'A bar of any shape, length and colour, on any edge',
  'Свои панели виджетов прямо на рабочем столе': 'Your own widget panels right on the desktop',
  'Набрали «сДшщт» — найдёт CLion': 'Typed “сДшщт” in the Russian layout? It still finds CLion',
  'Окна прилипают к краям и доезжают по инерции': 'Windows snap to edges and glide on with inertia',
  'Живые обои у каждой темы, без нагрузки': 'Live wallpapers for every theme, without the load',

  // features
  'Красивее — и удобнее, чем было': 'Better looking — and easier to use',
  'ArWi не просто меняет вид. Он добавляет то, чего в Windows не хватало годами.': 'ArWi doesn’t just change the look. It adds what Windows has been missing for years.',
  'наведите на значки': 'hover over the icons',
  'Свой бар вместо панели задач': 'Its own bar instead of the taskbar',
  'Шесть видов полосы — ArWi, Windows 11, Windows 10, Waybar, Dock и с подписями. Любой край экрана, длина, толщина, скругление, цвет или градиент до 8 цветов. Значки растут волной под курсором, как в доке macOS, а под развёрнутым окном бар прячется и выезжает с лёгкой инерцией.':
    'Six bar looks — ArWi, Windows 11, Windows 10, Waybar, Dock and labelled. Any screen edge, length, thickness, rounding, a colour or a gradient of up to 8 colours. Icons swell in a wave under the cursor like the macOS dock, and under a maximised window the bar hides and slides back out with a light bounce.',
  'Наведите на номер стола — увидите, какие приложения на нём открыты': 'Hover over a desktop number to see which apps are open on it',
  'Перетащите окно прямо на номер другого стола': 'Drag a window straight onto another desktop’s number',
  'Живой трей с настоящими меню приложений': 'A live tray with the apps’ real menus',
  'Панели виджетов': 'Widget panels',
  'Погода, заметки, плеер, календарь, помодоро, монитор ресурсов, валюты, GitHub, Discord, чек-лист, быстрые вставки текста. Включайте нужные, выключайте лишние, ставьте панель к любому краю. Заметку можно оторвать прямо на стол.':
    'Weather, notes, media player, calendar, pomodoro, resource monitor, currencies, GitHub, Discord, a checklist, quick text snippets. Turn on what you need, turn off the rest, put the panel on any edge. A note can be torn off right onto the desktop.',
  'Поиск, который понимает': 'Search that gets you',
  'Win-панель и поиск в пяти стилях. Забыли переключить раскладку? ArWi ищет сразу на всех языках: «ашкуащч» найдёт Firefox. Новые программы появляются в поиске сами, без перезапуска.':
    'The Win panel and search in five styles. Forgot to switch your keyboard layout? ArWi searches in all your languages at once: “ашкуащч” still finds Firefox. New programs show up in search on their own, no restart needed.',
  'Мини-папки на столе': 'Mini-folders on the desktop',
  'Компактные папки с ярлыками прямо на рабочем столе. Круг, капсула, шестиугольник, срезанные углы — и своё оформление под каждую тему. Выделение как в Проводнике.':
    'Compact folders of shortcuts right on the desktop. Circle, capsule, hexagon, cut corners — and a look of their own for every theme. Selection works just like in File Explorer.',
  'Окна с физикой': 'Windows with physics',
  'Окна прилипают к краям и друг к другу, отпущенное окно мягко доезжает по инерции. Цветная скруглённая рамка вокруг окон — под цвет темы.':
    'Windows snap to the screen edges and to each other, and a released window glides on softly. A rounded coloured border around windows matches your theme.',
  'Живые обои': 'Live wallpapers',
  'У каждой темы — свои обои, статичные и живые. Видео декодирует видеокарта, частоту кадров можно ограничить, а под игрой обои сами встают на паузу.':
    'Every theme has its own wallpapers, static and live. The video is decoded by the graphics card, the frame rate can be capped, and under a game the wallpaper pauses by itself.',
  'Меню Windows в вашем стиле': 'Windows menus in your style',
  'Контекстные меню Проводника, Блокнота и других классических программ перекрашиваются в цвета темы — любой цвет фона, текста и подсветки.':
    'Context menus in File Explorer, Notepad and other classic programs take on your theme’s colours — any background, text and highlight colour.',

  // lightness
  'Оптимизация': 'Optimisation',
  'Красиво — и при этом легко': 'Beautiful — and still lightweight',
  'Приложение, которое работает постоянно, обязано быть незаметным. Поэтому в ArWi нет самой прожорливой вещи, какая только бывает у красивых оболочек, — браузера внутри.':
    'An app that is always running has to stay out of sight. That is why ArWi has none of the hungriest thing a pretty shell can carry — a browser inside.',
  'Без WebView и Electron.': 'No WebView or Electron.',
  'Весь интерфейс рисует собственное ядро на C++ через Direct3D': 'The whole interface is drawn by its own C++ core through Direct3D',
  'процессора в простое': 'CPU when idle',
  '(замер на ПК разработчика)': '(measured on the developer’s PC)',
  'постоянных проверок в покое: о новых окнах ArWi узнаёт от самой Windows': 'constant checks when idle: Windows itself tells ArWi about new windows',
  'Веб проверен на собственном опыте': 'The web was tried first-hand',
  'Первая версия ArWi рисовала интерфейс встроенным браузером — так делают многие. Она потребляла около 600 МБ оперативной памяти, грузила процессор и тормозила всё вокруг. Поэтому ArWi переписан целиком на собственном нативном ядре: каждое окно, панель и виджет рисуются напрямую видеокартой.':
    'The first version of ArWi drew its interface with a built-in browser — many apps do. It used about 600 MB of RAM, loaded the CPU and slowed everything around it. So ArWi was rewritten from scratch on its own native core: every window, panel and widget is drawn directly by the graphics card.',
  'Встроенный браузер (WebView)': 'Built-in browser (WebView)',
  'Нативное ядро ArWi': 'ArWi native core',
  'Схема: сколько слоёв стоит между вашим кликом и картинкой': 'Diagram: how many layers sit between your click and the picture',
  'Спит, когда его не видно.': 'Sleeps when you can’t see it.',
  'Под игрой или развёрнутым окном панели засыпают, видео-обои встают на паузу. Погас экран или заблокирован компьютер — останавливаются и фоновые обновления.':
    'Under a game or a maximised window the panels go to sleep and video wallpapers pause. When the screen turns off or the PC is locked, background updates stop too.',
  'События вместо опросов.': 'Events instead of polling.',
  'Открыли окно, переключили стол, поставили программу — Windows сама сообщает об этом ArWi. Никаких таймеров «раз в секунду».':
    'Opened a window, switched desktops, installed a program — Windows tells ArWi itself. No “once a second” timers.',
  'Энергоэффективный режим.': 'Power-efficient mode.',
  'Процессы ArWi помечены для Windows как фоновые и работают на экономичных ядрах. На батарее обои снижают частоту кадров.':
    'ArWi processes are marked as background work, so Windows runs them on its efficient cores. On battery the wallpaper lowers its frame rate.',
  'Не лезет в игры.': 'Stays out of games.',
  'В игры, античиты и программы из Store модули ArWi не загружаются вовсе — ввод в игре не страдает.':
    'ArWi modules are never loaded into games, anti-cheats or Store apps — your in-game input is untouched.',
  'Энергосбережение по пунктам.': 'Power saving, point by point.',
  'Заморозить анимации, реже обновлять виджеты, отключить фоновые превью — выбираете сами, чем пожертвовать.':
    'Freeze animations, update widgets less often, turn off background previews — you choose what to give up.',

  // builder section
  'Конструктор': 'Builder',
  'Соберите свой рабочий стол': 'Build your own desktop',
  'Упрощённый макет, но с настоящими темами, обоями и анимациями ArWi. Щёлкайте по бару, логотипу и лупе, таскайте окна, наводите на значки.':
    'A simplified mock-up, but with ArWi’s real themes, wallpapers and animations. Click the bar, the logo and the magnifier, drag windows around, hover over the icons.',
  'Здесь вы можете примерно посмотреть, какие рабочие столы можно собрать. Это упрощённый макет, и настройки здесь урезаны до основных. Настоящей кастомизации в ArWi намного больше: почти всё, что вы видите здесь (цвета, скругление, все модули, обои), можно выключить, настроить и поменять.':
    'Here you can get a rough idea of which desktops you can put together. This is a simplified mock-up, and the settings here are cut down to the basics. ArWi’s real customisation goes much further: almost everything you see here (colours, corner rounding, every module, the wallpaper) can be turned off, configured and changed.',
  'На телефоне макет мелкий: приблизьте его пальцами или откройте сайт на компьютере.': 'On a phone the mock-up is small: pinch to zoom or open the site on a computer.',
  'Развернуть окно': 'Maximise window',
  'Вернуть окно': 'Restore window',
  'Случайный стол': 'Random desktop',
  'Сбросить': 'Reset',
  'Ссылка на мою сборку': 'Link to my build',
  'Тема': 'Theme', 'Бар': 'Bar', 'Виджеты': 'Widgets', 'Обои': 'Wallpaper', 'Ещё': 'More',

  // themes (names and descriptions from ArWi)
  'Морозная северная палитра, матовое стекло, холодный frost': 'A frosty northern palette, matte glass, cold frost',
  'Алый': 'Scarlet',
  'Чёрно-алый шёлк: глубокий багрянец, тёмные панели, яркий красный акцент': 'Black and scarlet silk: deep crimson, dark panels, a bright red accent',
  'Лайм': 'Lime',
  'Тёмная зелень и сочный лайм: мягкие скругления, светлые рамки, градиентные полосы': 'Dark greens and juicy lime: soft corners, light borders, gradient bars',
  'Пиксель · Янтарь': 'Pixel · Amber',
  'Ретро-пиксельный фон в тёплом янтарном моноцвете': 'A retro pixel backdrop in warm amber monochrome',
  'TUI-эстетика: btop / cava. Моно-шрифт, боксы, квадратные углы': 'TUI style: btop / cava. Mono font, boxes, square corners',
  'Мягкие пастельные тона, крупные скругления, уютное стекло': 'Soft pastels, big rounded corners, cosy glass',
  'Глубокий индиго с неоновым свечением акцентов': 'Deep indigo with neon-glowing accents',
  'Светлая тёплая бумага, приглушённые роза/ирис/сосна': 'Light warm paper, muted rose, iris and pine',
  'Тёплая бумага, чёрные 2px рамки, твёрдые тени, один кричащий акцент': 'Warm paper, black 2px borders, hard shadows, one loud accent',
  'Хвойная ночь': 'Pine Night',
  'Тёмная тема с зелёным акцентом: прямые углы, жёсткие тени, градиентные полосы': 'A dark theme with a green accent: square corners, hard shadows, gradient bars',
  'Ночной город': 'Night City',
  'Тёмная тема с бирюзовым акцентом: крупные скругления, жёсткие тени, градиентные полосы': 'A dark theme with a turquoise accent: big rounded corners, hard shadows, gradient bars',
  'Рассвет': 'Dawn',
  'Светлая тема с синим акцентом: крупные скругления, свечение вместо теней, неоновые полосы': 'A light theme with a blue accent: big rounded corners, glow instead of shadows, neon bars',
  'Бумага и тушь': 'Paper & Ink',
  'Светлая тема с оранжевым акцентом: прямые углы, жёсткие тени, градиентные полосы': 'A light theme with an orange accent: square corners, hard shadows, gradient bars',

  // builder controls
  'Встроенные темы': 'Built-in themes', '13 штук': '13 of them',
  'Акцент': 'Accent', 'Акцент темы': 'Theme accent', 'Свой цвет': 'Your own colour', 'Свой цвет акцента': 'Your own accent colour',
  'Встроенные темы в ArWi не испортить: любая правка создаёт вашу копию темы — «Настроить под себя».': 'You can’t spoil a built-in theme in ArWi: any change makes your own copy of it — “Make it mine”.',
  'Сейчас это': 'This is now',
  '. В ArWi её можно сохранить, экспортировать в файл и поделиться.': '. In ArWi you can save it, export it to a file and share it.',
  'Скругление карточек': 'Card rounding', 'Плотность карточек': 'Card opacity',
  'Тень': 'Shadow', 'Нет': 'None', 'Мягкая': 'Soft', 'Жёсткая': 'Hard', 'Свечение': 'Glow',
  'Заголовки карточек': 'Card titles', 'Обычные': 'Regular', 'Моно [ TUI ]': 'Mono [ TUI ]', 'КАПС': 'CAPS',
  'Показывать бар': 'Show the bar', 'вместо панели задач Windows': 'instead of the Windows taskbar',
  'Вид полосы': 'Bar look', 'С подписью': 'Labelled',
  'Край экрана': 'Screen edge', 'Снизу': 'Bottom', 'Сверху': 'Top', 'Слева': 'Left', 'Справа': 'Right',
  'Длина': 'Length', 'Толщина': 'Thickness', 'Скругление': 'Rounding', 'Прозрачность': 'Transparency',
  'Цвет бара': 'Bar colour', 'Как акцент темы': 'Same as theme accent',
  'Градиент': 'Gradient', 'из цветов темы': 'from the theme colours',
  'Dock-анимация значков': 'Dock icon animation', 'значок под курсором растёт волной': 'the icon under the cursor swells in a wave',
  'Пиковый масштаб': 'Peak size',
  'Пиковый масштаб. В ArWi значки могут вырасти до 500% и выйти за пределы бара.': 'Peak size. In ArWi icons can grow up to 500% and spill out of the bar.',
  'Под развёрнутым окном': 'Under a maximised window', 'Ничего': 'Stay', 'Полоска': 'Strip', 'Скрывать': 'Hide',
  'Нажмите «Развернуть окно» под макетом и подведите мышь к краю — бар выедет с лёгкой инерцией.': 'Press “Maximise window” below the mock-up and move the mouse to the edge — the bar slides out with a light bounce.',
  'Анимация всплывающих окон': 'Popup animation', 'Масштаб': 'Scale', 'Выезд': 'Slide', 'Проявление': 'Fade', 'Без': 'None',
  'Длительность': 'Duration',
  'Одна анимация на Win-панель, поиск, превью окон и столов. Щёлкните логотип или лупу на баре.': 'One animation for the Win panel, search, window and desktop previews. Click the logo or the magnifier on the bar.',
  'Панель виджетов': 'Widget panel', 'Большие часы на столе': 'Big clock on the desktop',
  'Виджеты на панели': 'Widgets on the panel', 'щёлкните, чтобы включить': 'click to turn on',
  'В ArWi есть ещё GitHub, Discord, статусы сайтов, калькулятор, Bash-заготовки и запуск приложений.': 'ArWi also has GitHub, Discord, website status, a calculator, Bash snippets and an app launcher.',
  'Край': 'Edge', 'Скрытие панели': 'Panel hiding', 'Всегда видна': 'Always shown',
  'В режимах «Полоска» и «Скрывать» панель выезжает, когда мышь у края экрана. Стрелка сбоку сворачивает её целиком.': 'In “Strip” and “Hide” the panel slides out when the mouse reaches the screen edge. The arrow on its side folds it away completely.',
  'Источник': 'Source', 'Обои темы': 'Theme wallpaper', 'Галерея': 'Gallery', 'Свой файл': 'Your file', 'обои встроенных тем': 'wallpapers of the built-in themes',
  'видео-версия обоев, где она есть': 'the video version, where there is one',
  'У этих обоев есть живая версия: видео декодирует видеокарта, под игрой оно встаёт на паузу.': 'This wallpaper has a live version: the graphics card decodes the video, and it pauses under a game.',
  'У этих обоев нет живой версии — выберите Nord, Пиксель, Catppuccin, Tokyo, Gruvbox, Rosé Pine или Brutalist.': 'This wallpaper has no live version — pick Nord, Pixel, Catppuccin, Tokyo, Gruvbox, Rosé Pine or Brutalist.',
  'Загрузить свою картинку': 'Upload your own picture',
  'Картинка остаётся только в этой вкладке браузера и никуда не отправляется.': 'The picture stays in this browser tab only and is not sent anywhere.',
  'щёлкните папку на макете': 'click a folder on the mock-up', 'Форма плитки': 'Tile shape',
  'Скруглённая': 'Rounded', 'Круг': 'Circle', 'Капсула': 'Capsule', 'Шестиугольник': 'Hexagon', 'Срезанные углы': 'Cut corners',
  'Окна': 'Windows', 'Магнит': 'Magnet', 'окна прилипают к краям и друг к другу': 'windows snap to edges and to each other',
  'Дистанция притягивания': 'Snap distance', 'Инерция': 'Inertia', 'брошенное окно доезжает и тормозит': 'a thrown window glides on and slows down',
  'Цветная рамка окон': 'Coloured window border', 'цвет акцента темы': 'in the theme accent colour',
  'Рабочие столы': 'Desktops',
  'Наведите на номер стола на баре — появится список его окон. Переключение мгновенное, без анимации. Окно можно перетащить прямо на номер другого стола.':
    'Hover over a desktop number on the bar to see its windows. Switching is instant, with no animation. A window can be dragged right onto another desktop’s number.',

  // mock desktop
  'Игры': 'Games', 'Работа': 'Work', 'Медиа': 'Media',
  'Погода': 'Weather', 'Облачно': 'Cloudy', 'Влажность 81% · ветер 3 м/с': 'Humidity 81% · wind 3 m/s', 'Восход 08:02 · закат 16:24': 'Sunrise 08:02 · sunset 16:24',
  'Заметка': 'Note', 'Купить молоко': 'Buy milk', 'Проверить сервер': 'Check the server', 'Позвонить дизайнеру': 'Call the designer',
  'Плеер': 'Player', 'Ресурсы ArWi': 'ArWi resources', 'Ресурсы': 'Resources', 'Помодоро': 'Pomodoro', 'Старт': 'Start', 'Пауза': 'Pause', 'Стоп': 'Stop',
  'Календарь': 'Calendar', 'Пн': 'Mo', 'Вт': 'Tu', 'Ср': 'We', 'Чт': 'Th', 'Пт': 'Fr', 'Сб': 'Sa', 'Вс': 'Su',
  'Валюты': 'Currencies', 'Быстрые вставки': 'Quick snippets', 'Приветствие': 'Greeting', 'Привет!': 'Hi!', 'Спасибо': 'Thanks', 'Спасибо!': 'Thank you!',
  'Чек-лист': 'Checklist', 'Обновить драйверы': 'Update drivers', 'Подписаться на канал': 'Join the channel', 'Секундомер': 'Stopwatch',
  'Пусто': 'Empty', 'Включите виджеты в настройках справа': 'Turn widgets on in the settings',
  'Свернуть панель': 'Fold the panel',
  'Заметки.txt — Блокнот': 'Notes.txt — Notepad', 'Файл': 'File', 'Правка': 'Edit', 'Вид': 'View',
  'Перетащите это окно за заголовок.': 'Drag this window by its title bar.',
  'Оно прилипнет к краю экрана и к другим окнам, а если бросить его в движении — доедет по инерции.': 'It snaps to the screen edge and to other windows, and if you let go while moving it glides on by inertia.',
  'Бросьте окно на номер стола на баре, чтобы перенести его на другой стол.': 'Drop the window on a desktop number on the bar to move it to another desktop.',
  'Калькулятор': 'Calculator', 'Проводник': 'File Explorer', 'Блокнот': 'Notepad', 'Музыка': 'Music', 'Терминал': 'Terminal',
  'Параметры': 'Settings', 'Диспетчер задач': 'Task Manager', 'Командная строка': 'Command Prompt', 'Диспетчер': 'Task', 'Командная': 'Command',
  'Win-панель': 'Win panel', 'Поиск · Win+S': 'Search · Win+S', 'Поиск': 'Search', 'Показать рабочий стол': 'Show desktop',
  'Скрытые значки': 'Hidden icons', 'Язык ввода': 'Input language', 'Сеть': 'Network', 'Громкость: 60%': 'Volume: 60%',
  'Поиск приложений': 'Search apps', 'Закреплённые виджеты · Win': 'Pinned widgets · Win', 'Питание': 'Power',
  'Недавние приложения ниже. Попробуйте набрать название в неправильной раскладке:': 'Recent apps are below. Try a name typed in the wrong keyboard layout (Russian):',
  'или': 'or',
  'Открыть': 'Open', 'От администратора': 'Run as administrator', 'Открыть расположение': 'Open file location', 'Закрепить на баре': 'Pin to the bar', 'Удалить': 'Uninstall',
  'найдено по другой раскладке': 'found through the other layout', 'Приложение': 'App', 'Ничего не нашлось': 'Nothing found',
  'Пусто — окон нет': 'Empty — no windows', 'Закреплено · щёлкните, чтобы запустить': 'Pinned · click to launch',

  // toasts
  'В ArWi «+» создаёт новый рабочий стол': 'In ArWi “+” creates a new desktop',
  'Щелчок по часам открывает календарь': 'Clicking the clock opens the calendar',
  'Скопировано в буфер': 'Copied to the clipboard',
  'Здесь меню питания: сон, перезагрузка, выключение': 'This is the power menu: sleep, restart, shut down',
  'Действие с приложением': 'App action',
  'На этом столе нет окон — откройте Блокнот с бара': 'No windows on this desktop — open Notepad from the bar',
  'Подведите мышь к краю экрана — бар выедет': 'Move the mouse to the screen edge — the bar slides out',
  'Сборка сброшена': 'Build reset',
  'Ссылка на сборку скопирована': 'Link to your build copied',
  'Ссылка на сборку — в адресной строке': 'The link to your build is in the address bar',

  // themes section
  'Встроенные темы — и это верхушка айсберга': 'Built-in themes — and that’s the tip of the iceberg',
  'Тема в ArWi — это целый образ: палитра, стиль карточек, обои, логотип и форма бара, оформление папок и даже системных меню. Сменили тему — сменился весь стол. Нажмите на любую, чтобы примерить её в демо.':
    'A theme in ArWi is a whole look: palette, card style, wallpaper, the bar’s logo and shape, folder styling and even system menus. Change the theme and the whole desktop changes. Click any of them to try it in the demo.',
  'Вживую': 'Live',
  'Это не макет: все темы подряд на настоящем рабочем столе с ArWi. Бар, обои и мини-папки меняются вместе с темой.': 'Not a mock-up: every theme in a row on a real desktop running ArWi. The bar, wallpaper and mini-folders change with the theme.',
  'Настройте под себя': 'Make it yours',
  'Любую тему можно скопировать в свою одной кнопкой и крутить дальше:': 'Any theme can be copied into your own with one button and tweaked further:',
  'цвета, градиенты, прозрачность панелей': 'colours, gradients, panel transparency',
  'скругления, рамки, тени — мягкая, жёсткая, свечение, кольцо, блик': 'rounding, borders, shadows — soft, hard, glow, ring, sheen',
  'вид заголовков, кнопок и полос прогресса': 'the look of titles, buttons and progress bars',
  'шрифт, логотип бара, оформление мини-папок': 'font, bar logo, mini-folder styling',
  'миксер: карточки из одной темы, бар из другой': 'a mixer: cards from one theme, the bar from another',
  'Темы, которые живут': 'Themes that live',
  'Тема может сама меняться по обстоятельствам: темнеть к ночи по реальному закату, менять обои в дождь, реагировать на сезон или заряд батареи. Краски переезжают плавно, без мигания.':
    'A theme can change by itself: get darker at night following the real sunset, switch wallpaper when it rains, react to the season or the battery level. Colours shift smoothly, without flicker.',
  'Тему можно сохранить в один файл': 'A theme can be saved as a single',
  '— с обоями и даже видео внутри — и поделиться ею. Двойной щелчок по файлу ставит тему.': 'file — with the wallpaper and even video inside — and shared. Double-clicking the file installs the theme.',
  'В работе': 'In the works',
  'Тема, написанная кодом': 'A theme written in code',
  'Уже сейчас тема может нести свой стилевой лист поверх оформления. А разработчик работает над тем, чтобы тему можно было': 'Even now a theme can carry its own style sheet on top of the design. And the developer is working on letting you',
  'буквально написать кодом': 'literally write a theme in code',
  '— не только менять готовые настройки, а перестроить окна, анимации и поведение почти до неузнаваемости. Для тех, кому мало ползунков.':
    '— not just change ready-made settings, but rebuild windows, animations and behaviour almost beyond recognition. For those who find sliders too few.',
  'моя-тема.rcss': 'my-theme.rcss',
  '/* бар без скруглений, с градиентом */': '/* square bar with a gradient */',
  '/* круглые значки, которые подпрыгивают */': '/* round icons that hop */',
  '/* неоновые часы */': '/* neon clock */',

  // telegram, footer
  'Telegram-канал': 'Telegram channel',
  'Следите за ArWi': 'Follow ArWi',
  'Новости, ролики и скриншоты новых функций выходят сначала в канале. Там же будет объявлен выход в Steam. Пишите в комментариях, что хотите увидеть в ArWi, — разработчик их читает и часто отвечает.':
    'News, videos and screenshots of new features appear in the channel first. The Steam release will be announced there too. Write in the comments what you’d like to see in ArWi — the developer reads them and often replies. The channel is in Russian.',
  'QR-код канала t.me/ArWiApp': 'QR code of the channel t.me/ArWiApp',
  'Наведите камеру телефона': 'Point your phone camera here',
  'Приложение для кастомизации Windows 10 и 11. Скоро в Steam.': 'An app for customising Windows 10 and 11. Coming to Steam.',

  // pages (19.11): nav, home welcome, demo page, articles page
  'ArWi — на главную': 'ArWi — home',
  'Главная': 'Home',
  'Демо': 'Demo',
  'Статьи': 'Articles',
  'В разработке · выход в Steam': 'In development · coming to Steam',
  'В разработке · релиз в Steam': 'In development · coming to Steam',
  'Привет! Это': 'Hi! This is',
  'Приложение для кастомизации Windows 10 и 11. Свой бар вместо панели задач, панели виджетов, темы, живые обои и мини-папки. И всё это — почти без нагрузки на компьютер.':
    'An app for customising Windows 10 and 11. Its own bar instead of the taskbar, widget panels, themes, live wallpapers and mini-folders. All of it with almost no load on your PC.',
  'Следить в Telegram': 'Follow on Telegram',
  'С чего начать': 'Where to start',
  'Добро пожаловать': 'Welcome',
  'ArWi ещё в разработке': 'ArWi is still in development',
  'Скачать приложение пока нельзя. Релиз планируется в Steam.': 'You can’t download the app yet. The release is planned on Steam.',
  'Чтобы следить за разработкой и первыми узнать о выходе, подпишитесь на Telegram-канал.': 'To follow the development and be the first to hear about the release, join the Telegram channel. The channel is in Russian.',
  'Перейти в Telegram': 'Open Telegram',
  'Когда выход в Steam?': 'When is the Steam release?',
  'Что можно сделать на сайте': 'What you can do on this site',
  'Попробовать демо': 'Try the demo',
  'Упрощённая модель ArWi прямо в браузере: мало функций и настроек, но видно, что умеет приложение и как оно выглядит.':
    'A simplified model of ArWi right in your browser: few features and settings, but you can see what the app can do and how it looks.',
  'Ничего не скачивается и не устанавливается': 'Nothing is downloaded or installed',
  'Открыть окно': 'Open the window',
  'Почитать статьи': 'Read the articles',
  'Почему ArWi, а не аналоги. Когда выход в Steam и почему он платный. Сколько ресурсов он ест, что можно настроить, на чём он написан и кто его делает.':
    'Why ArWi and not the alternatives. When it comes to Steam and why it is paid. How many resources it uses, what you can customise, what it is written in and who makes it.',
  'Ответы на частые вопросы': 'Answers to common questions',
  'Следить за разработкой': 'Follow the development',
  'Новости, ролики и скриншоты новых функций выходят сначала в канале. Там же будет объявлен выход в Steam.':
    'News, videos and screenshots of new features appear in the channel first. The Steam release will be announced there too.',
  'Открыть канал': 'Open the channel',
  'МБ': 'MB',
  'оперативной памяти в среднем, когда включено всё: бар, все виджеты, все мини-папки и статичные обои.': 'of RAM on average with everything on: the bar, all widgets, all mini-folders and a static wallpaper.',
  'Всё это вместе с живыми обоями — до 200 МБ': 'All of that plus live wallpapers — up to 200 MB',
  'Подробнее о потреблении ресурсов': 'More about resource use',
  'Приложение для кастомизации Windows 10 и 11. В разработке, релиз в Steam.': 'An app for customising Windows 10 and 11. In development, coming to Steam.',

  'ArWi — демо в браузере': 'ArWi — demo in your browser',
  'Упрощённая модель ArWi прямо в браузере: темы, бар, виджеты и обои. Ничего не скачивается — ArWi ещё в разработке, релиз в Steam.':
    'A simplified model of ArWi right in your browser: themes, bar, widgets and wallpapers. Nothing is downloaded — ArWi is still in development, coming to Steam.',
  'Демо в браузере': 'Demo in your browser',
  'Упрощённая модель ArWi': 'A simplified model of ArWi',
  'Примерно понять, что умеет приложение и как оно выглядит. Щёлкайте по бару, логотипу и лупе, таскайте окна, наводите на значки, меняйте тему и бар справа.':
    'Get a rough idea of what the app can do and how it looks. Click the bar, the logo and the magnifier, drag windows, hover over icons, change the theme and the bar on the right.',
  'Важно': 'Important',
  'Здесь ничего не скачивается и не устанавливается.': 'Nothing is downloaded or installed here.',
  'Это интерактивный макет прямо на странице. Настоящий ArWi — программа для Windows 10 и 11. Она ещё в разработке, релиз планируется в Steam.':
    'This is an interactive mock-up right on the page. The real ArWi is a program for Windows 10 and 11. It is still in development; the release is planned on Steam.',
  'Функций и настроек здесь мало. В самом ArWi почти всё, что вы видите (цвета, скругление, все модули, обои), можно выключить, настроить и поменять.':
    'There are few features and settings here. In ArWi itself almost everything you see (colours, rounding, every module, wallpapers) can be turned off, tuned and changed.',
  'Что можно настроить': 'What you can customise',
  'Поделиться ссылкой': 'Share a link',
  'Демо сброшено': 'Demo reset',
  'Ссылка скопирована': 'Link copied',
  'Ссылка — в адресной строке': 'The link is in the address bar',

  'ArWi — статьи и ответы на вопросы': 'ArWi — articles and answers',
  'Почему ArWi, а не аналоги. Когда выход в Steam, сколько ресурсов ест ArWi, что в нём можно настроить, какие системы поддерживаются и на чём он написан.':
    'Why ArWi and not the alternatives. When it comes to Steam, how many resources it uses, what you can customise, which systems are supported and what it is written in.',
  'Темы статей': 'Article topics',
  'Почему ArWi, а не аналоги': 'Why ArWi and not the alternatives',
  'Главное': 'The main one',
  'Выход в Steam': 'Coming to Steam',
  'Когда и где следить': 'When, and where to follow',
  'Почему ArWi платный': 'Why ArWi is paid',
  'Зачем и сколько': 'Why, and how much',
  'И почему это не предел': 'And why that is not the limit',
  'Потребление ресурсов': 'Resource use',
  'Память, процессор, обои': 'Memory, CPU, wallpapers',
  'Поддерживаемые системы': 'Supported systems',
  'Windows 10 и 11': 'Windows 10 and 11',
  'Стек технологий': 'Technology stack',
  'C++ и своё ядро': 'C++ and its own core',
  'Кто мы?': 'Who are we?',
  'Спойлер: «мы» нет': 'Spoiler: there is no “we”',
  'Новости — в Telegram': 'News — on Telegram',
  'Дальше': 'Next',
  'Кастомизация': 'Customisation',
  'Мини-папки': 'Mini-folders',
  'Меню': 'Menus',
  'Ядро': 'Core',
  'Процессор': 'CPU',
  'Память': 'Memory',
  'Свои темы': 'Your own themes',
  'Живые темы': 'Living themes',

  // page meta
  'ArWi — рабочий стол Windows, собранный под вас': 'ArWi — your Windows desktop, built your way',
  'ArWi — приложение для кастомизации Windows: свой бар, панели виджетов, темы, обои и мини-папки. Нативное ядро без WebView — красиво и легко для системы.':
    'ArWi is an app for customising Windows: its own bar, widget panels, themes, wallpapers and mini-folders. A native core with no WebView — beautiful and light on your system.',

  // ===== hub (07.12) =====
  'Ar — ArWi, Arsound и моды RimWorld': 'Ar — ArWi, Arsound and RimWorld mods',
  'Три проекта одного автора: ArWi — рабочий стол Windows, Arsound — SoundCloud без рекламы на Android, моды для RimWorld. Arsound и моды бесплатны, ArWi выйдет в Steam.':
    'Three projects by one author: ArWi — a Windows desktop, Arsound — SoundCloud without ads on Android, RimWorld mods. Arsound and the mods are free; ArWi is coming to Steam.',
  'ArWi, Arsound и моды RimWorld на одном сайте. Нажмите на проект — откроется его страница.':
    'ArWi, Arsound and RimWorld mods on one site. Click a project and its page opens.',
  'К содержанию': 'Skip to content',
  'Проекты': 'Projects',
  'Три проекта · один автор': 'Three projects · one author',
  'Выберите': 'Choose a',
  'проект': 'project',
  'ArWi для Windows, Arsound для Android и моды для RimWorld живут на одном сайте. Нажмите на нужный проект — и откроется его страница.':
    'ArWi for Windows, Arsound for Android and RimWorld mods live on one site. Click the project you need and its page opens.',
  'Бесплатно': 'Free',
  'Arsound и моды RimWorld': 'Arsound and RimWorld mods',
  'Открытый код': 'Open source',
  'Arsound и часть модов': 'Arsound and some of the mods',
  'В разработке': 'In development',
  'ArWi · выход в Steam': 'ArWi · coming to Steam',
  'Один автор': 'One author',
  'без студии': 'no studio',
  'Открыть проект': 'Open a project',
  'Или посмотрите все проекты ниже': 'Or look at every project below',
  'Другие проекты': 'Other projects',
  'Свой рабочий стол для Windows 10 и 11': 'Your own desktop for Windows 10 and 11',
  'ArPerfidy и небольшие моды': 'ArPerfidy and small mods',
  'SoundCloud без рекламы на Android': 'SoundCloud without ads on Android',
  'SoundCloud без рекламы: скачивание, своя музыка, «Моя волна».': 'SoundCloud without ads: downloads, your own music, “My Wave”.',
  'Свой бар, виджеты, темы и живые обои вместо панели задач.': 'Your own bar, widgets, themes and live wallpapers instead of the taskbar.',
  'Моды RimWorld': 'RimWorld mods',
  'Небольшие моды и большое семейство ArPerfidy.': 'Small mods and the big ArPerfidy family.',
  'Следить за новостями': 'Follow the news',
  'Три проекта, один автор': 'Three projects, one author',
  'Разные вещи для разных мест: телефон, рабочий стол Windows и колония на краю галактики. Общее у них одно — сделаны без рекламы и навязывания.':
    'Different things for different places: a phone, a Windows desktop and a colony at the edge of the galaxy. They share one thing — made without ads or pushing.',
  'Android · бесплатно': 'Android · free',
  'Музыка без рекламы': 'Music without ads',
  'Мод для SoundCloud: скачивание треков, своя музыка с телефона, «Моя волна» и плеер с эффектами. Скачанное играет без интернета.':
    'A mod for SoundCloud: track downloads, your own music from the phone, “My Wave” and a player with effects. Downloads play without the internet.',
  'APK в Telegram': 'APK on Telegram',
  'Открыть Arsound': 'Open Arsound',
  'Windows 10 и 11 · в разработке': 'Windows 10 and 11 · in development',
  'Свой рабочий стол': 'Your own desktop',
  'Бар вместо панели задач, панели виджетов, темы, живые обои и мини-папки. Нативное ядро на C++ без браузера внутри — и почти без нагрузки.':
    'A bar instead of the taskbar, widget panels, themes, live wallpapers and mini-folders. A native C++ core with no browser inside — and almost no load.',
  'Темы и виджеты': 'Themes and widgets',
  'Открыть ArWi': 'Open ArWi',
  'RimWorld · бесплатно': 'RimWorld · free',
  'Моды для колонии': 'Mods for the colony',
  'Небольшие моды, которые убирают раздражающее, и ArPerfidy — большая история с рассказчицей, шпионами и живыми поселениями.':
    'Small mods that remove the annoying bits, and ArPerfidy — a big story with a storyteller, spies and living settlements.',
  'Открыть моды': 'Open the mods',
  'Моды · Steam Workshop': 'Mods · Steam Workshop',
  'Windows · Steam': 'Windows · Steam',
  'Android · Telegram и GitHub': 'Android · Telegram and GitHub',
  'Общее': 'Shared',
  'Ничего лишнего': 'Nothing extra',
  'Здесь нет ничего, кроме описаний, возможностей и ссылок туда, где всё это можно получить.':
    'Nothing here but descriptions, features and links to where you can get it all.',
  'Ничего не мешает': 'Nothing gets in the way',
  'Ни баннеров, ни аудиорекламы, ни навязанных подписок. Arsound и моды RimWorld бесплатны; ArWi выйдет в Steam.':
    'No banners, no audio ads, no pushed subscriptions. Arsound and the RimWorld mods are free; ArWi is coming to Steam.',
  'Можно проверить': 'You can check it',
  'Arsound открыт полностью, у части модов RimWorld исходники тоже на GitHub: можно собрать самому, проверить код и предложить правку. Код ArWi закрыт.':
    'Arsound is fully open source and some RimWorld mods have their source on GitHub too: you can build them yourself, read the code and suggest a fix. ArWi’s code is closed.',
  'Один разработчик': 'One developer',
  'Проекты делает один разработчик. Бесплатные он делает для сообщества, платные помогают ему продолжать работу.':
    'One developer makes the projects. He makes the free ones for the community; the paid ones help him keep working.',
  'Связь': 'Contact',
  'Новости и обратная связь': 'News and feedback',
  'Обновления выходят в Telegram, код и вопросы — на GitHub. Пишите, что сломалось и чего не хватает.':
    'Updates come to Telegram, code and questions go to GitHub. Tell me what broke and what is missing.',
  'ArWi в Telegram': 'ArWi on Telegram',
  'Arsound в Telegram': 'Arsound on Telegram',
  'Проекты одного автора: ArWi, Arsound и моды RimWorld. Сделано без студии.':
    'Projects by one author: ArWi, Arsound and RimWorld mods. Made without a studio.',
  'Что умеет': 'What it can do',
  'Узнать о приложении': 'About the app',
  'Когда выйдет': 'When it comes out',
  'Скачать моды': 'Download the mods',
  'Про ArPerfidy': 'About ArPerfidy',

  // ===== Arsound =====
  'Arsound — SoundCloud без рекламы на Android': 'Arsound — SoundCloud without ads on Android',
  'Arsound — мод для SoundCloud на Android: без рекламы и подписок, скачивание треков, своя музыка, «Моя волна», плеер и темы. APK в Telegram, код на GitHub.':
    'Arsound is a mod for SoundCloud on Android: no ads or subscriptions, track downloads, your own music, “My Wave”, a player and themes. APK on Telegram, code on GitHub.',
  'без рекламы': 'without ads',
  'Android · SoundCloud без рекламы': 'Android · SoundCloud without ads',
  'ни баннеров, ни аудио': 'no banners, no audio',
  'скачанное играет без сети': 'downloads play without the network',
  'файлы с телефона': 'files from the phone',
  'на GitHub': 'on GitHub',
  'Мод для SoundCloud на Android: ни рекламы, ни предложений подписки. Скачивайте треки, слушайте без интернета, добавляйте свою музыку и включайте «Мою волну».':
    'A mod for SoundCloud on Android: no ads, no subscription prompts. Download tracks, listen offline, add your own music and turn on “My Wave”.',
  'Скачать APK': 'Download the APK',
  'Исходный код': 'Source code',
  'версия': 'version',
  '64-битный телефон': '64-bit phone',
  'система': 'system',
  'офлайн-треки': 'offline tracks',
  'Больше, чем «без рекламы»': 'More than “without ads”',
  'Arsound — не отдельный плеер, а патчи к настоящему SoundCloud. Приложение, аккаунт, лайки и плейлисты остаются вашими; меняется то, что мешает.':
    'Arsound is not a separate player but patches for the real SoundCloud. The app, your account, likes and playlists stay yours; what gets in the way is gone.',
  'Реклама': 'Ads',
  'Без рекламы и Go': 'No ads and no Go',
  'Ни аудиорекламы между треками, ни баннеров, ни экранов подписки. Вкладку Upgrade можно убрать совсем.':
    'No audio ads between tracks, no banners, no subscription screens. The Upgrade tab can be removed entirely.',
  'Скачивание': 'Downloads',
  'Треки навсегда': 'Tracks forever',
  'Скачивайте треки и целые плейлисты в': 'Download tracks and whole playlists to',
  'Музыка/Arsound': 'Music/Arsound',
  '. Скачанное играет из файла — без сети, трафика и ожидания.': '. Downloads play from a file — no network, traffic or waiting.',
  'Своя музыка': 'Your own music',
  'Импорт файлов с телефона, папка-наблюдатель и перенос плейлистов из Яндекс Музыки, VK и YouTube Music.':
    'Import files from the phone, watch a folder and move playlists over from Yandex Music, VK and YouTube Music.',
  'Моя волна': 'My Wave',
  '«Моя волна»': '“My Wave”',
  'Бесконечная подборка по вкусу из SoundCloud, Last.fm и Deezer. Учится на лайках и дослушанных треках, не повторяет перезаливы.':
    'An endless mix tuned to your taste from SoundCloud, Last.fm and Deezer. It learns from likes and finished tracks and skips re-uploads.',
  'Звук под себя': 'Sound your way',
  'Пресеты эквалайзера, преамп, slowed и sped up, реверб, бас, плавные переходы, таймер сна и текст песни.':
    'Equaliser presets, preamp, slowed and sped up, reverb, bass, smooth transitions, a sleep timer and lyrics.',
  'Оформление': 'Looks',

  'Свои анимации, обои из Wallhaven и Wikimedia Commons, шрифт, иконка и карточки. Каждая тема меняет не только цвет.':
    'Its own animations, wallpapers from Wallhaven and Wikimedia Commons, font, icon and cards. Each theme changes more than colour.',
  'Офлайн': 'Offline',
  'Скачал — и не зависишь от сети': 'Downloaded — and free of the network',
  'Метро, самолёт, дача с плохим сигналом: музыка остаётся. Arsound хранит файлы на телефоне и открывает библиотеку из памяти, а не из сети.':
    'The metro, a plane, a country house with a weak signal: the music stays. Arsound keeps files on the phone and opens the library from memory, not the network.',
  'Плейлисты, лайки и обложки библиотеки открываются без интернета': 'Playlists, likes and library artwork open without the internet',
  'Следующий трек загружается заранее: даже при плохом соединении вы не заметите разницы': 'The next track loads ahead of time: even on a weak connection you will not notice the difference',
  'Скачанное играет и при глушении или блокировке интернета': 'Downloads keep playing when the internet is throttled or blocked',
  'Скачанное не удаляется, даже если трек удалён с сервиса': 'Downloads stay even if the track is removed from the service',
  'Без сети': 'No network',
  'скачанные треки и своя музыка играют из файла': 'downloaded tracks and your own music play from a file',
  'Без рекламы': 'No ads',
  'ни аудио, ни баннеров, ни Go': 'no audio, no banners, no Go',
  'Без подписки': 'No subscription',
  'скачивание работает без Go и Go+': 'downloads work without Go and Go+',
  'Без потерь': 'No losses',
  'неудачная загрузка не считается скачанной': 'a failed download never counts as downloaded',
  'Установка': 'Installation',
  'Как установить': 'How to install',
  'Проще всего — готовый APK из Telegram. Собрать самому можно прямо на телефоне, без компьютера.':
    'The easiest way is the ready-made APK from Telegram. You can also build it on the phone itself, with no computer.',
  'Скачайте APK': 'Download the APK',
  'Готовые сборки каждой версии лежат в Telegram-канале': 'Ready-made builds of every version are in the Telegram channel',
  '. Установите файл как обычное приложение.': '. Install the file like a normal app.',
  'Или соберите сами': 'Or build it yourself',
  'Установите': 'Install',
  'и': 'and',
  'загрузчики': 'downloaders',
  '. В «Патчах» добавьте ссылку': '. In “Patches”, add the link',
  'Пропатчите SoundCloud': 'Patch SoundCloud',
  'В Manager откройте «Приложения» → SoundCloud → «Патч». Он сам скачает нужную версию SoundCloud, пропатчит и предложит установить.':
    'In Manager open “Apps” → SoundCloud → “Patch”. It downloads the right SoundCloud version, patches it and offers to install.',
  'Нужен 64-битный телефон.': 'You need a 64-bit phone.',
  'SoundCloud выходит только с 64-битными библиотеками. Если ваша версия Android старее поддерживаемой, есть экспериментальный патч. Оригинальный SoundCloud удалять не нужно: Arsound встаёт отдельным приложением.':
    'SoundCloud ships 64-bit libraries only. If your Android version is older than the supported one, there is an experimental patch. You do not need to remove the original SoundCloud: Arsound installs as a separate app.',
  'Подробная инструкция в последнем релизе': 'Detailed instructions in the latest release',
  'Вопросы': 'Questions',
  'Коротко о частом': 'Quick answers',
  '«Недоступно в вашей стране», хотя в оригинале трек играет': '“Not available in your country”, though the track plays in the original',
  'Откройте Настройки → Arsound → Обновления и данные → «Сбросить данные SoundCloud». Сброс займёт несколько секунд. Вход в аккаунт, настройки Arsound и импортированная музыка сохранятся.':
    'Open Settings → Arsound → Updates and data → “Reset SoundCloud data”. It takes a few seconds. Your account login, Arsound settings and imported music stay.',
  'Android спрашивает, чем открыть ссылку SoundCloud': 'Android asks what should open a SoundCloud link',
  'Выберите Arsound. Если он не появляется в списке, включите «Открывать ссылки SoundCloud в Arsound» в Настройках → Arsound → Оформление и добавьте адреса soundcloud.com в системном окне.':
    'Pick Arsound. If it is not in the list, turn on “Open SoundCloud links in Arsound” in Settings → Arsound → Looks and add soundcloud.com addresses in the system window.',
  'Можно ли слушать без интернета?': 'Can I listen without the internet?',
  'Да. Скачанные треки, своя музыка и импортированные файлы играют из памяти телефона. Плейлисты, лайки и обложки библиотеки тоже открываются без сети.':
    'Yes. Downloaded tracks, your own music and imported files play from the phone’s storage. Playlists, likes and library artwork also open without the network.',
  'Нужен ли компьютер?': 'Do I need a computer?',
  'Нет. Готовый APK ставится с телефона, а ReVanced Manager собирает патчи прямо на нём. Компьютер нужен только для сборки из исходников.':
    'No. The ready-made APK installs from the phone, and ReVanced Manager builds the patches right on it. A computer is only needed to build from source.',
  'Где взять': 'Where to get it',
  'Скачать Arsound': 'Download Arsound',
  'APK каждой версии — в Telegram. Код, патчи и релизы — на GitHub. Ошибки и идеи присылайте в бот.':
    'The APK for every version is on Telegram. Code, patches and releases are on GitHub. Send bugs and ideas to the bot.',
  'Неофициальный мод SoundCloud для Android. Не связан с SoundCloud и ReVanced. Бесплатно и с открытым кодом.':
    'An unofficial SoundCloud mod for Android. Not affiliated with SoundCloud or ReVanced. Free and open source.',

  // ===== RimWorld =====
  'Моды для RimWorld — ArPerfidy и небольшие моды': 'RimWorld mods — ArPerfidy and small mods',
  'Моды для RimWorld: семейство ArPerfidy, Speed Please, Implant Salvage, Item Reroll, Mod Folders, Odyssey Russian Fix и старые небольшие моды. Бесплатно в Steam Workshop.':
    'RimWorld mods: the ArPerfidy family, Speed Please, Implant Salvage, Item Reroll, Mod Folders, Odyssey Russian Fix and the older small mods. Free on Steam Workshop.',
  'Рассказчица Belial, шпионы, живые поселения и умные бои. Плюс моды, которые убирают раздражающее. Бесплатно, на русском и английском.':
    'The storyteller Belial, spies, living settlements and smart combat. Plus mods that remove the annoying bits. Free, in Russian and English.',
  'RimWorld · Steam Workshop': 'RimWorld · Steam Workshop',
  'семейство модов': 'mod family',
  'где скачать': 'where to get them',
  'все моды': 'every mod',
  'Моды для': 'Mods for',
  'ArPerfidy — одна большая игра из нескольких частей: рассказчица со своим адом, шпионы, живые поселения и умные бои. Рядом — небольшие моды, которые убирают раздражающее.':
    'ArPerfidy is one big game in several parts: a storyteller with her own hell, spies, living settlements and smart combat. Next to it — small mods that remove the annoying bits.',
  'Коллекция ArPerfidy': 'ArPerfidy collection',
  'Все моды': 'All mods',
  'части ArPerfidy': 'ArPerfidy parts',
  'языки': 'languages',
  'Семейство ArPerfidy': 'The ArPerfidy family',
  'рассказчица': 'storyteller',
  'шпионы и допросы': 'spies and interrogations',
  'живые поселения': 'living settlements',
  'умные бои': 'smart combat',
  'Одно семейство · одна игра': 'One family · one game',
  'Одна игра из нескольких частей': 'One game in several parts',
  'Каждая часть работает и сама по себе, но вместе они задуманы как одно целое. Settlements и Minds идут при любом рассказчике; Spies и собственная работа Belial требуют рассказчицу Belial. Проще всего поставить всё сразу коллекцией.':
    'Each part works on its own, but together they are meant as one whole. Settlements and Minds run under any storyteller; Spies and Belial’s own work need the storyteller Belial. The easiest way is to install everything at once from the collection.',
  'Рассказчица · нужен Harmony': 'Storyteller · needs Harmony',
  'Рассказчица со своим адом: три уровня жестокости, усиленные рейды, осады с миномётами, псайкеры и режим ответственности с честными сохранениями. Ничего не объявляет — просто делает угрозы умнее.':
    'A storyteller with her own hell: three brutality levels, stronger raids, sieges with mortars, psykers and an accountability mode with honest saves. She announces nothing — she just makes threats smarter.',
  'Нужна всем частям': 'Required by every part',
  'Шпионы · нужна Belial': 'Spies · needs Belial',
  'Среди новых поселенцев бывают не те, за кого себя выдают: отравленная еда, испорченные турели, ложные союзники и караваны, которые просят войти. Допрос заключённого с уверенностью 95% говорит, шпион ли он.':
    'Some new settlers are not who they claim to be: poisoned food, sabotaged turrets, false allies and caravans asking to come in. Interrogating a prisoner tells you with 95% confidence whether he is a spy.',
  'Ложные союзники': 'False allies',
  'Допросы': 'Interrogations',
  'Поселения · нужна Belial': 'Settlements · needs Belial',
  'Поселения других фракций становятся местами, где живут люди: склады с товаром торговца, кухни, казармы, турели и миномёты. Добыча настоящая — всё, что продавал торговец, лежит внутри.':
    'Other factions’ settlements become places where people live: stockrooms with the trader’s goods, kitchens, barracks, turrets and mortars. The loot is real — everything the trader sold is inside.',
  'Живые базы': 'Living bases',
  'Настоящая добыча': 'Real loot',
  'Бои · нужна Belial': 'Combat · needs Belial',
  'Рейдеры читают убойные зоны и обходят их или идут сквозь стену, стреляют с лучшей позиции и не бьют своих. Защитники поселений держат места за укрытиями и выходят только на осаду или внутрь базы.':
    'Raiders read kill zones and go around them or through the wall, shoot from the best position and do not hit their own. Settlement defenders hold spots behind cover and come out only for a siege or inside the base.',
  'Умные рейды': 'Smart raids',
  'Любой рассказчик': 'Any storyteller',
  'Коллекция': 'Collection',
  'Все четыре части сразу': 'All four parts at once',
  'Подпишитесь на коллекцию ArPerfidy — Steam поставит Belial, Spies, Settlements и Minds одной подпиской.':
    'Subscribe to the ArPerfidy collection — Steam installs Belial, Spies, Settlements and Minds with one subscription.',
  'Открыть коллекцию': 'Open the collection',
  'Небольшие моды': 'Small mods',
  'Убрать раздражающее': 'Remove the annoying bits',
  'Небольшие моды. Каждый можно ставить отдельно от ArPerfidy.': 'Small mods. Each can be installed without ArPerfidy.',
  'Скорость · нужен Harmony': 'Speed · needs Harmony',
  'Разрешает скорость 2 и 3 во время опасности: нажмите кнопку скорости дважды, и игра пойдёт быстрее. Новая угроза снова ставит скорость на 1 — это защита от случайного ускорения боя.':
    'Allows speed 2 and 3 during danger: press the speed button twice and the game runs faster. A new threat sets speed back to 1 — a guard against speeding up a fight by accident.',
  'Не пишет в сохранение': 'Does not touch the save',
  'Перевод · после Odyssey': 'Translation · after Odyssey',
  'Чинит 13 строк официального русского перевода Odyssey, по которым игра придумывает имена. Имена Гильдии торговцев, гравикораблей и уникального оружия больше не ломаются в логе.':
    'Fixes 13 lines of the official Russian Odyssey translation that the game uses to invent names. Trader Guild, gravship and unique weapon names no longer break in the log.',
  'Только русский': 'Russian only',
  'Без Harmony': 'No Harmony',
  'Импланты · нужен Harmony': 'Implants · needs Harmony',
  'Труп на разделочном столе отдаёт импланты и искусственные части, которые можно было бы извлечь операцией. Растворитель смерти становится предметом: его можно вынуть из живого человека и вживить другому.':
    'A corpse on the butcher table gives back implants and artificial parts that an operation could have removed. The death dissolver becomes an item: it can be taken out of a living person and put into another.',
  'Можно добавлять в игру': 'Safe to add mid-game',
  'Предметы · режим разработчика': 'Items · development mode',
  'Кнопка «Переброс» заново бросает черты, имя, качество и материал вещи в тех же пределах, что и игра. Реликвия сохраняет всё, что задала её вера, — меняются только черты.':
    'The “Reroll” button rolls an item’s traits, name, quality and material again within the same ranges the game uses. A relic keeps everything its ideoligion set — only the traits change.',
  'Менеджер модов · нужен Harmony': 'Mod manager · needs Harmony',
  'Цветные папки прямо в менеджере модов: соберите набор под игру, включайте и выключайте его одной кнопкой, перетаскивайте моды и делитесь папками. Папки лежат в конфиге, а не в сохранениях.':
    'Colour folders right in the mod manager: build a set for a playthrough, turn it on and off with one button, drag mods and share folders. Folders live in the config, not in saves.',
  'Steam и локальные моды': 'Steam and local mods',
  'Раньше': 'Earlier',
  'Старые небольшие моды': 'Older small mods',
  'Моды, с которых всё началось. Они по-прежнему работают и обновлены под актуальные версии RimWorld.': 'The mods it all started with. They still work and are updated for current RimWorld versions.',
  'Снимает предел метаболизма −5/+5 у генов Biotech. По желанию — голод за пределом и генпаки вне предела.':
    'Removes the −5/+5 metabolism limit on Biotech genes. Optionally, hunger beyond the limit and genepacks outside it.',
  'Ксеноген, который делает +7 гемогена в день из еды. Сангвофаг может не пить кровь и не носить пакеты.':
    'A xenogene that makes +7 hemogen a day from food. A sanguophage can skip blood drinking and carrying packs.',
  'Одна операция ампутирует обе ноги или оставшуюся — без провала и штрафа к настроению.':
    'One operation amputates both legs or the remaining one — with no failure and no mood penalty.',
  'Тронутые пустотой пешки Anomaly никогда не голодают: потребность в еде у них выключена.':
    'Void-touched Anomaly pawns never go hungry: their food need is switched off.',
  'Убирает вечный штраф за шрамы у тронутых пустотой, чья вера требует шрамирования.':
    'Removes the permanent scar penalty for void-touched pawns whose ideoligion requires scarification.',
  'Как поставить': 'How to install',
  'Всё ставится через Steam Workshop. Harmony нужен почти всем модам, кроме Odyssey Fix и Item Reroll.':
    'Everything installs through Steam Workshop. Almost every mod needs Harmony, except Odyssey Fix and Item Reroll.',
  'Подпишитесь': 'Subscribe',
  'Откройте страницу мода или коллекции в Steam Workshop и нажмите «Подписаться». Steam скачает мод и включит его в список.':
    'Open the mod or collection page on Steam Workshop and press “Subscribe”. Steam downloads the mod and adds it to the list.',
  'Включите Harmony': 'Turn on Harmony',
  'Для ArPerfidy, Speed Please, Implant Salvage и Mod Folders нужен': 'ArPerfidy, Speed Please, Implant Salvage and Mod Folders need',
  '. Поставьте его первым в списке модов.': '. Put it first in the mod list.',
  'Соберите порядок': 'Set the order',
  'ArPerfidy ставьте целиком: Belial, Spies, Settlements и Minds. Odyssey Russian Fix включайте после Odyssey. Mod Folders помогает собрать всё это в папки.':
    'Install ArPerfidy whole: Belial, Spies, Settlements and Minds. Turn on Odyssey Russian Fix after Odyssey. Mod Folders helps put all of it into folders.',
  'Можно добавлять в идущую игру:': 'Safe to add to an ongoing game:',
  'Speed Please, Item Reroll и Implant Salvage ничего не пишут в сохранение. ArPerfidy и остальные лучше ставить в новую колонию или делать резервную копию сохранения.':
    'Speed Please, Item Reroll and Implant Salvage write nothing to the save. ArPerfidy and the rest are best started in a new colony, or back up the save first.',
  'Все моды в профиле Steam Workshop': 'All mods on the Steam Workshop profile',
  'Ошибки и идеи': 'Bugs and ideas',
  'Моды бесплатные, на русском и английском. О проблеме или предложении напишите в Telegram-бот — он же поможет с установкой.':
    'The mods are free, in Russian and English. Report a problem or an idea to the Telegram bot — it can help with installation too.',
  'Моды для RimWorld. Бесплатно, на русском и английском, с открытым кодом там, где он есть.':
    'Mods for RimWorld. Free, in Russian and English, open source where it exists.',

  // ===== support =====
  'Поддержать': 'Support',
  'Бот': 'Bot',
  'Поддержка': 'Support',
  'проекты': 'projects',
  'Заявки, вопросы и донаты принимает бот @ArapplicationsBot в Telegram.':
    'The @ArapplicationsBot on Telegram takes requests, questions and donations.',
  'Открыть бота': 'Open the bot',
  'Как это работает': 'How it works',
  'Заявки': 'Requests',
  'ошибки и идеи': 'bugs and ideas',
  'Донаты': 'Donations',
  'поддержка проектов': 'supporting the projects',
  'Ответ': 'Reply',
  'в Telegram': 'on Telegram',
  'Одна ссылка на всё': 'One link for everything',
  'Заявка или донат — через бота': 'A request or a donation — through the bot',
  'Бот собирает заявки по проектам, помогает с установкой и принимает добровольную поддержку.':
    'The bot collects requests about the projects, helps with installation and accepts voluntary support.',
  'Заявка': 'Request',
  'Идея': 'Idea',
  'Донат': 'Donation',
  'Сообщить о проблеме': 'Report a problem',
  'Опишите, что сломалось, и приложите подробности: бот передаст заявку разработчику.':
    'Describe what broke and add the details: the bot passes the request to the developer.',
  'Предложить идею': 'Suggest an idea',
  'Напишите, чего не хватает или что стоит изменить, — предложения тоже принимаются через бота.':
    'Write what is missing or what should change — suggestions go through the bot too.',
  'Задонатить': 'Donate',
  'Поддержать проекты деньгами можно там же, в боте. Это добровольно: бесплатные проекты остаются бесплатными.':
    'You can also support the projects with money in the same bot. It is voluntary: the free projects stay free.',
  'Открыть @ArapplicationsBot': 'Open @ArapplicationsBot',
  'Ошибки, идеи и донаты — в одном месте. Для установки и вопросов бот тоже подходит.':
    'Bugs, ideas and donations in one place. The bot also helps with installation and questions.',
  'Перейти в бота': 'Go to the bot',
  'Заявки и добровольные донаты на проекты Ar — через Telegram-бота.':
    'Requests and voluntary donations for the Ar projects go through the Telegram bot.',
  'Поддержать проекты Ar': 'Support the Ar projects',
  'Поддержать проекты Ar: заявки, ошибки, идеи и донаты через Telegram-бот @ArapplicationsBot.':
    'Support the Ar projects: requests, bugs, ideas and donations through the Telegram bot @ArapplicationsBot.',
  'Заявки, вопросы и добровольные донаты в одном месте — в Telegram-боте @ArapplicationsBot.':
    'Requests, questions and voluntary donations in one place — in the Telegram bot @ArapplicationsBot.',

  // social cards
  'Свой бар, виджеты, темы, живые обои. Нативное ядро без WebView. Соберите свой стол прямо на сайте.':
    'Its own bar, widgets, themes, live wallpapers. A native core with no WebView. Build your own desktop right on the site.',
  'Почему ArWi, а не аналоги, выход в Steam, ресурсы, кастомизация, стек технологий.':
    'Why ArWi and not the alternatives, the Steam release, resources, customisation, the tech stack.',
  'Ни рекламы, ни Go: скачивание треков, офлайн-музыка, «Моя волна» и эквалайзер. APK в Telegram, код на GitHub.':
    'No ads, no Go: track downloads, offline music, “My Wave” and an equaliser. APK on Telegram, code on GitHub.',

  // nav labels and the demo clock
  'Ar — на главную': 'Ar — home',
  'Language / Язык': 'Language',
  'Разделы сайта': 'Site sections',
  'Открыть меню': 'Open menu',
  'Проект': 'Project',
  'Цель': 'Goal',
  'суббота': 'Saturday',
  '14 ноября 2026': '14 November 2026',
};

// texts built from parts: [pattern, function returning the English text]
const PATTERNS = [
  [/^Акцент (#\w+)$/, m => `Accent ${m[1]}`],
  [/^Цвет бара (#\w+)$/, m => `Bar colour ${m[1]}`],
  [/^Обои ([\w-]+)$/, m => `Wallpaper ${m[1]}`],
  [/^(\d+) мс$/, m => `${m[1]} ms`],
  [/^Рабочий стол (\d+)$/, m => `Desktop ${m[1]}`],
  [/^(.+) · стол (\d+)$/, m => `${toEn(m[1])} · desktop ${m[2]}`],
  [/^Запуск: (.+)$/, m => `Launching: ${toEn(m[1])}`],
  [/^Окно на столе (\d+) — переключились туда$/, m => `The window is on desktop ${m[1]} — switched there`],
  [/^Окно перенесено на стол (\d+)$/, m => `Window moved to desktop ${m[1]}`],
  [/^своя тема на основе «(.+)»$/, m => `a custom theme based on “${toEn(m[1])}”`],
];
const CYR = /[А-Яа-яЁё]/;
function toEn(s) {
  if (s in EN) return EN[s];
  for (const [re, fn] of PATTERNS) { const m = s.match(re); if (m) return fn(m); }
  return s;
}

let LANG = 'en';
try { const saved = localStorage.getItem('arwi-lang'); if (saved === 'ru' || saved === 'en') LANG = saved; } catch (e) { /* storage may be off */ }

const textOrig = new WeakMap();   // text node -> Russian text
const attrOrig = new WeakMap();   // element -> { attr: Russian value }
const ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];

function swapText(node) {
  const raw = node.nodeValue;
  if (LANG === 'en') {
    if (!CYR.test(raw)) return;
    const t = raw.trim();
    const en = toEn(t);
    if (en === t) return;
    textOrig.set(node, raw);
    node.nodeValue = raw.replace(t, en);
  } else if (textOrig.has(node)) {
    node.nodeValue = textOrig.get(node);
    textOrig.delete(node);
  }
}
function swapAttrs(el) {
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v == null) continue;
    if (LANG === 'en') {
      if (!CYR.test(v)) continue;
      const en = toEn(v.trim());
      if (en === v.trim()) continue;
      const o = attrOrig.get(el) || {}; o[a] = v; attrOrig.set(el, o);
      el.setAttribute(a, en);
    } else {
      const o = attrOrig.get(el);
      if (o && a in o) el.setAttribute(a, o[a]);
    }
  }
}
function walk(root) {
  if (root.nodeType === 3) { swapText(root); return; }
  if (root.nodeType !== 1 || root.closest('script,style')) return;
  swapAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: n => n.nodeType === 1 && (n.tagName === 'SCRIPT' || n.tagName === 'STYLE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  let n;
  while ((n = w.nextNode())) n.nodeType === 3 ? swapText(n) : swapAttrs(n);
}

let busy = false;
const mo = new MutationObserver(list => {
  if (busy || LANG !== 'en') return;
  busy = true;
  for (const m of list) {
    if (m.type === 'childList') m.addedNodes.forEach(walk);
    else if (m.type === 'characterData') swapText(m.target);
  }
  busy = false;
});

const META_RU = {
  title: document.title,
  desc: document.querySelector('meta[name=description]')?.content,
  ogTitle: document.querySelector('meta[property="og:title"]')?.content,
  ogDesc: document.querySelector('meta[property="og:description"]')?.content,
};
function applyMeta() {
  document.documentElement.lang = LANG;
  document.title = LANG === 'en' ? toEn(META_RU.title) : META_RU.title;
  const d = document.querySelector('meta[name=description]');
  if (d) d.content = LANG === 'en' ? toEn(META_RU.desc) : META_RU.desc;
  const ogT = document.querySelector('meta[property="og:title"]');
  if (ogT) ogT.content = LANG === 'en' ? toEn(META_RU.ogTitle) : META_RU.ogTitle;
  const ogD = document.querySelector('meta[property="og:description"]');
  if (ogD) ogD.content = LANG === 'en' ? toEn(META_RU.ogDesc) : META_RU.ogDesc;
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === LANG));
  const ink = document.querySelector('.lang .lang-ink');
  const on = document.querySelector('.lang button.on');
  if (ink && on) { ink.style.width = on.offsetWidth + 'px'; ink.style.transform = `translateX(${on.offsetLeft - 3}px)`; }
}
function setLang(lang) {
  if (lang === LANG) return;
  document.querySelector('.lang')?.classList.add('anim');
  LANG = lang;
  try { localStorage.setItem('arwi-lang', lang); } catch (e) { /* storage may be off */ }
  busy = true;
  walk(document.body);
  busy = false;
  applyMeta();
  document.dispatchEvent(new CustomEvent('arwi:lang', { detail: lang }));
}

window.ARWI_LANG = () => LANG;
window.tr = s => (LANG === 'en' ? toEn(s) : s);   // for code that needs the text itself (search, typed code)

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
if (LANG === 'en') { busy = true; walk(document.body); busy = false; }
applyMeta();
mo.observe(document.body, { childList: true, subtree: true, characterData: true });
document.documentElement.classList.remove('i18n-wait');
addEventListener('load', applyMeta);
document.fonts?.ready.then(applyMeta);
document.fonts?.addEventListener?.('loadingdone', applyMeta);
})();
