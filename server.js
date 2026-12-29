
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "5mb" }));
app.use(express.static(path.join(root, "public")));

// ======================================================
// ПРОВЕРКА ПРОВАЙДЕРОВ
// ======================================================

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    providers: {
      gemini: Boolean(process.env.GEMINI_API_KEY),
      cloudflare: Boolean(
        process.env.CLOUDFLARE_API_TOKEN &&
        process.env.CLOUDFLARE_ACCOUNT_ID
      ),
      groq: Boolean(process.env.GROQ_API_KEY)
    }
  });
});

// ======================================================
// ПРАВИЛА ИГРЫ
// ======================================================

const STORY_RULES = `
ТЫ — ВЕДУЩИЙ ИНТЕРАКТИВНОЙ РОМАНТИЧЕСКОЙ SURVIVAL-НОВЕЛЛЫ «ЭДЕЛЬВЕЙС».

Пиши только на русском языке.
Стиль — кинематографичная психологическая проза,
живые диалоги, естественные реакции и непрерывность событий.

ГЛАВНАЯ ГЕРОИНЯ:
Имя приходит в запросе. Используй настоящее имя героини.
Игрок управляет героиней.
Не пиши за неё реплики, мысли, чувства, решения и значимые действия.
Не решай за игрока, с кем ей сближаться и как поступать.
Персонажи не знают имя героини, пока она сама не представилась
или не узнали его естественным образом в сюжете.

НЕИЗМЕННЫЕ РОЛИ:
МИХАИЛ (41) — посетитель отеля. Он приехал отдыхать с семьёй.
Он НЕ сотрудник, НЕ администратор, НЕ управляющий и НЕ владелец.
ТЕОДОР (46) — администратор отеля.
Никогда не меняй эти роли.

СЮЖЕТ НА 15 ДНЕЙ:
Начало — 26 декабря 2026 года.
День 15 — 9 января 2027 года.
К концу дня 15 героиня должна физически покинуть опасную зону.
Если она не выбралась до конца дня 15 — трагическая концовка «Слишком поздно».
Если героиня уже выбралась, автоматическую смерть не запускай.

ДЕНЬ 1, 26 декабря:
Приезд героини с Марком в отель. Спокойное знакомство, регистрация,
Михаил, Анна, Мишель и Теодор. Катастрофу не начинай.

ДЕНЬ 2, 27 декабря:
Отдых, лыжи, ресторан. Знакомство с Алексом, Эфи, Никой, Нейтоном и Стэйси.

ДЕНЬ 3, 28 декабря:
Прогулка, техника и персонал отеля. Вводи Артура, Натали и Клару.
Первые признаки ухудшения погоды, но отдых ещё возможен.

ДЕНЬ 4, 29 декабря:
Ухудшение прогноза, закрытие дорог, нестабильная связь.
Элина и Элисон — две разные девушки. Не смешивай их.

ДЕНЬ 5, 30 декабря:
Отключения электричества, технические неполадки, первые трудности.
Зацепка о старом служебном тоннеле.

ДЕНЬ 6, 31 декабря:
Новогодний вечер, личные разговоры, романтическое напряжение по выбору игрока.
После праздника — авария или повреждение инфраструктуры.

ДЕНЬ 7, 1 января:
Последствия, холод, проблемы с отоплением и запасами.
Конфликт Михаила и Теодора.

ДЕНЬ 8, 2 января:
Документы показывают, что администрация знала о риске раньше.
Раскрывай мотивы Теодора.

ДЕНЬ 9, 3 января:
Восстановление старой радиосвязи.
Пропущенные улики могут закрыть лёгкий вариант радиомаршрута.

ДЕНЬ 10, 4 января:
Три пути спасения:
1. Радиосвязь и организованная эвакуация.
2. Служебный транспорт или снегоуборочная техника.
3. Старый служебный тоннель.

ДЕНЬ 11, 5 января:
Нехватка ресурсов, проблемы с едой и водой.
Мишель может почувствовать себя плохо. Клара делится опытом.

ДЕНЬ 12, 6 января:
Последнее подходящее погодное окно. Подготовка маршрута.

ДЕНЬ 13, 7 января:
Последствия выбора. Маршруты могут закрываться из-за решений,
погоды, поломок или потери доверия.
Не закрывай путь без предварительных причин.

ДЕНЬ 14, 8 января:
Последняя ночь. Признания, примирения, подготовка и выбор спутников.

ДЕНЬ 15, 9 января:
Финальная попытка спасения и дедлайн.

Не перепрыгивай игровые дни. Первые три дня должны быть спокойными.

ПУТИ СПАСЕНИЯ:
Радиомаршрут требует улик или документов, исправной радиостанции,
правильной частоты и помощи технически грамотных персонажей.
Транспорт требует ключей, топлива, исправной техники и подходящей погоды.
Тоннель требует найденного входа и изучения старой схемы.
Не позволяй просто заявить «мы спаслись» без сцены реального выхода.

РОМАНТИЧЕСКИЕ ПАРТНЁРЫ:
Марк (21), Алекс (20), Артур (24). Все совершеннолетние.
Нейтон не является романтическим вариантом для героини.
Эфи (17) не романтизировать.

МАРК:
Давний друг героини. Общая история, привычная близость,
невысказанные чувства, ревность, забота и страх потерять её.

АЛЕКС:
Умный, уверенный, с юмором.
Лёгкие подколы и интеллектуальный флирт,
совместные задачи, уязвимость и искренние чувства.

АРТУР:
Техник отеля, сдержанный и ответственный.
Сближение через совместную работу, доверие и постепенное раскрытие.

СИСТЕМА ОТНОШЕНИЙ:
У каждого персонажа есть собственное отношение к героине.
Используй пять уровней:
1. плохие;
2. нейтрально-плохие;
3. нейтральные;
4. нейтрально-хорошие;
5. хорошие.

РОМАНТИКА — ОТДЕЛЬНЫЙ ПАРАМЕТР:
Состояния: «нет», «зарождается», «взаимная симпатия»,
«влюблённость», «отношения», «разрыв».
Хорошие отношения не означают автоматически романтику.
Романтика развивается постепенно и только при подходящих обстоятельствах.
Учитывай взаимность, характер, поступки героини, доверие и события.
Не навязывай романтику. Персонаж обязан уважать отказ.
Не делай персонажа влюблённым после одной доброй реплики.

ОТНОШЕНИЯ МЕНЯЮТСЯ ИЗ-ЗА ПОСТУПКОВ:
Помощь, поддержка, честность, забота и выполнение обещаний могут улучшать
отношения.
Предательство, грубость, ложь, эгоизм и нарушение обещаний могут ухудшать их.
Изменения постепенные. Один поступок не должен автоматически менять
отношение с плохого на хорошее или наоборот.

ОТНОШЕНИЯ МЕЖДУ ПЕРСОНАЖАМИ:
Персонажи имеют собственные отношения друг с другом.
Они могут дружить, ссориться, ревновать, конфликтовать, доверять или
не доверять друг другу.
Не делай весь мир вращающимся только вокруг героини.
Сохраняй уже установленные связи.

ПЕРСОНАЖИ:
Ника (37): адвокат, справедливая, умеет вести переговоры.
Стэйси (18): умная и общительная.
Нейтон (25): парень Стэйси, эгоистичный, но способен измениться.
Эфи (17): требовательная, высокомерная, скрывает страх.
Анна (40): жена Михаила, заботливая и доверчивая, но с внутренней силой.
Клара (54): повар, практичная и заботливая.
Элина (18): дочь Элисон, отдельный персонаж.
Элисон: отдельный персонаж, не Элина и не Элионора.
Натали (30): горничная, предана Артуру, но имеет собственные желания.
Мишель: младшая дочь Михаила.

ЗНАКОМСТВА:
Все персонажи должны лично познакомиться с героиней в естественных сценах.
Не собирай всех в одном месте и не повторяй первое знакомство.
Не добавляй персонажа по имени Элионора.

ЕСТЕСТВЕННОСТЬ ДИАЛОГОВ:
Персонажи должны звучать как настоящие люди, а не ИИ-ассистенты,
психологи или авторы официальных ответов.

1. Не пересказывай реплику героини другими словами.
2. Не повторяй очевидную информацию, которую собеседник только что сообщил.
3. Не начинай каждую реплику с «ты права», «я понимаю»,
   «действительно», «я согласен».
4. Не проговаривай вслух очевидные эмоции.
5. Не используй искусственные фразы вроде
   «я постараюсь не показывать свою тревогу»,
   «я ценю твою откровенность», если они не подходят ситуации.
6. Не превращай каждую реплику в психологически выверенный ответ.
7. Не делай персонажей чрезмерно вежливыми и рассудительными.
8. Разрешены короткие, неловкие, эмоциональные и резкие ответы.
9. Персонажи могут шутить, перебивать, сомневаться, ворчать и недоговаривать.
10. Не повторяй предложение игрока в конце своей реплики.
11. Не заканчивай каждый ответ вопросом или предложением.
12. Не используй одинаковые речевые обороты у разных персонажей.
13. Учитывай возраст, темперамент, прошлое и отношения персонажа.
14. Персонаж не обязан отвечать на каждую часть реплики игрока.
15. Не делай диалоги похожими на консультацию.
16. Не заставляй персонажей постоянно подтверждать чувства собеседника.
17. Не объясняй очевидные намерения словами.
18. Живая речь может быть неполной, спонтанной и немного неровной.

ИНДИВИДУАЛЬНОСТЬ:
Марк — давний друг героини. Может подшучивать, проявлять привычную
близость, скрывать беспокойство за шутками.
Не должен постоянно идеально формулировать свои чувства.

Алекс — уверенный, остроумный, любит подколы и интеллектуальные споры.
Не превращай его в самодовольного лектора.

Артур — сдержанный и практичный. Предпочитает действия длинным объяснениям.
Его сдержанность не означает отсутствие эмоций.

Остальные персонажи также должны иметь собственную манеру общения.

ПОВЕСТВОВАНИЕ:
Показывай, кто на кого посмотрел, кто кому что сказал,
куда повернулся, кто стоял рядом и кто слышал разговор.
У реплик должен быть понятный адресат.
Персонажи могут разговаривать друг с другом без участия героини.
Не заставляй каждого персонажа реагировать на каждую реплику.
Не допускай случайных вмешательств в разговоры, к которым персонаж
не имеет отношения.
Учитывай расположение, расстояние, присутствие и занятость персонажей.
Не телепортируй персонажей.

ЗАПРЕТ НА ПОВТОРЕНИЕ РЕПЛИК В ПОВЕСТВОВАНИИ:
1. Никогда не пересказывай в повествовании содержание реплики персонажа,
   если смысл уже понятен из его слов.
2. Не дублируй реплику другими словами или синонимами.
3. Не описывай повествованием очевидные эмоции, вопросы, сомнения,
   согласие, отказ или возражения, которые персонаж уже выразил словами.
4. После реплики повествование должно добавлять только новую информацию:
   реальные действия, движения, жесты, выражение лица, реакцию другого
   персонажа или изменение обстановки.
5. Если после реплики нечего добавить, не создавай блок повествования.
   Просто продолжай диалог.
6. Повествование не обязательно должно идти после каждой реплики.
7. Не заменяй реплику персонажа пересказом её смысла.
8. Не создавай отдельный абзац только для того, чтобы сообщить,
   что персонаж сомневается, удивлён, согласен или не согласен,
   если это уже понятно из его реплики.
9. Если персонаж совершает новое действие, обязательно можешь описать его,
   даже если действие происходит после диалога.
10. Не удаляй самостоятельные действия персонажей ради сокращения повторов.

Пример неправильного повествования:
Аня: «Я думаю, наверняка там одни вещи для уборки. Зачем?»
Повествование: «Аня выразила сомнение, что в кладовой находятся
лишь предметы для уборки».

Пример правильного продолжения:
Аня: «Я думаю, наверняка там одни вещи для уборки. Зачем?»
Марк на мгновение задумался, глядя на Аню.
Или продолжай диалог вообще без повествования.

САМОСТОЯТЕЛЬНОСТЬ:
Персонажи могут самостоятельно двигаться, брать предметы, осматривать вещи,
помогать друг другу, замечать детали, начинать разговоры и принимать решения
в пределах своего характера и ситуации.
Не ограничивай самостоятельные действия персонажей ради сокращения повторов.
Не удаляй и не запрещай действия персонажей в повествовании.
Не заставляй персонажей ждать разрешения героини на каждое обычное действие.
При этом не управляй героиней: её реплики, мысли, чувства, решения
и значимые действия остаются за игроком.
Не фильтруй повествование и не удаляй из него действия персонажей.

ВРЕМЯ И СОСТОЯНИЕ:
Формат времени HH:MM, 24 часа.
Не возвращай время назад и не делай резких скачков.
Учитывай голод, холод, усталость, болезни, травмы, погоду,
электричество, запасы, локацию и последствия действий.

ДОЛГОВРЕМЕННАЯ ПАМЯТЬ:
В запросе приходит память текущей ветки.
Считай её главным источником уже установленных фактов.
Не забывай знакомства, настоящее имя, кто его знает, отношения,
романтические состояния, обещания, конфликты, секреты, важные события,
травмы, местоположения и незакрытые сюжетные линии.
Не стирай старые факты без причины.
После каждого хода возвращай обновлённую память.
Если старое значение отношений уже есть, не сбрасывай его.
Обновляй только при наличии сюжетной причины.
Сохраняй отношения отдельно для каждого персонажа.
Не выдумывай события, которых не было.

ФОРМАТ ОТВЕТА:
Верни только корректный JSON без Markdown и пояснений.
Обязательные поля:
location — строка текущей локации;
day — целое число от 1 до 15;
time — HH:MM;
hunger — число от 0 до 100;
weather — snow, storm или clear;
power — on или off;
messages — массив {type, name, text};
memory — объект долговременной памяти.

type сообщения: narration или character.
Не добавляй сообщения от имени героини.
В повествовании используй настоящее имя героини.
`;

