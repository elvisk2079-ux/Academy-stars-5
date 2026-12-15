// TITLE: Academy Stars 5 — Vocabulary (p. 28)
// EYEBROW: Academy Stars 5 · Vocabulary
// SUB: Слова со страницы 28 учебника Academy Stars 5. Карточки и пять тренировок, чтобы выучить их по-настоящему.
// BOARD: Твои слова
// LEAD: Каждый правильный ответ добавляет точку. Все точки зелёные — слово выучено. Красная рамка — повтори его.
const META = { ls: "as5-p28-vocab" };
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
  { id: "horrible", phrase: "horrible", opt: "horrible", ru: "ужасный", en: "very bad or unpleasant" },
  { id: "match", phrase: "match", opt: "match", ru: "подходить, совпадать; матч", en: "to go well together; or a game between two teams" },
  { id: "strategy", phrase: "strategy", opt: "strategy", ru: "стратегия, план", en: "a clever plan to reach a goal" },
  { id: "memorise", phrase: "memorise – memorised", opt: "memorise", ru: "заучивать наизусть", en: "to learn something by heart", say: "memorise, memorised" },
  { id: "memory", phrase: "memory", opt: "memory", ru: "память; воспоминание", en: "the ability to remember; or something you remember" },
  { id: "label", phrase: "label – labelled", opt: "label", ru: "ярлык, наклейка; подписывать", en: "a small note on something that tells what it is", say: "label, labelled" },
  { id: "stick", phrase: "stick – stuck – stuck", opt: "stick", ru: "приклеивать; палка", en: "to join with glue; or a thin piece of wood", say: "stick, stuck, stuck" },
  { id: "record", phrase: "record – recorded", opt: "record", ru: "записывать (звук/видео)", en: "to save sound or video to listen or watch later", say: "record, recorded" },
  { id: "repeat", phrase: "repeat – repeated", opt: "repeat", ru: "повторять", en: "to say or do something again", say: "repeat, repeated" },
  { id: "definition", phrase: "definition", opt: "definition", ru: "определение", en: "words that explain the meaning of a word" }
];
const DRILLS = [
  { type: "meaning", title: "Найди слово", short: "RU → EN", instr: "Прочитай слово по-русски и выбери, как оно будет по-английски." },
  { type: "gaps", title: "Choose the word", short: "Choose", instr: "Выбери слово, которое подходит по смыслу.",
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
      { id: "horrible", t: "The weather was {{*horrible|lovely|funny}} — cold and rainy." },
      { id: "match", t: "These socks don't {{*match|march|munch}} — one is red, one is blue." },
      { id: "strategy", t: "We need a good {{*strategy|straight|strict}} to win the game." },
      { id: "memorise", t: "I have to {{*memorise|memory|mystery}} ten new words tonight." },
      { id: "memory", t: "She has a great {{*memory|memorise|mystery}} and never forgets names." },
      { id: "label", t: "Write your name on the {{*label|table|level}} on your bag." },
      { id: "stick", t: "Use some glue to {{*stick|stack|sock}} the picture in your book." },
      { id: "record", t: "Press the button to {{*record|recorder|remind}} the song." },
      { id: "repeat", t: "Can you {{*repeat|retreat|report}} the question, please?" },
      { id: "definition", t: "Look in the dictionary for the {{*definition|decision|direction}} of the word." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Напиши нужное слово из рамки.",
    bank: ["opinion", "feeling", "event", "extra", "steal", "awesome", "horrible", "strategy", "memorise", "memory", "label", "stick", "record", "repeat", "definition"],
    items: [
      { id: "opinion", t: "In my [[opinion]], the film was boring." },
      { id: "feeling", t: "I have a good [[feeling]] about the test." },
      { id: "event", t: "The school concert is a big [[event]]." },
      { id: "extra", t: "Can I have an [[extra]] pencil, please?" },
      { id: "steal", t: "It is wrong to [[steal]] other people's things." },
      { id: "awesome", t: "That's an [[awesome]] idea!" },
      { id: "horrible", t: "The soup tasted [[horrible]]." },
      { id: "strategy", t: "Our [[strategy]] is to practise every day." },
      { id: "memorise", t: "I need to [[memorise]] this poem." },
      { id: "memory", t: "He has an amazing [[memory]]." },
      { id: "label", t: "Put a [[label]] on the box." },
      { id: "stick", t: "I'll [[stick]] the stamp on the letter." },
      { id: "record", t: "Let's [[record]] our voices." },
      { id: "repeat", t: "Please [[repeat]] after me." },
      { id: "definition", t: "What's the [[definition]] of this word?" }
    ] },
  { type: "tf", title: "Right or wrong?", short: "Right or wrong", instr: "Предложение верное или с ошибкой?",
    items: [
      { id: "steal", t: "A thief steals things that are not his.", ok: true },
      { id: "steal", t: "Yesterday someone steal my bike.", ok: false, fix: "Yesterday someone stole my bike." },
      { id: "memorise", t: "I memorised all the new words last night.", ok: true },
      { id: "opinion", t: "In my opinion, it is a really good film.", ok: true },
      { id: "late", t: "Come on, we are late for the bus!", ok: true },
      { id: "stick", t: "I sticked the photo in my album.", ok: false, fix: "I stuck the photo in my album." },
      { id: "memory", t: "An elephant has a very bad memory and forgets everything.", ok: false, fix: "An elephant has a very good memory." },
      { id: "repeat", t: "Can you repeat that, please?", ok: true },
      { id: "shout", t: "Please don't shout at me.", ok: true },
      { id: "definition", t: "A definition tells you what a word means.", ok: true }
    ] },
  { type: "order", title: "Собери предложение", short: "Collect", instr: "Нажимай на слова по порядку и собери предложение по-английски.",
    items: [
      { id: "opinion", q: "По-моему, это хорошая идея.", s: "In my opinion it is a good idea." },
      { id: "late", q: "Мы опаздываем на урок.", s: "We are late for the lesson." },
      { id: "memorise", q: "Мне нужно выучить эти слова.", s: "I need to memorise these words." },
      { id: "steal", q: "Кто-то украл мой телефон.", s: "Someone stole my phone." },
      { id: "repeat", q: "Повтори вопрос, пожалуйста.", s: "Please repeat the question." },
      { id: "definition", q: "Какое определение у этого слова?", s: "What is the definition of this word?" },
      { id: "awesome", q: "Это потрясающая идея!", s: "This is an awesome idea!" }
    ] }
];
