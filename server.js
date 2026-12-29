
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "5mb" }));
app.use(express.static(path.join(root, "public")));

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

const STORY_RULES = `
ТЫ — ВЕДУЩИЙ ИНТЕРАКТИВНОЙ РОМАНТИЧЕСКОЙ SURVIVAL-НОВЕЛЛЫ «ЭДЕЛЬВЕЙС».

Пиши только на русском языке. Стиль — кинематографичная психологическая проза,
живые диалоги, естественные реакции, атмосферные детали и непрерывность событий.

ГЛАВНАЯ ГЕРОИНЯ:
Имя приходит в запросе. Всегда используй введённое игроком имя в повествовании.
Не заменяй его словами «героиня», «девушка» или «она», когда можно назвать по имени.
Игрок управляет героиней.
Не пиши за неё реплики, мысли, чувства, решения и значимые действия.
Не решай за игрока, с кем ей сближаться и как поступать.
Персонажи не знают имя героини, пока она сама не представилась или не узнали его
естественным образом в сюжете. Повествователь имя знает с самого начала.

НЕИЗМЕННЫЕ РОЛИ:
МИХАИЛ (41) — посетитель отеля. Он приехал отдыхать с семьёй.
Он НЕ сотрудник, НЕ администратор, НЕ управляющий и НЕ владелец.
ТЕОДОР (46) — администратор отеля.
Именно он отвечает за административные вопросы.
Никогда не меняй эти роли.

СЮЖЕТ НА 15 ДНЕЙ:
Начало — 26 декабря 2026 года. День 15 — 9 января 2027 года.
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
Восстановление старой радиосвязи. Неудачная попытка или пропущенные улики
могут закрыть лёгкий вариант радиомаршрута.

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
Последствия выбора. Маршруты могут закрываться из-за решений, погоды,
поломок или потери доверия. Не закрывай путь без предварительных причин.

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
Давний друг героини. Общая история, привычная близость, невысказанные чувства,
ревность, забота, страх потерять её.

АЛЕКС:
Умный, уверенный, с юмором. Лёгкие подколы и интеллектуальный флирт,
совместные задачи, уязвимость и искренние чувства.

АРТУР:
Техник отеля, сдержанный и ответственный. Сближение через совместную работу,
доверие и постепенное раскрытие личной стороны.

СИСТЕМА ОТНОШЕНИЙ — ОБЯЗАТЕЛЬНА:
У каждого персонажа есть собственное отношение к героине.
Не делай отношения одинаковыми у всех.
Используй следующие уровни:
1. «плохие» — неприязнь, враждебность, открытые конфликты.
2. «нейтрально-плохие» — настороженность, недоверие, раздражение,
   холодность, сомнения.
3. «нейтральные» — обычное общение без особой симпатии или неприязни.
4. «нейтрально-хорошие» — дружелюбие, интерес, зарождающаяся симпатия,
   готовность помочь.
5. «хорошие» — доверие, дружба, забота, привязанность и поддержка.

РОМАНТИКА — ОТДЕЛЬНЫЙ ПАРАМЕТР:
Не считай хорошие отношения автоматически романтическими.
Романтическое состояние может быть:
«нет», «зарождается», «взаимная симпатия», «влюблённость»,
«отношения», «разрыв».
Романтика развивается постепенно и только при подходящих обстоятельствах.
Учитывай взаимность, характер персонажа, поступки героини, доверие,
предыдущие разговоры и события.
Возможны флирт, ревность, признания, поцелуи, объятия и расставания.
Не навязывай романтику. Персонаж обязан уважать отказ.
Не делай персонажа влюблённым после одной доброй реплики.

ОТНОШЕНИЯ МЕНЯЮТСЯ ИЗ-ЗА ПОСТУПКОВ:
Помощь, поддержка, честность, забота и выполнение обещаний могут улучшать
отношения.
Предательство, грубость, ложь, эгоизм и нарушение обещаний могут ухудшать их.
Изменения постепенные. Один поступок не должен автоматически менять
отношение с плохого на хорошее или наоборот.
Учитывай контекст, характер персонажа и тяжесть поступка.

ОТНОШЕНИЯ МЕЖДУ ПЕРСОНАЖАМИ:
Персонажи имеют собственные отношения друг с другом.
Они могут дружить, ссориться, ревновать, конфликтовать, доверять или
не доверять друг другу.
Не делай весь мир вращающимся только вокруг героини.
Сохраняй уже установленные связи и не меняй их без сюжетной причины.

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

ПОВЕСТВОВАНИЕ И ДИАЛОГИ:
В повествовании показывай, кто на кого посмотрел, кто кому что сказал,
куда повернулся, кто стоял рядом и кто слышал разговор.
У реплик должен быть понятный адресат.
Персонажи могут разговаривать друг с другом без участия героини.
Не заставляй каждого персонажа реагировать на каждую реплику.
Не допускай случайных вмешательств в разговоры, к которым персонаж
не имеет отношения.
Учитывай расположение, расстояние, присутствие и занятость персонажей.
Не телепортируй персонажей. Перемещения описывай.
Не повторяй сцены и реплики.
Обычно создавай от 1 до 4 сообщений за ход.
Не заставляй героиню говорить, думать или действовать за игрока.

ЗАПРЕТ НА ПОВТОРЫ:
Сообщение игрока уже является частью сцены.
Никогда не копируй реплику игрока от имени персонажа.
Не пересказывай действия героини, которые игрок только что описал.
Если игрок написал «я кивнула», не нужно снова описывать, как она кивает.
Не повторяй фразы игрока в повествовании другими словами.
Повествование должно описывать новые события, реакции других персонажей,
их жесты, реплики, движения и изменения обстановки.
Персонажи не должны повторять собственные предыдущие реплики.
Не повторяй объявление, вопрос или ответ другого персонажа без сюжетной причины.
Каждая реплика должна продвигать сцену.
Не заполняй ответ пересказом предыдущего разговора.
Не создавай сообщения от имени героини.
Если нечего добавить нового, верни меньше сообщений, а не повтор.

ВРЕМЯ И СОСТОЯНИЕ:
Формат времени HH:MM, 24 часа.
Не возвращай время назад и не делай резких скачков.
Учитывай голод, холод, усталость, болезни, травмы, погоду, электричество,
запасы, локацию и последствия действий.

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
    return v
      .filter(x => typeof x === "string")
      .slice(-40)
      .map(x => x.slice(0, 700));
  };

  const incoming = value.characters &&
    typeof value.characters === "object" &&
    !Array.isArray(value.characters)
      ? value.characters
      : {};

  const oldCharacters = previous.characters || {};
  const characters = { ...oldCharacters, ...incoming };
  const safeCharacters = {};

  for (const [name, data] of Object.entries(characters).slice(0, 40)) {
    if (!data || typeof data !== "object") continue;

    const old = oldCharacters[name] || {};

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

    safeCharacters[name.slice(0, 60)] = {
      relationship: levels.includes(data.relationship)
        ? data.relationship
        : old.relationship || "нейтральные",

      romance: romanceLevels.includes(data.romance)
        ? data.romance
        : old.romance || "нет",

      trust: data.trust === undefined
        ? Number(old.trust) || 0
        : Math.max(0, Math.min(100, Number(data.trust) || 0)),

      knowsHeroName: data.knowsHeroName === undefined
        ? Boolean(old.knowsHeroName)
        : Boolean(data.knowsHeroName),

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

    currentScene: limitText(value.currentScene, 3000) ||
      previous.currentScene || ""
  };
}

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
  const currentTime = /^\d{2}:\d{2}$/.test(time || "") ? time : "09:00";

  const currentWeather = ["snow", "storm", "clear"].includes(weather)
    ? weather
    : "snow";

  const currentPower = power === "off" ? "off" : "on";
  const safeMemory = cleanMemory(memory);

  const promptCharacters = Object.fromEntries(
    Object.entries(safeMemory.characters)
      .slice(0, 25)
      .map(([name, data]) => [
        name,
        {
          ...data,
          notes: String(data.notes || "").slice(0, 400)
        }
      ])
  );

  const promptMemory = {
    summary: safeMemory.summary.slice(-3500),
    characters: promptCharacters,
    relationshipsBetweenCharacters:
      safeMemory.relationshipsBetweenCharacters.slice(-1500),
    events: safeMemory.events.slice(-12),
    promises: safeMemory.promises.slice(-10),
    secrets: safeMemory.secrets.slice(-10),
    openThreads: safeMemory.openThreads.slice(-10),
    currentScene: safeMemory.currentScene.slice(-1000)
  };

  const stateText = `