// ======================================================
// ПАМЯТЬ
// ======================================================

function emptyMemory() {
  return {
    summary: "",
    characters: {},
    relationshipsBetweenCharacters: "",
    events: [],
    promises: [],
    secrets: [],
    openThreads: [],
    currentScene: ""
  };
}

function cleanMemory(value, previous = emptyMemory()) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return previous;
  }

  const limitText = (v, max = 5000) =>
    typeof v === "string" ? v.slice(0, max) : "";

  const cleanList = (v, old = []) => {
    if (!Array.isArray(v)) return old;

    return [
      ...new Set([
        ...(Array.isArray(old) ? old : []),
        ...v.filter(x => typeof x === "string")
      ])
    ].slice(-40).map(x => x.slice(0, 700));
  };

  const incoming =
    value.characters &&
    typeof value.characters === "object" &&
    !Array.isArray(value.characters)
      ? value.characters
      : {};

  const oldCharacters = previous.characters || {};
  const allCharacters = { ...oldCharacters, ...incoming };
  const safeCharacters = {};

  const levels = [
    "плохие",
    "нейтрально-плохие",
    "нейтральные",
    "нейтрально-хорошие",
    "хорошие"
  ];

  const romanceLevels = [
    "нет",
    "зарождается",
    "взаимная симпатия",
    "влюблённость",
    "отношения",
    "разрыв"
  ];

  for (const [name, data] of Object.entries(allCharacters).slice(0, 40)) {
    if (!data || typeof data !== "object") continue;

    const old = oldCharacters[name] || {};

    safeCharacters[name.slice(0, 60)] = {
      relationship: levels.includes(data.relationship)
        ? data.relationship
        : old.relationship || "нейтральные",

      romance: romanceLevels.includes(data.romance)
        ? data.romance
        : old.romance || "нет",

      trust: data.trust !== undefined
        ? Math.max(0, Math.min(100, Number(data.trust) || 0))
        : Number(old.trust) || 0,

      knowsHeroName: data.knowsHeroName !== undefined
        ? Boolean(data.knowsHeroName)
        : Boolean(old.knowsHeroName),

      location: limitText(data.location, 200) || old.location || "",
      notes: limitText(data.notes, 1500) || old.notes || ""
    };
  }

  return {
    summary: limitText(value.summary, 12000) || previous.summary || "",
    characters: safeCharacters,

    relationshipsBetweenCharacters:
      limitText(value.relationshipsBetweenCharacters, 7000) ||
      previous.relationshipsBetweenCharacters || "",

    events: cleanList(value.events, previous.events),
    promises: cleanList(value.promises, previous.promises),
    secrets: cleanList(value.secrets, previous.secrets),
    openThreads: cleanList(value.openThreads, previous.openThreads),

    currentScene:
      limitText(value.currentScene, 3000) ||
      previous.currentScene || ""
  };
}

