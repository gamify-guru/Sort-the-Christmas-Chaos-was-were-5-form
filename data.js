/* Sort the Christmas Chaos v2 — lesson data (single source for app, teacher.html and ANSWER_KEY.md) */
window.CHAOS_DATA = {
  endingCode: "ELF-COOKIE-5W",
  bonusCode: "COOKIE-BONUS-7",
  fortunes: [
    ["A warm cup of cocoa is waiting for you.", "Тебя ждёт чашка тёплого какао."],
    ["Your next guess will be a lucky one.", "Твоя следующая догадка будет счастливой."],
    ["Snow will bring you a happy surprise.", "Снег принесёт тебе радостный сюрприз."],
    ["You are a brilliant little detective.", "Ты блестящий маленький детектив."],
    ["A friend will share a sweet with you.", "Друг поделится с тобой конфетой."],
    ["Your English is growing like a Christmas tree.", "Твой английский растёт, как ёлочка."],
    ["Tomorrow will be bright like a golden star.", "Завтрашний день будет ярким, как золотая звезда."],
    ["A small kindness will make a big smile.", "Маленькая доброта подарит большую улыбку."],
    ["You will find something you lost.", "Ты найдёшь то, что потерял(а)."],
    ["Good news is coming with the snow.", "Хорошие новости придут вместе со снегом."],
    ["Your laugh will make someone happy today.", "Твой смех сегодня кого-то обрадует."],
    ["A new adventure is behind the next door.", "Новое приключение ждёт за следующей дверью."],
    ["You will learn a new word and love it.", "Ты выучишь новое слово, и оно тебе понравится."],
    ["The elves think you are amazing.", "Эльфы считают, что ты потрясающий(ая)."],
    ["A gingerbread friend will visit you.", "К тебе в гости придёт пряничный друг."],
    ["Your wish is on its way.", "Твоё желание уже в пути."],
    ["Someone will say thank you to you.", "Кто-то скажет тебе спасибо."],
    ["You will be brave and kind this winter.", "Этой зимой ты будешь смелым(ой) и добрым(ой)."],
    ["Lucky snowflakes are falling for you.", "Для тебя падают счастливые снежинки."],
    ["A cosy evening with a good book is coming.", "Впереди уютный вечер с хорошей книгой."]
  ],
  grumpyLines: [
    "Хи-хи, эту печенюшку я заберу себе!",
    "Ой-ой, ошибочка! Печенька моя!",
    "Ворчу-ворчу… но печенюшку уношу!",
    "Не грусти, я верну её, если ответишь верно!",
    "Ага! Попалась печенька!"
  ],
  chapters: [
    {
      id: "c1", title: "The Empty Branch", ru: "У пустой ветки", img: "assets/ch-1.webp",
      story: "The village tree stood bright in the snow, but its golden star was gone. A tiny silver bell lay under the empty top branch. Pip opened his notebook: who was where last night?",
      places: [
        { id: "bakery", icon: "🥐", en: "The bakery", ru: "Пекарня" },
        { id: "workshop", icon: "🧸", en: "The toy workshop", ru: "Мастерская игрушек" },
        { id: "library", icon: "📚", en: "The library", ru: "Библиотека" },
        { id: "rink", icon: "⛸️", en: "The skating rink", ru: "Каток" }
      ],
      cards: [
        { id: "c1-twins", icon: "👫", name: "Max and Lily", story: "Max and Lily were on the ice all evening. Their skates were new and shiny. They were cold but happy.", place: "rink", why: "«On the ice», «skates» — коньки и лёд бывают на катке (the skating rink)." },
        { id: "c1-holly", icon: "👩‍🍳", name: "Mrs Holly", story: "Mrs Holly was very busy at nine o'clock. She was next to the big oven with hot buns. Her apron was white with flour.", place: "bakery", why: "Печь (oven), булочки (buns) и мука (flour) — это пекарня (the bakery)." },
        { id: "c1-bell", icon: "👮", name: "Officer Bell", story: "Officer Bell was at the train station. His train was late, so he was on a bench for two hours.", place: "extra", why: "Officer Bell был на вокзале (train station), а вокзала нет среди 4 мест. Значит, он лишний подозреваемый." },
        { id: "c1-elves", icon: "🧝", name: "Fizz and Pop", story: "Fizz and Pop were at their long table. Their hands were full of paint and tiny wooden trains.", place: "workshop", why: "Краска и деревянные паровозики (wooden trains) — здесь делают игрушки: the toy workshop." },
        { id: "c1-page", icon: "👓", name: "Mr Page", story: "Mr Page was between tall shelves of books. He was very quiet, because all the readers were quiet too.", place: "library", why: "Полки с книгами (shelves of books) и тишина — это библиотека (the library)." },
        { id: "c1-joe", icon: "👴", name: "Grandpa Joe", story: "Grandpa Joe was hungry after his walk. He was in the queue for warm cinnamon buns.", place: "bakery", why: "Очередь за булочками с корицей (cinnamon buns) — в пекарне (the bakery)." }
      ],
      check: {
        format: "chips", title: "Выбери was или were",
        intro: "Прочитай предложение из истории и нажми на правильное слово. Подсказка: один человек — was, двое и больше — were.",
        items: [
          { id: "c1q1", text: "Mrs Holly ___ next to the big oven.", options: ["were", "was", "are"], answer: "was", why: "Mrs Holly — один человек (she), поэтому was. «Are» — настоящее время, а история о прошлом." },
          { id: "c1q2", text: "Max and Lily ___ on the ice all evening.", options: ["was", "are", "were"], answer: "were", why: "Max and Lily — двое (they), значит were." },
          { id: "c1q3", text: "Fizz and Pop ___ at their long table.", options: ["wasn't", "were", "was"], answer: "were", why: "Fizz and Pop — двое эльфов (they), поэтому were." },
          { id: "c1q4", text: "Mr Page ___ between tall shelves of books.", options: ["are", "were", "was"], answer: "was", why: "Mr Page — один человек (he), значит was." },
          { id: "c1q5", text: "Their hands ___ full of paint.", options: ["was", "is", "were"], answer: "were", why: "Hands — руки, их много (they), поэтому were." },
          { id: "c1q6", text: "Grandpa Joe ___ hungry after his walk.", options: ["were", "weren't", "was"], answer: "was", why: "Grandpa Joe — один человек (he): was." }
        ]
      }
    },
    {
      id: "c2", title: "Footprints at the Gate", ru: "Следы у ворот", img: "assets/div-1.webp",
      story: "Fresh footprints crossed the path to the old gate. The snow was soft, so Pip could see where each visitor had walked. Someone had left a red ribbon on the gatepost.",
      places: [
        { id: "gate", icon: "🚪", en: "The old gate", ru: "Старые ворота" },
        { id: "post", icon: "📮", en: "The post office", ru: "Почта" },
        { id: "school", icon: "🏫", en: "The school", ru: "Школа" },
        { id: "pond", icon: "❄️", en: "The frozen pond", ru: "Замёрзший пруд" }
      ],
      cards: [
        { id: "c2-quill", icon: "📬", name: "Mr Quill", story: "Mr Quill was behind the counter with lots of parcels and stamps. He wasn't outside at all.", place: "post", why: "Прилавок, посылки и марки (parcels, stamps) — это почта (the post office)." },
        { id: "c2-oak", icon: "🧔", name: "Mr Oak", story: "Mr Oak was by the old gate all night. His lamp was on the gatepost. He wasn't sleepy.", place: "gate", why: "«By the old gate», «gatepost» — он был у старых ворот (the old gate)." },
        { id: "c2-clara", icon: "👒", name: "Aunt Clara", story: "Aunt Clara wasn't in the village last night. She was at her sister's house in the city.", place: "extra", why: "Тётя Клара была в городе у сестры — не в деревне и ни в одном из 4 мест. Она лишняя." },
        { id: "c2-frost", icon: "⛄", name: "The Frost sisters", story: "The Frost sisters were by the frozen pond. They were busy with a big snowman next to the ice.", place: "pond", why: "«By the frozen pond», «next to the ice» — они были у замёрзшего пруда." },
        { id: "c2-miatom", icon: "🧣", name: "Mia and Tom", story: "Mia and Tom were in a long queue with their Christmas cards. The stamps for the cards were red and gold.", place: "post", why: "Открытки и марки (cards, stamps) отправляют на почте (the post office)." },
        { id: "c2-robin", icon: "👩‍🏫", name: "Miss Robin", story: "Miss Robin was in her classroom. The desks were empty, but she was busy with the costumes for the school play.", place: "school", why: "Классная комната, парты (classroom, desks) — это школа (the school)." }
      ],
      check: {
        format: "bank", title: "Заполни пропуски словами из банка",
        intro: "Нажми на слово из банка, чтобы вставить его в пропуск. Следи за отрицаниями: wasn't / weren't.",
        items: [
          { id: "c2q1", text: "Mr Oak ___ sleepy. He was awake all night.", answer: "wasn't", why: "Он НЕ хотел спать (he was awake), а он один → wasn't." },
          { id: "c2q2", text: "Mia and Tom ___ at the post office.", answer: "were", why: "Mia and Tom — двое, и предложение утвердительное → were." },
          { id: "c2q3", text: "Miss Robin ___ in her classroom.", answer: "was", why: "Miss Robin — одна (she), утверждение → was." },
          { id: "c2q4", text: "The Frost sisters ___ on the path. They were by the pond.", answer: "weren't", why: "Сёстры НЕ были на дорожке (они были у пруда). Их несколько → weren't." },
          { id: "c2q5", text: "Mr Quill ___ outside at all.", answer: "wasn't", why: "Он НЕ был на улице. Один человек → wasn't." },
          { id: "c2q6", text: "The desks in the classroom ___ empty.", answer: "were", why: "Desks — парт много (they) → were." }
        ]
      }
    },
    {
      id: "c3", title: "A Light in the Workshop", ru: "Свет в мастерской", img: "assets/div-2.webp",
      story: "A warm light shone in the workshop window. Inside, ribbons covered the tables and half-made toys filled the shelves. Pip heard a quiet laugh behind the door.",
      places: [
        { id: "workshop", icon: "🔨", en: "The workshop", ru: "Мастерская" },
        { id: "gifts", icon: "🎁", en: "The gift room", ru: "Комната подарков" },
        { id: "kitchen", icon: "🍲", en: "The kitchen", ru: "Кухня" },
        { id: "stable", icon: "🦌", en: "The reindeer stable", ru: "Конюшня с оленями" }
      ],
      cards: [
        { id: "c3-rose", icon: "👵", name: "Granny Rose", story: "Granny Rose was busy with paper and ribbons. Boxes for the presents were all around her.", place: "gifts", why: "Бумага, ленты и коробки для подарков (presents) — это комната подарков (the gift room)." },
        { id: "c3-hay", icon: "🚜", name: "Farmer Hay", story: "Farmer Hay was at the market in the next town. His van was full of apples.", place: "extra", why: "Фермер был на рынке в соседнем городе — такого места нет среди 4. Он лишний." },
        { id: "c3-pepper", icon: "👨‍🍳", name: "Chef Pepper", story: "Chef Pepper was next to the big soup pot. The carrots were on the table, and the soup was hot.", place: "kitchen", why: "Кастрюля с супом (soup pot) и морковка — это кухня (the kitchen)." },
        { id: "c3-tinsel", icon: "🧝", name: "Tinsel and Nib", story: "Tinsel and Nib were at the workbench. Their hammers were small but loud. The toys were only half-made.", place: "workshop", why: "Верстак и молотки (workbench, hammers) — это мастерская (the workshop)." },
        { id: "c3-rudy", icon: "🧑‍🌾", name: "Rudy", story: "Rudy was with the reindeer. Their hay was fresh, and the reindeer were very hungry.", place: "stable", why: "Олени и сено (reindeer, hay) — это конюшня с оленями (the reindeer stable)." },
        { id: "c3-ellie", icon: "🎀", name: "Ellie and Sam", story: "Ellie and Sam were the bow team. Their bows for the presents were big and red.", place: "gifts", why: "Банты для подарков (bows for the presents) завязывают в комнате подарков." },
        { id: "c3-thimble", icon: "🧵", name: "Mrs Thimble", story: "Mrs Thimble was at the workbench too. She was busy with a dress for a toy doll. Her needle was silver.", place: "workshop", why: "«At the workbench too» и платье для куклы-игрушки — это мастерская (the workshop)." }
      ],
      check: {
        format: "tiles", title: "Собери вопрос или предложение из плиток",
        intro: "Нажимай на плитки по порядку, чтобы составить вопрос или предложение по-английски. Нажми на плитку в строке, чтобы вернуть её назад.",
        items: [
          { id: "c3q1", ru: "Составь вопрос: Была ли бабушка Роуз в комнате подарков?", answer: "Was Granny Rose in the gift room?", tiles: ["in", "room?", "Granny", "the", "Was", "Rose", "gift"], why: "Вопрос с was/were начинается с глагола: Was + кто? + где? Granny Rose — одна → Was." },
          { id: "c3q2", ru: "Составь вопрос: Были ли Тинсел и Ниб у верстака?", answer: "Were Tinsel and Nib at the workbench?", tiles: ["at", "Nib", "Were", "workbench?", "Tinsel", "the", "and"], why: "Тинсел и Ниб — двое, поэтому вопрос начинается с Were, потом — кто, потом — где." },
          { id: "c3q3", ru: "Составь вопрос: Был ли шеф Пеппер на кухне?", answer: "Was Chef Pepper in the kitchen?", tiles: ["kitchen?", "Pepper", "in", "Was", "Chef", "the"], why: "Один человек → Was в начале вопроса: Was Chef Pepper…?" },
          { id: "c3q4", ru: "Составь вопрос: Были ли олени голодными?", answer: "Were the reindeer hungry?", tiles: ["hungry?", "reindeer", "the", "Were"], why: "Здесь reindeer — много оленей (they) → Were the reindeer…?" },
          { id: "c3q5", ru: "Составь предложение: Элли и Сэм были в комнате подарков.", answer: "Ellie and Sam were in the gift room.", tiles: ["the", "were", "Sam", "room.", "and", "gift", "Ellie", "in"], why: "В утверждении сначала кто (Ellie and Sam), потом were, потом где." },
          { id: "c3q6", ru: "Составь вопрос: Был ли фермер Хэй на рынке?", answer: "Was Farmer Hay at the market?", tiles: ["the", "Hay", "market?", "Was", "at", "Farmer"], why: "Один человек → Was + Farmer Hay + at the market?" }
        ]
      }
    },
    {
      id: "c4", title: "The Silent Square", ru: "Тихая площадь", img: "assets/ch-4.webp",
      story: "The square was usually full of music, but tonight it was quiet. A trail of glitter led past the fountain to the town hall. Pip looked up at the old clock.",
      places: [
        { id: "fountain", icon: "⛲", en: "The fountain", ru: "Фонтан" },
        { id: "hall", icon: "🏛️", en: "The town hall", ru: "Ратуша" },
        { id: "tower", icon: "🕰️", en: "The clock tower", ru: "Часовая башня" },
        { id: "cafe", icon: "☕", en: "The café", ru: "Кафе" }
      ],
      cards: [
        { id: "c4-singers", icon: "🎶", name: "The carol singers", story: "The carol singers were by the fountain. Their songs were very quiet tonight. They weren't in the café.", place: "fountain", why: "«By the fountain» — певцы были у фонтана. А в кафе их не было (weren't)." },
        { id: "c4-tick", icon: "⏰", name: "Mr Tick", story: "Mr Tick was at the top of the tower. The big clock was slow, so he was busy with it.", place: "tower", why: "Наверху башни с большими часами — это часовая башня (the clock tower)." },
        { id: "c4-plum", icon: "🎩", name: "Mayor Plum", story: "Mayor Plum was in the town hall. He was at his desk with a long Christmas speech.", place: "hall", why: "Мэр был в ратуше (in the town hall) — это прямо сказано в истории." },
        { id: "c4-snow", icon: "⛷️", name: "The Snow brothers", story: "The Snow brothers weren't in the square at all. They were on the ski hill outside the village.", place: "extra", why: "Братья были на лыжной горке за деревней — не на площади и не в одном из 4 мест. Они лишние." },
        { id: "c4-anna", icon: "🥤", name: "Anna and Leo", story: "Anna and Leo were at a small table with hot chocolate. Their cups were big and warm.", place: "cafe", why: "Столик и горячий шоколад (hot chocolate) — это кафе (the café)." },
        { id: "c4-pebble", icon: "🧹", name: "Mrs Pebble", story: "Mrs Pebble was inside the town hall. Its floors were dirty, so she was busy with a mop.", place: "hall", why: "«Inside the town hall» — она мыла полы в ратуше." }
      ],
      check: {
        format: "fix", title: "Найди и исправь ошибку",
        intro: "В каждом предложении одна ошибка. Сначала нажми на неправильное слово, потом выбери верное слово из банка.",
        items: [
          { id: "c4q1", text: "Mayor Plum were in the town hall.", wrong: 2, answer: "was", why: "Mayor Plum — один человек (he) → was, а не were." },
          { id: "c4q2", text: "The carol singers was by the fountain.", wrong: 3, answer: "were", why: "Певцов много (they) → were, а не was." },
          { id: "c4q3", text: "Mr Tick were at the top of the tower.", wrong: 2, answer: "was", why: "Mr Tick — один (he) → was." },
          { id: "c4q4", text: "Anna and Leo was at a small table.", wrong: 3, answer: "were", why: "Anna and Leo — двое (they) → were." },
          { id: "c4q5", text: "The Snow brothers wasn't in the square.", wrong: 3, answer: "weren't", why: "Братьев несколько, и это отрицание → weren't." },
          { id: "c4q6", text: "The big clock were slow.", wrong: 3, answer: "was", why: "The clock — одна вещь (it) → was." }
        ]
      }
    },
    {
      id: "c5", title: "Cinnamon at Midnight", ru: "Корица в полночь", img: "assets/div-3.webp",
      story: "The bakery smelled of cinnamon and warm bread. A tray of star-shaped biscuits stood by the open window. The baker remembered a visitor with snow on their coat.",
      places: [
        { id: "bakery", icon: "🥨", en: "The bakery", ru: "Пекарня" },
        { id: "fire", icon: "🚒", en: "The fire station", ru: "Пожарная часть" },
        { id: "toys", icon: "🪀", en: "The toy shop", ru: "Магазин игрушек" },
        { id: "cinema", icon: "🎬", en: "The cinema", ru: "Кинотеатр" }
      ],
      cards: [
        { id: "c5-spark", icon: "🍿", name: "Mrs Spark", story: "Mrs Spark was in a dark hall with popcorn. The film was long and funny.", place: "cinema", why: "Тёмный зал, попкорн и фильм (film) — это кинотеатр (the cinema)." },
        { id: "c5-bun", icon: "👨‍🍳", name: "Baker Bun", story: "Baker Bun was next to the oven at midnight. His biscuits were star-shaped and warm.", place: "bakery", why: "Печь и печенье (oven, biscuits) — это пекарня (the bakery)." },
        { id: "c5-kimray", icon: "👩‍🚒", name: "Kim and Ray", story: "Kim and Ray were at the station with the big red truck. Their helmets and boots were by the door.", place: "fire", why: "Красная машина, каски и сапоги (red truck, helmets, boots) — это пожарная часть." },
        { id: "c5-frost", icon: "⚓", name: "Captain Frost", story: "Captain Frost was on his boat at sea. The waves were big, and he wasn't near the village.", place: "extra", why: "Капитан был на лодке в море — далеко от деревни и от всех 4 мест. Он лишний." },
        { id: "c5-jingle", icon: "🧸", name: "Mr Jingle", story: "Mr Jingle was in his shop with yo-yos and teddy bears. The shelves were full of new toys.", place: "toys", why: "Магазин с йо-йо и мишками (yo-yos, teddy bears) — это магазин игрушек (the toy shop)." },
        { id: "c5-poppy", icon: "👭", name: "Poppy and Fern", story: "Poppy and Fern were in the front row with big drinks. They were there until the end of the film.", place: "cinema", why: "Первый ряд (front row) и фильм (film) — они были в кинотеатре." },
        { id: "c5-ollie", icon: "🧒", name: "Ollie", story: "Ollie was inside the bakery with his mum. His hands were sticky with cinnamon sugar, and his coat was white with snow.", place: "bakery", why: "«Inside the bakery» — Олли был в пекарне. Это и есть гость со снегом на пальто!" }
      ],
      check: {
        format: "dialogue", title: "Допиши диалог Пипа и пекаря",
        intro: "Пип расспрашивает пекаря. Выбери из банка фразу, которая подходит в пропуск.",
        items: [
          { id: "c5q1", a: "Pip", line: "___ Baker Bun next to the oven at midnight?", b: "Baker", reply: "Yes, I was. My biscuits were in the oven!", options: ["Were", "Is", "Was"], answer: "Was", why: "Спрашиваем про одного человека → Was Baker Bun…?" },
          { id: "c5q2", a: "Pip", line: "Were Kim and Ray at the bakery?", b: "Baker", reply: "___ They were at the fire station.", options: ["Yes, they were.", "No, they weren't.", "No, he wasn't."], answer: "No, they weren't.", why: "Их не было в пекарне (они были в пожарной части). Kim and Ray = they → No, they weren't." },
          { id: "c5q3", a: "Pip", line: "Was Ollie inside the bakery?", b: "Baker", reply: "___ He was here with his mum.", options: ["Yes, they were.", "No, he wasn't.", "Yes, he was."], answer: "Yes, he was.", why: "Олли был в пекарне. Ollie = he → Yes, he was." },
          { id: "c5q4", a: "Pip", line: "___ Poppy and Fern at the cinema?", b: "Baker", reply: "Yes, they were. They love funny films.", options: ["Was", "Were", "Are"], answer: "Were", why: "Poppy and Fern — двое → Were…? (и речь о прошлом, поэтому не Are)." },
          { id: "c5q5", a: "Pip", line: "Was Captain Frost in the village?", b: "Baker", reply: "___ He was on his boat at sea.", options: ["Yes, he was.", "No, they weren't.", "No, he wasn't."], answer: "No, he wasn't.", why: "Капитана не было в деревне. Captain Frost = he → No, he wasn't." },
          { id: "c5q6", a: "Pip", line: "Were the star biscuits warm?", b: "Baker", reply: "___ They were fresh from the oven.", options: ["No, it wasn't.", "Yes, it was.", "Yes, they were."], answer: "Yes, they were.", why: "Biscuits — много печенья (they) → Yes, they were." }
        ]
      }
    },
    {
      id: "c6", title: "Under the Great Fir", ru: "Под главной ёлкой", img: "assets/div-4.webp",
      story: "At last, Pip saw a golden sparkle under the great fir tree. Biscuit the dog was sitting beside it, with snow on his nose. Who was near the tree — and where was the star?",
      places: [
        { id: "fir", icon: "🎄", en: "The great fir", ru: "Главная ёлка" },
        { id: "market", icon: "🎪", en: "The Christmas market", ru: "Рождественская ярмарка" },
        { id: "bridge", icon: "🌉", en: "The old bridge", ru: "Старый мост" },
        { id: "schoolhall", icon: "🎹", en: "The school hall", ru: "Школьный зал" }
      ],
      cards: [
        { id: "c6-golds", icon: "🛍️", name: "The Golds", story: "The Golds were at the market stalls. Their bags were full of gingerbread and candles.", place: "market", why: "Прилавки ярмарки и пряники (market stalls, gingerbread) — это рождественская ярмарка." },
        { id: "c6-biscuit", icon: "🐶", name: "Biscuit the dog", story: "Biscuit was under the great fir. His nose was cold and white with snow. He was next to something golden!", place: "fir", why: "«Under the great fir» — Бисквит сидел под главной ёлкой, рядом с чем-то золотым!" },
        { id: "c6-whistle", icon: "🚂", name: "Mr Whistle", story: "Mr Whistle was on his train to the city. The carriages were full, and he wasn't in the village.", place: "extra", why: "Машинист был в поезде по дороге в город, не в деревне. Его нет ни в одном из 4 мест — он лишний." },
        { id: "c6-melody", icon: "🎼", name: "Mrs Melody", story: "Mrs Melody was at the piano in the school hall. The music sheets were all over the floor.", place: "schoolhall", why: "Пианино в школьном зале (in the school hall) — так и сказано в истории." },
        { id: "c6-fizz", icon: "🏮", name: "Fizz and Pop", story: "Fizz and Pop were on the old bridge with their lanterns. They were on the way home from the workshop.", place: "bridge", why: "«On the old bridge» — эльфы были на старом мосту." },
        { id: "c6-nora", icon: "🧤", name: "Nora", story: "Nora was under the great fir too. She was there with Biscuit, and her mittens were wet from the snow.", place: "fir", why: "«Under the great fir too» — Нора тоже была под главной ёлкой, вместе с Бисквитом." }
      ],
      check: {
        format: "report", title: "Финальный отчёт детектива",
        intro: "Заполни отчёт Пипа: вставь was / were / wasn't / weren't и составь вопросы из плиток. Так ты раскроешь тайну звезды!",
        items: [
          { id: "c6q1", kind: "bank", text: "The golden star ___ stolen. It fell into the snow.", answer: "wasn't", why: "Звезду НЕ украли. The star — одна (it), отрицание → wasn't." },
          { id: "c6q2", kind: "bank", text: "Biscuit the dog ___ under the great fir.", answer: "was", why: "Biscuit — один (he/it), утверждение → was." },
          { id: "c6q3", kind: "bank", text: "The Golds ___ on the bridge. They were at the market.", answer: "weren't", why: "Голды НЕ были на мосту (они были на ярмарке). Их несколько → weren't." },
          { id: "c6q4", kind: "bank", text: "Fizz and Pop ___ on the old bridge with lanterns.", answer: "were", why: "Fizz and Pop — двое (they), утверждение → were." },
          { id: "c6q5", kind: "tiles", ru: "Составь вопрос: Был ли Бисквит рядом со звездой?", answer: "Was Biscuit next to the star?", tiles: ["star?", "to", "Biscuit", "the", "next", "Was"], why: "Один (Biscuit) → Was в начале: Was Biscuit next to the star?" },
          { id: "c6q6", kind: "tiles", ru: "Составь вопрос: Были ли варежки Норы мокрыми?", answer: "Were Nora's mittens wet?", tiles: ["wet?", "mittens", "Were", "Nora's"], why: "Mittens — варежки, их две (they) → Were Nora's mittens wet?" },
          { id: "c6q7", kind: "tiles", ru: "Составь вопрос: Была ли звезда в сугробе?", answer: "Was the star in the snowdrift?", tiles: ["snowdrift?", "star", "in", "the", "Was", "the"], why: "Звезда одна (it) → Was the star in the snowdrift?" }
        ]
      }
    }
  ],
  homework: {
    title: "Home Mission",
    intro: "Finish these tasks at home. Read carefully and choose the best answer. When all six are correct, you get a bonus code!",
    items: [
      { id: "h1", kind: "tf", task: "Read and decide: True or False?", text: "Biscuit the dog was under the great fir.", options: ["False", "True"], answer: "True", why: "Верно: Biscuit was under the great fir (глава 6)." },
      { id: "h2", kind: "tf", task: "Read and decide: True or False?", text: "Mia and Tom were at the school.", options: ["True", "False"], answer: "False", why: "Неверно: Mia and Tom were at the post office (глава 2)." },
      { id: "h3", kind: "match", task: "Choose the right ending for the sentence.", text: "Kim and Ray …", options: ["was on a boat at sea.", "was at the piano.", "were at the fire station."], answer: "were at the fire station.", why: "Kim and Ray — двое → were. И они были в пожарной части." },
      { id: "h4", kind: "match", task: "Choose the right ending for the sentence.", text: "Mr Tick …", options: ["were in the café.", "was at the top of the tower.", "were by the fountain."], answer: "was at the top of the tower.", why: "Mr Tick — один → was. Он был наверху часовой башни." },
      { id: "h5", kind: "odd", task: "Odd one out: which word does NOT go with WERE?", text: "we · they · Mia and Tom · she", options: ["they", "Mia and Tom", "she", "we"], answer: "she", why: "She — одна, с ней нужно was. С we, they и Mia and Tom — were." },
      { id: "h6", kind: "me", task: "Make a true sentence about you. Choose the right verb and a place.", prefix: "Yesterday evening I", verbs: ["were", "are", "was"], verb: "was", places: ["at home.", "at school.", "in the park.", "at the shop.", "at my granny's house."], why: "С I в прошедшем времени всегда was: I was at home." }
    ]
  },
  reflection: [
    { id: "r1", q: "Что было самым лёгким?", options: ["Сортировка по 4 местам", "was / were в предложениях", "Составлять вопросы", "Найти лишнего подозреваемого"] },
    { id: "r2", q: "Как ты себя чувствуешь после урока?", options: ["🤩 Я супер-детектив!", "🙂 Всё получилось", "🤔 Нужно ещё потренироваться"] },
    { id: "r3", q: "Выбери правило, которое ты запомнил(а) лучше всего:", options: ["Один человек → was", "Двое и больше → were", "В вопросе was/were стоит первым", "wasn't / weren't — отрицание"] }
  ]
};
