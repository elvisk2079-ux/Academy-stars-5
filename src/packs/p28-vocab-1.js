// TITLE: Vocabulary p. 28 — Part 1
// EYEBROW: Academy Stars 5 · Vocabulary
// SUB: Слова 1–10 со страницы 28 учебника Academy Stars 5. Карточки и много упражнений, чтобы затренировать каждое слово.
// BOARD: Твои слова
// LEAD: Каждый правильный ответ добавляет точку. Все точки зелёные — слово выучено. Красная рамка — повтори его.
const META = { ls: "as5-p28-vocab-1" };
const P = [
  { id: "atfirst", phrase: "at first", opt: "at first", ru: "сначала, поначалу", en: "at the beginning, before something changes" },
  { id: "feeling", phrase: "feeling", opt: "feeling", ru: "чувство, ощущение", en: "something you feel inside, like happiness or fear" },
  { id: "opinion", phrase: "opinion", opt: "opinion", ru: "мнение", en: "what you think about something" },
  { id: "event", phrase: "event", opt: "event", ru: "событие", en: "something important that happens" },
  { id: "late", phrase: "late / be late", opt: "late", ru: "поздний; опаздывать", en: "arriving after the right time", say: "late, be late" },
  { id: "extra", phrase: "extra", opt: "extra", ru: "дополнительный, лишний", en: "more than usual; added" },
  { id: "steal", phrase: "steal – stole – stolen", opt: "steal", ru: "красть, воровать", en: "to take something that is not yours", say: "steal, stole, stolen" },
  { id: "awesome", phrase: "awesome", opt: "awesome", ru: "классный, потрясающий", en: "really great; amazing" },
  { id: "shout", phrase: "shout – shouted", opt: "shout", ru: "кричать", en: "to say something very loudly", say: "shout, shouted" },
  { id: "horrible", phrase: "horrible", opt: "horrible", ru: "ужасный", en: "very bad or unpleasant" }
];
const DRILLS = [
  { type: "meaning", title: "Найди слово (RU → EN)", short: "RU → EN", instr: "Прочитай слово по-русски и выбери, как оно будет по-английски." },
  { type: "mcq", title: "Что это по-русски? (EN → RU)", short: "EN → RU", instr: "Прочитай английское слово и выбери перевод.",
    items: [
      { id: "atfirst", q: "at first", o: ["сначала, поначалу", "в конце концов", "внезапно", "навсегда"] },
      { id: "feeling", q: "feeling", o: ["чувство, ощущение", "мнение", "событие", "память"] },
      { id: "opinion", q: "opinion", o: ["мнение", "чувство", "определение", "стратегия"] },
      { id: "event", q: "event", o: ["событие", "чувство", "наклейка", "палка"] },
      { id: "late", q: "(be) late", o: ["опаздывать; поздний", "рано; ранний", "быстрый", "тихий"] },
      { id: "extra", q: "extra", o: ["дополнительный, лишний", "главный", "первый", "последний"] },
      { id: "steal", q: "steal", o: ["красть, воровать", "дарить", "покупать", "находить"] },
      { id: "awesome", q: "awesome", o: ["классный, потрясающий", "ужасный", "скучный", "обычный"] },
      { id: "shout", q: "shout", o: ["кричать", "шептать", "молчать", "петь"] },
      { id: "horrible", q: "horrible", o: ["ужасный", "прекрасный", "смешной", "тёплый"] }
    ] },
  { type: "gaps", title: "Choose the word ①", short: "Choose ①", instr: "Выбери слово, которое подходит по смыслу.",
    items: [
      { id: "atfirst", t: "{{*At first|At last|At once}} I didn't like the game, but then it was fun." },
      { id: "feeling", t: "I had a strange {{*feeling|feeding|filling}} that something was wrong." },
      { id: "opinion", t: "In my {{*opinion|option|ocean}}, this book is the best." },
      { id: "event", t: "Sports day was a big {{*event|invent|avenue}} at our school." },
      { id: "late", t: "Hurry up! We're {{*late|lake|let}} for school." },
      { id: "extra", t: "I need some {{*extra|exact|expert}} time to finish my homework." },
      { id: "steal", t: "A thief tried to {{*steal|steel|still}} her bike." },
      { id: "awesome", t: "The concert was absolutely {{*awesome|awful|asleep}}!" },
      { id: "shout", t: "Please don't {{*shout|shut|short}} — I can hear you." },
      { id: "horrible", t: "The weather was {{*horrible|lovely|funny}} — cold and rainy." }
    ] },
  { type: "gaps", title: "Choose the word ②", short: "Choose ②", instr: "Ещё предложения. Выбери правильное слово или форму.",
    items: [
      { id: "atfirst", t: "{{*At first|Finally|Always}} it was hard, but now it's easy." },
      { id: "feeling", t: "I love the {{*feeling|feather|ceiling}} of warm sand on my feet." },
      { id: "opinion", t: "Everyone has a different {{*opinion|onion|engine}} about the film." },
      { id: "event", t: "Her birthday party was the best {{*event|effort|elephant}} of the year." },
      { id: "late", t: "Don't be {{*late|lazy|loud}} again!" },
      { id: "extra", t: "There are two {{*extra|empty|early}} chairs for your friends." },
      { id: "steal", t: "Someone {{*stole|steal|stolen}} my umbrella yesterday." },
      { id: "awesome", t: "You won the race? That's {{*awesome|awkward|around}}!" },
      { id: "shout", t: "The fans {{*shouted|shout|shouting}} when the team scored." },
      { id: "horrible", t: "What a {{*horrible|horse|hobby}} smell!" }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Напиши нужное слово из рамки.",
    bank: ["at first", "feeling", "opinion", "event", "late", "extra", "steal", "awesome", "shout", "horrible"],
    items: [
      { id: "atfirst", t: "[[at first]] I was shy, but then I made friends." },
      { id: "feeling", t: "I have a happy [[feeling]] today." },
      { id: "opinion", t: "In my [[opinion]], dogs are great pets." },
      { id: "event", t: "The concert was a big [[event]]." },
      { id: "late", t: "Don't be [[late]] for the lesson." },
      { id: "extra", t: "Can I have an [[extra]] cookie?" },
      { id: "steal", t: "It is bad to [[steal]]." },
      { id: "awesome", t: "This game is [[awesome]]!" },
      { id: "shout", t: "Please don't [[shout]] in class." },
      { id: "horrible", t: "The soup tastes [[horrible]]." }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Предложение верное или с ошибкой?",
    items: [
      { id: "steal", t: "A thief steals things that are not his.", ok: true },
      { id: "steal", t: "Yesterday someone steal my bike.", ok: false, fix: "Yesterday someone stole my bike." },
      { id: "late", t: "We are late, so we must hurry.", ok: true },
      { id: "awesome", t: "An awesome film is a really great film.", ok: true },
      { id: "shout", t: "When you shout, you speak very quietly.", ok: false, fix: "When you shout, you speak very loudly." },
      { id: "horrible", t: "A horrible day is a wonderful, happy day.", ok: false, fix: "A horrible day is a very bad day." },
      { id: "opinion", t: "In my opinion, it is a good idea.", ok: true },
      { id: "feeling", t: "A feeling is something you feel inside.", ok: true },
      { id: "extra", t: "I did some extra exercises to practise more.", ok: true },
      { id: "atfirst", t: "At first means at the very end.", ok: false, fix: "At first means at the beginning." }
    ] },
  { type: "order", title: "Собери предложение", short: "Collect", instr: "Нажимай на слова по порядку и собери предложение по-английски.",
    items: [
      { id: "opinion", q: "По-моему, это хорошая идея.", s: "In my opinion it is a good idea." },
      { id: "late", q: "Мы опаздываем на урок.", s: "We are late for the lesson." },
      { id: "steal", q: "Кто-то украл мой телефон.", s: "Someone stole my phone." },
      { id: "awesome", q: "Это потрясающая идея!", s: "This is an awesome idea!" },
      { id: "feeling", q: "У меня хорошее предчувствие.", s: "I have a good feeling." },
      { id: "shout", q: "Пожалуйста, не кричи на меня.", s: "Please do not shout at me." },
      { id: "horrible", q: "Погода была ужасная.", s: "The weather was horrible." }
    ] }
];