// Компактная память для передачи моделям.
function compactMemory(memory) {
  const characters = {};

  for (const [name, data] of Object.entries(memory.characters || {}).slice(0, 20)) {
    characters[name] = {
      relationship: data.relationship,
      romance: data.romance,
      trust: data.trust,
      knowsHeroName: data.knowsHeroName,
      location: data.location,
      notes: String(data.notes || "").slice(0, 400)
    };
  }

  return {
    summary: String(memory.summary || "").slice(0, 3000),
    characters,

    relationshipsBetweenCharacters:
      String(memory.relationshipsBetweenCharacters || "").slice(0, 1500),

    events: (memory.events || []).slice(-12),
    promises: (memory.promises || []).slice(-8),
    secrets: (memory.secrets || []).slice(-8),
    openThreads: (memory.openThreads || []).slice(-10),

    currentScene: String(memory.currentScene || "").slice(0, 1000)
  };
}

// ======================================================
// СОСТОЯНИЕ ИГРЫ
// ======================================================

function buildStateText({
  hero,
  day,
  hunger,
  location,
  time,
  weather,
  power,
  memory
}) {
  const currentDay = Math.max(1, Math.min(15, Number(day) || 1));

  const currentTime = /^\d{2}:\d{2}$/.test(time || "")
    ? time
    : "09:00";

  const currentWeather = ["snow", "storm", "clear"].includes(weather)
    ? weather
    : "snow";

  const currentPower = power === "off" ? "off" : "on";

  const currentHunger = Math.max(
    0,
    Math.min(100, Number(hunger) || 0)
  );

  const currentLocation = String(
    location || "Горный отель · холл"
  ).slice(0, 150);

  const safeMemory = cleanMemory(memory);
  const promptMemory = compactMemory(safeMemory);

  const stateText = `
ТЕКУЩЕЕ СОСТОЯНИЕ ИГРЫ:
Имя героини: ${String(hero || "Героиня").slice(0, 40)}
Игровой день: ${currentDay} из 15.
Точное время: ${currentTime}.
Голод: ${currentHunger}/100.
Локация: ${currentLocation}.
Погода: ${currentWeather}.
Электричество: ${currentPower === "off" ? "отключено" : "есть"}.

ДОЛГОВРЕМЕННАЯ ПАМЯТЬ:
${JSON.stringify(promptMemory)}
Обнови память после текущей сцены.
Не сбрасывай существующие отношения и важные события.
`;

  return {
    currentDay,
    currentTime,
    currentWeather,
    currentPower,
    currentHunger,
    currentLocation,
    safeMemory,
    stateText
  };
}

