// TITLE: Vocabulary p. 28 — Part 2
// EYEBROW: Academy Stars 5 · Vocabulary
// SUB: Слова 11–19 со страницы 28 учебника Academy Stars 5. Карточки и много упражнений, чтобы затренировать каждое слово.
// BOARD: Твои слова
// LEAD: Каждый правильный ответ добавляет точку. Все точки зелёные — слово выучено. Красная рамка — повтори его.
const META = { ls: "as5-p28-vocab-2" };
const P = [
  { id: "match", phrase: "match", opt: "match", ru: "подходить, совпадать; матч", en: "to go well together; or a game between two teams" },
  { id: "strategy", phrase: "strategy", opt: "strategy", ru: "стратегия, план", en: "a clever plan to reach a goal" },
  { id: "memorise", phrase: "memorise – memorised", opt: "memorise", ru: "заучивать наизусть", en: "to learn something by heart", say: "memorise, memorised" },
  { id: "memory", phrase: "memory", opt: "memory", ru: "память; воспоминание", en: "the ability to remember; or something you remember" },
  { id: "label", phrase: "label – labelled", opt: "label", ru: "ярлык, наклейка; подписывать", en: "a small note that tells what something is", say: "label, labelled" },
  { id: "stick", phrase: "stick – stuck – stuck", opt: "stick", ru: "приклеивать; палка", en: "to join with glue; or a thin piece of wood", say: "stick, stuck, stuck" },
  { id: "record", phrase: "record – recorded", opt: "record", ru: "записывать (звук/видео)", en: "to save sound or video to use later", say: "record, recorded" },
  { id: "repeat", phrase: "repeat – repeated", opt: "repeat", ru: "повторять", en: "to say or do something again", say: "repeat, repeated" },
  { id: "definition", phrase: "definition", opt: "definition", ru: "определение", en: "words that explain the meaning of a word" }
];
const DRILLS = [
  { type: "meaning", title: "Найди слово (RU → EN)", short: "RU → EN", instr: "Прочитай слово по-русски и выбери, как оно будет по-английски." },
  { type: "mcq", title: "Что это по-русски? (EN → RU)", short: "EN → RU", instr: "Прочитай английское слово и выбери перевод.",
    items: [
      { id: "match", q: "match", o: ["подходить, совпадать; матч", "кричать", "забывать", "красть"] },
      { id: "strategy", q: "strategy", o: ["стратегия, план", "память", "событие", "чувство"] },
      { id: "memorise", q: "memorise", o: ["заучивать наизусть", "забывать", "терять", "ломать"] },
      { id: "memory", q: "memory", o: ["память; воспоминание", "мнение", "определение", "наклейка"] },
      { id: "label", q: "label", o: ["ярлык, наклейка", "палка", "матч", "стратегия"] },
      { id: "stick", q: "stick", o: ["приклеивать; палка", "записывать", "повторять", "кричать"] },
      { id: "record", q: "record", o: ["записывать (звук/видео)", "повторять", "приклеивать", "заучивать"] },
      { id: "repeat", q: "repeat", o: ["повторять", "записывать", "приклеивать", "подходить"] },
      { id: "definition", q: "definition", o: ["определение", "память", "стратегия", "событие"] }
    ] },
  { type: "gaps", title: "Choose the word ①", short: "Choose ①", instr: "Выбери слово, которое подходит по смыслу.",
    items: [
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
  { type: "gaps", title: "Choose the word ②", short: "Choose ②", instr: "Ещё предложения. Выбери правильное слово или форму.",
    items: [
      { id: "match", t: "Can you {{*match|watch|catch}} the words to the pictures?" },
      { id: "strategy", t: "A clever {{*strategy|story|steam}} helped us finish first." },
      { id: "memorise", t: "Last night I {{*memorised|memorise|memory}} the whole poem." },
      { id: "memory", t: "I have a happy {{*memory|memories|memorise}} of that summer." },
      { id: "label", t: "She {{*labelled|label|labels}} every box before the trip." },
      { id: "stick", t: "He {{*stuck|sticked|sticks}} the stamp on the envelope." },
      { id: "record", t: "We {{*recorded|record|recording}} a video for grandma." },
      { id: "repeat", t: "The teacher {{*repeated|repeat|repeating}} the rule twice." },
      { id: "definition", t: "Each word in the list has a short {{*definition|definite|defend}}." }
    ] },
  { type: "gaps", title: "Write the word", short: "Write it", instr: "Напиши нужное слово из рамки.",
    bank: ["match", "strategy", "memorise", "memory", "label", "stick", "record", "repeat", "definition"],
    items: [
      { id: "match", t: "Do these colours [[match]]?" },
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
      { id: "memorise", t: "I memorised all the new words last night.", ok: true },
      { id: "stick", t: "I sticked the photo in my album.", ok: false, fix: "I stuck the photo in my album." },
      { id: "memory", t: "An elephant has a very bad memory and forgets everything.", ok: false, fix: "An elephant has a very good memory." },
      { id: "repeat", t: "Can you repeat that, please?", ok: true },
      { id: "definition", t: "A definition tells you what a word means.", ok: true },
      { id: "record", t: "You can record a song to listen to it later.", ok: true },
      { id: "match", t: "These gloves match — one is big and one is small.", ok: false, fix: "These gloves don't match — they are different." },
      { id: "label", t: "A label on a jar tells you what is inside.", ok: true },
      { id: "strategy", t: "A strategy is a clever plan.", ok: true }
    ] },
  { type: "order", title: "Собери предложение", short: "Collect", instr: "Нажимай на слова по порядку и собери предложение по-английски.",
    items: [
      { id: "memorise", q: "Мне нужно выучить эти слова.", s: "I need to memorise these words." },
      { id: "repeat", q: "Повтори вопрос, пожалуйста.", s: "Please repeat the question." },
      { id: "definition", q: "Какое определение у этого слова?", s: "What is the definition of this word?" },
      { id: "record", q: "Давай запишем песню.", s: "Let's record the song." },
      { id: "memory", q: "У него отличная память.", s: "He has a great memory." },
      { id: "stick", q: "Я приклею марку на письмо.", s: "I will stick the stamp on the letter." },
      { id: "strategy", q: "Нам нужен хороший план.", s: "We need a good strategy." }
    ] }
];