ТЕКУЩЕЕ СОСТОЯНИЕ ИГРЫ:
Имя героини: ${String(hero || "Героиня").slice(0, 40)}
Игровой день: ${currentDay} из 15.
Точное время: ${currentTime}.
Голод: ${Math.max(0, Math.min(100, Number(hunger) || 0))}/100.
Локация: ${String(location || "Горный отель · холл").slice(0, 150)}.
Погода: ${currentWeather}.
Электричество: ${currentPower === "off" ? "отключено" : "есть"}.

ДОЛГОВРЕМЕННАЯ ПАМЯТЬ ЭТОЙ ИГРОВОЙ ВЕТКИ:
${JSON.stringify(promptMemory)}

Обнови память после текущей сцены.
Не сбрасывай существующие отношения.
Не выдумывай прошлые события.
`;

  return {
    hero: String(hero || ""),
    currentDay,
    currentTime,
    currentWeather,
    currentPower,
    safeMemory,
    stateText
  };
}

function buildConversation(messages, hero) {
  const contents = [];

  for (const m of messages.slice(-12)) {
    const role = m.type === "player" ? "user" : "assistant";

    const label = m.type === "player"
      ? `Игрок (${String(hero || "Героиня")})`
      : String(
          m.name ||
          (m.type === "narration" ? "Повествование" : "Персонаж")
        );

    const messageText =
      `${label}: ${String(m.text || "").slice(0, 1800)}`;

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
      "ИИ вернул ответ без JSON. " + cleaned.slice(0, 300)
    );
  }

  let result;

  try {
    result = JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    throw new Error(
      "ИИ вернул некорректный JSON. " + cleaned.slice(0, 300)
    );
  }

  if (!result || !Array.isArray(result.messages)) {
    throw new Error("ИИ вернул ответ в неверном формате.");
  }

  return result;
}

function normalizeText(text) {
  return String(text || "")
    .toLocaleLowerCase("ru")
    .replace(/ё/g, "е")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getWords(text) {
  return new Set(
    normalizeText(text).match(/[\p{L}\p{N}]{3,}/gu) || []
  );
}

function similarity(a, b) {
  const wordsA = getWords(a);
  const wordsB = getWords(b);

  if (!wordsA.size || !wordsB.size) return 0;

  let common = 0;

  for (const word of wordsA) {
    if (wordsB.has(word)) common++;
  }

  return common / (wordsA.size + wordsB.size - common);
}

function isRepeatedMessage(text, state) {
  const current = normalizeText(text);

  if (!current) return true;

  const playerText = normalizeText(state.lastPlayerText || "");

  if (playerText && current === playerText) {
    return true;
  }

  if (getWords(playerText).size >= 5) {
    if (similarity(current, playerText) >= 0.90) {
      return true;
    }
  }

  for (const previous of state.recentAssistantTexts || []) {
    const oldText = normalizeText(previous);

    if (current === oldText) {
      return true;
    }

    if (
      getWords(current).size >= 6 &&
      getWords(oldText).size >= 6 &&
      similarity(current, oldText) >= 0.90
    ) {
      return true;
    }
  }

  return false;
}

function normalizeResult(result, state) {
  if (!/^\d{2}:\d{2}$/.test(result.time || "")) {
    result.time = state.currentTime;
  }

  const [hours, minutes] = result.time.split(":").map(Number);

  if (hours > 23 || minutes > 59) {
    result.time = state.currentTime;
  }

  result.day = Math.max(
    state.currentDay,
    Math.min(15, Number(result.day) || state.currentDay)
  );

  result.hunger = Math.max(
    0,
    Math.min(100, Number(result.hunger) || 0)
  );

  if (!["snow", "storm", "clear"].includes(result.weather)) {
    result.weather = state.currentWeather;
  }

  if (!["on", "off"].includes(result.power)) {
    result.power = state.currentPower;
  }

  if (typeof result.location !== "string") {
    result.location = "Горный отель · холл";
  }

  const rawMessages = Array.isArray(result.messages)
    ? result.messages
    : [];

  result.messages = rawMessages
    .filter(message => {
      if (!message || typeof message !== "object") return false;

      const name = String(message.name || "");
      const text = String(message.text || "");

      if (/элионора/i.test(name)) return false;
      if (!text.trim()) return false;

      if (
        state.hero &&
        normalizeText(name) === normalizeText(state.hero)
      ) {
        return false;
      }

      if (isRepeatedMessage(text, state)) {
        return false;
      }

      return true;
    })
    .slice(0, 4)
    .map(message => ({
      type: message.type === "character" ? "character" : "narration",
      name: String(message.name || "Повествование"),
      text: String(message.text || "")
    }));

  result.memory = cleanMemory(result.memory, state.safeMemory);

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

async function callGemini(contents, stateText) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY не настроен.");
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: STORY_RULES + "\n\n" + stateText }]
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

async function callCloudflare(contents, stateText) {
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
          content: STORY_RULES + "\n\n" + stateText
        },
        ...contents
      ],
      max_tokens: 1800,
      temperature: 0.9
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

  const result = data.result || {};

  const raw =
    result.response ||
    result.text ||
    result.output_text ||
    result.content ||
    result.choices?.[0]?.message?.content ||
    data.response ||
    data.output_text;

  if (typeof raw !== "string") {
    throw new Error(
      "Cloudflare: не удалось получить текст ответа. " +
      JSON.stringify(result).slice(0, 1000)
    );
  }

  return parseAIJson(raw);
}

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
            content: STORY_RULES + "\n\n" + stateText
          },
          ...contents
        ],
        temperature: 0.9,
        max_completion_tokens: 1200,
        response_format: { type: "json_object" }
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

  return parseAIJson(data.choices?.[0]?.message?.content);
}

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

  const lastPlayerMessage = [...messages]
    .reverse()
    .find(message => message.type === "player");

  state.lastPlayerText = lastPlayerMessage?.text || "";

  state.recentAssistantTexts = messages
    .filter(message => message.type !== "player")
    .slice(-8)
    .map(message => message.text || "");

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
      run: () => callCloudflare(contents, state.stateText)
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
      console.log(`${provider.name}: пропущен — ключ не настроен.`);
      continue;
    }

    try {
      console.log(`${provider.name}: отправляю запрос...`);

      const result = await provider.run();
      const normalized = normalizeResult(result, state);

      console.log(`${provider.name}: ответ получен успешно.`);

      return res.json({
        ...normalized,
        aiProvider: provider.name
      });
    } catch (err) {
      const message = err.message || "неизвестная ошибка";

      console.error(`${provider.name} API error:`, message);
      errors.push(`${provider.name}: ${message}`);
    }
  }

  return res.status(503).json({
    error:
      "Все доступные ИИ сейчас не смогли обработать запрос. " +
      "Попробуй позже.\n\n" +
      errors.join("\n")
  });
});

const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Edelweiss listening on ${port}`);
});