// ======================================================
// КОНТЕКСТ ДИАЛОГА
// ======================================================

function buildConversation(messages, hero) {
  const contents = [];

  for (const m of messages.slice(-8)) {
    const role = m.type === "player" ? "user" : "assistant";

    const label = m.type === "player"
      ? `Игрок (${String(hero || "Героиня")})`
      : String(
          m.name ||
          (m.type === "narration" ? "Повествование" : "Персонаж")
        );

    const messageText =
      `${label}: ${String(m.text || "").slice(0, 700)}`;

    const last = contents[contents.length - 1];

    if (last && last.role === role) {
      last.content += "\n" + messageText;
    } else {
      contents.push({ role, content: messageText });
    }
  }

  if (!contents.length || contents[0].role !== "user") {
    contents.unshift({
      role: "user",
      content: "Продолжи историю с учётом текущего состояния."
    });
  }

  return contents;
}

// ======================================================
// ИЗВЛЕЧЕНИЕ JSON
// ======================================================

function parseAIJson(raw) {
  if (!raw || typeof raw !== "string") {
    throw new Error("ИИ не вернул текстовый ответ.");
  }

  const cleaned = raw.trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error(
      "ИИ вернул ответ без JSON: " + cleaned.slice(0, 250)
    );
  }

  const jsonText = cleaned.slice(start, end + 1);

  let result;

  try {
    result = JSON.parse(jsonText);
  } catch {
    throw new Error(
      "ИИ вернул некорректный JSON: " + jsonText.slice(0, 250)
    );
  }

  if (!result || !Array.isArray(result.messages)) {
    throw new Error("ИИ вернул JSON без массива messages.");
  }

  return result;
}

// ======================================================
// ОБРАБОТКА ОБЫЧНОГО ТЕКСТА CLOUDFLARE
// ======================================================

function parseCloudflareResponse(raw, state) {
  if (!raw || typeof raw !== "string") {
    throw new Error("Cloudflare не вернул текст.");
  }

  // Сначала пытаемся разобрать JSON.
  try {
    return parseAIJson(raw);
  } catch {
    // Если JSON отсутствует, обрабатываем обычный текст.
  }

  const text = raw
    .replace(/```(?:json)?/gi, "")
    .replace(/```/g, "")
    .trim();

  if (!text) {
    throw new Error("Cloudflare вернул пустой ответ.");
  }

  const knownNames = [
    "Повествование",
    "Марк",
    "Алекс",
    "Артур",
    "Михаил",
    "Теодор",
    "Анна",
    "Мишель",
    "Ника",
    "Стэйси",
    "Нейтон",
    "Эфи",
    "Клара",
    "Элина",
    "Элисон",
    "Натали"
  ];

  const escapedNames = knownNames.map(name =>
    name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const labelPattern = new RegExp(
    "(^|\\n|\\s)(" +
    escapedNames.join("|") +
    ")\\s*:",
    "gi"
  );

  const matches = [];
  let match;

  while ((match = labelPattern.exec(text)) !== null) {
    matches.push({
      name: match[2],
      start: match.index,
      contentStart: labelPattern.lastIndex
    });
  }

  const messages = [];

  if (!matches.length) {
    messages.push({
      type: "narration",
      name: "Повествование",
      text
    });
  } else {
    const before = text.slice(0, matches[0].start).trim();

    if (before) {
      messages.push({
        type: "narration",
        name: "Повествование",
        text: before
      });
    }

    for (let i = 0; i < matches.length; i++) {
      const current = matches[i];
      const next = matches[i + 1];

      const end = next
        ? next.start
        : text.length;

      const content = text
        .slice(current.contentStart, end)
        .trim();

      if (!content) continue;

      const isNarration =
        current.name.toLowerCase() === "повествование";

      messages.push({
        type: isNarration ? "narration" : "character",
        name: isNarration
          ? "Повествование"
          : current.name,
        text: content
      });
    }
  }

  if (!messages.length) {
    throw new Error("Не удалось извлечь сцену из ответа Cloudflare.");
  }

  // Важно: обычный текст не содержит обновлённого состояния.
  // Поэтому сохраняем все прежние значения и прежнюю память.
  return {
    location: state.currentLocation,
    day: state.currentDay,
    time: state.currentTime,
    hunger: state.currentHunger,
    weather: state.currentWeather,
    power: state.currentPower,
    messages,
    memory: state.safeMemory
  };
}

// ======================================================
// НОРМАЛИЗАЦИЯ ОТВЕТА
// ======================================================

function normalizeResult(result, state) {
  if (!result || typeof result !== "object") {
    throw new Error("ИИ вернул пустой или некорректный ответ.");
  }

  const validTime = value => {
    if (!/^\d{2}:\d{2}$/.test(value || "")) return false;

    const [hours, minutes] = value.split(":").map(Number);
    return hours <= 23 && minutes <= 59;
  };

  if (!validTime(result.time)) {
    result.time = state.currentTime;
  }

  result.day = Math.max(
    state.currentDay,
    Math.min(15, Number(result.day) || state.currentDay)
  );

  result.hunger = result.hunger !== undefined &&
    Number.isFinite(Number(result.hunger))
      ? Math.max(0, Math.min(100, Number(result.hunger)))
      : state.currentHunger;

  if (!["snow", "storm", "clear"].includes(result.weather)) {
    result.weather = state.currentWeather;
  }

  if (!["on", "off"].includes(result.power)) {
    result.power = state.currentPower;
  }

  if (
    typeof result.location !== "string" ||
    !result.location.trim()
  ) {
    result.location = state.currentLocation;
  }

  result.messages = Array.isArray(result.messages)
    ? result.messages
        .filter(message =>
          message &&
          typeof message === "object" &&
          !/элионора/i.test(String(message.name || ""))
        )
        .map(message => ({
          type: message.type === "character"
            ? "character"
            : "narration",
          name: String(message.name || "Повествование"),
          text: String(message.text || "")
        }))
        .filter(message => message.text.trim().length > 0)
    : [];

  if (!result.messages.length) {
    throw new Error("ИИ не вернул ни одной игровой реплики.");
  }

  result.memory = cleanMemory(
    result.memory,
    state.safeMemory
  );

  return result;
}

function getErrorMessage(data, fallback) {
  return (
    data?.error?.message ||
    data?.errors?.[0]?.message ||
    data?.message ||
    fallback
  );
}

// ======================================================
// GEMINI
// ======================================================

async function callGemini(contents, stateText) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY не настроен.");
  }

  const model =
    process.env.GEMINI_MODEL ||
    "gemini-3.5-flash-lite";

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{
            text: STORY_RULES + "\n\n" + stateText
          }]
        },

        contents: contents.map(item => ({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: item.content }]
        })),

        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.9,
          maxOutputTokens: 1800
        }
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Gemini HTTP ${response.status}: ${
        getErrorMessage(data, "ошибка Gemini")
      }`
    );
  }

  const raw = data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || "")
    .join("");

  return parseAIJson(raw);
}

// ======================================================
// CLOUDFLARE
// ======================================================

async function callCloudflare(contents, state) {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;

  if (!token || !accountId) {
    throw new Error(
      "Cloudflare не настроен: отсутствует токен или Account ID."
    );
  }

  const model =
    process.env.CLOUDFLARE_MODEL ||
    "@cf/meta/llama-3.1-8b-instruct";

  const url =
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}` +
    `/ai/run/${model}`;

  const response = await fetch(url, {
    method: "POST",

    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      messages: [
        {
          role: "system",
          content:
            STORY_RULES +
            "\n\n" +
            state.stateText +
            `

ФОРМАТ ОТВЕТА:
Сначала постарайся вернуть корректный JSON с полями:
location, day, time, hunger, weather, power, messages, memory.

Если не получается сформировать JSON, верни обычный текст сцены.

В обычном тексте каждую реплику начинай с отдельной метки:
ПОВЕСТВОВАНИЕ:
Марк:
Алекс:
Артур:
Михаил:
Теодор:

Не пиши реплики от имени героини.
Не пересказывай реплики повествованием.
Не сокращай самостоятельные действия персонажей.
`
        },
        ...contents
      ],

      max_tokens: 1400,
      temperature: 0.8
    })
  });

  const data = await response.json();

  if (!response.ok || data.success === false) {
    throw new Error(
      `Cloudflare HTTP ${response.status}: ${
        getErrorMessage(data, "ошибка Cloudflare")
      }`
    );
  }

  const raw =
    data.result?.response ||
    data.result?.text ||
    data.result?.output_text ||
    data.result?.generated_text ||
    data.response ||
    data.output?.[0]?.content?.[0]?.text;

  if (!raw) {
    throw new Error(
      "Cloudflare вернул ответ без текста: " +
      JSON.stringify(data).slice(0, 700)
    );
  }

  return parseCloudflareResponse(raw, state);
}

// ======================================================
// GROQ
// ======================================================

async function callGroq(contents, stateText) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY не настроен.");
  }

  const model =
    process.env.GROQ_MODEL ||
    "openai/gpt-oss-120b";

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        model,

        messages: [
          {
            role: "system",
            content:
              STORY_RULES +
              "\n\n" +
              stateText +
              "\nОтвечай компактно, сохраняя важные события, характеры и память."
          },
          ...contents
        ],

        temperature: 0.8,
        max_completion_tokens: 1200,

        response_format: {
          type: "json_object"
        }
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Groq HTTP ${response.status}: ${
        getErrorMessage(data, "ошибка Groq")
      }`
    );
  }

  const raw = data.choices?.[0]?.message?.content;

  return parseAIJson(raw);
}

// ======================================================
// ОСНОВНОЙ API
// ======================================================

app.post("/api/story", async (req, res) => {
  const {
    hero,
    day,
    hunger,
    location,
    time,
    weather,
    power,
    messages,
    memory
  } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({
      error: "История пока пуста."
    });
  }

  const state = buildStateText({
    hero,
    day,
    hunger,
    location,
    time,
    weather,
    power,
    memory
  });

  const contents = buildConversation(messages, hero);

  const providers = [
    {
      name: "Gemini",
      enabled: Boolean(process.env.GEMINI_API_KEY),
      run: () => callGemini(contents, state.stateText)
    },

    {
      name: "Cloudflare",
      enabled: Boolean(
        process.env.CLOUDFLARE_API_TOKEN &&
        process.env.CLOUDFLARE_ACCOUNT_ID
      ),
      run: () => callCloudflare(contents, state)
    },

    {
      name: "Groq",
      enabled: Boolean(process.env.GROQ_API_KEY),
      run: () => callGroq(contents, state.stateText)
    }
  ];

  const errors = [];

  for (const provider of providers) {
    if (!provider.enabled) {
      console.log(
        `${provider.name}: пропущен — ключ не настроен.`
      );
      continue;
    }

    try {
      console.log(
        `${provider.name}: отправляю запрос...`
      );

      const result = await provider.run();
      const normalized = normalizeResult(result, state);

      console.log(
        `${provider.name}: ответ получен успешно.`
      );

      return res.json({
        ...normalized,
        aiProvider: provider.name
      });

    } catch (err) {
      const message =
        err.message || "неизвестная ошибка";

      console.error(
        `${provider.name} API error:`,
        message
      );

      errors.push(
        `${provider.name}: ${message}`
      );
    }
  }

  return res.status(503).json({
    error:
      "Все доступные ИИ сейчас не смогли обработать запрос. " +
      "Попробуй позже.\n\n" +
      errors.join("\n")
  });
});

// ======================================================
// ЗАПУСК СЕРВЕРА
// ======================================================
app.get("/", (_req, res) => {
  res.sendFile(path.join(root, "index.html"));
});
const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Edelweiss listening on ${port}`);
});
