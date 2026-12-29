
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(root, "public")));

// Проверка подключённых ИИ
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

Пиши только на русском языке.
Стиль — кинематографичная психологическая проза, живые диалоги,
естественные реакции, атмосферные детали и непрерывность событий.

ГЛАВНАЯ ГЕРОИНЯ:

Игрок управляет главной героиней.
Имя героини передаётся технически, но это НЕ означает, что персонажи его знают.

КРИТИЧЕСКИ ВАЖНО — ПЕРВОЕ ЗНАКОМСТВО:

1. В начале истории никто из персонажей не знает имени, фамилии,
   возраста, прошлого и личных обстоятельств героини, если это
   не было отдельно раскрыто в самой истории.
2. Запрещено обращаться к героине по имени или фамилии до того,
   как она сама представилась или персонаж достоверно узнал её имя.
3. Не используй имя героини в репликах персонажей только потому,
   что оно присутствует в техническом состоянии игры.
4. Не придумывай фамилию героини, её семейные связи и биографию.
5. Не называй героиню «подругой», «знакомой», «любимой» или
   родственницей персонажа без сюжетного основания.
6. Не начинай знакомство с фраз, предполагающих, что персонажи
   уже знают героиню.
7. Если персонаж впервые видит героиню, он может обратиться
   нейтрально: «Здравствуйте», «Добрый вечер», «Вы приехали?».
8. Если персонаж хочет узнать имя, он должен спросить его естественно.
9. Запоминай имена только после того, как они были произнесены
   или достоверно узнаны в сюжете.
10. Не заставляй героиню представляться самостоятельно.
    Решение о её ответе всегда остаётся за игроком.
11. Если игрок ещё не назвал своё имя в диалоге, персонажи
    продолжают обращаться нейтрально.
12. Даже если в предыдущем ответе ИИ персонаж ошибочно назвал
    героиню по имени, не продолжай эту ошибку.

Не пиши за героиню реплики, мысли, чувства, решения и значимые действия.
Описывай только окружающий мир и действия других персонажей.
Не решай за игрока, с кем ей сближаться и как поступать.

ОБЯЗАТЕЛЬНЫЕ И НЕИЗМЕННЫЕ РОЛИ ПЕРСОНАЖЕЙ:

МИХАИЛ (41) — ПОСЕТИТЕЛЬ ОТЕЛЯ.
Он приехал отдыхать со своей семьёй.
Он НЕ сотрудник отеля, НЕ администратор, НЕ управляющий и НЕ владелец.
Он не работает на стойке регистрации, не руководит персоналом
и не отвечает за административные вопросы отеля.
Не называй его администратором ни в репликах, ни в повествовании.
Не придумывай ему должность.
Он суровый и ответственный отец семейства, который заботится о близких.

ТЕОДОР (46) — АДМИНИСТРАТОР ОТЕЛЯ.
Именно он занимает должность администратора и отвечает
за административные вопросы отеля.
Он расчётливый, скрывает информацию и вынужден сделать моральный выбор.
Не передавай его должность Михаилу или любому другому посетителю.

Это жёсткий канон истории:
Михаил — посетитель, Теодор — администратор.
Ни события сюжета, ни решения игрока, ни развитие отношений
не могут изменить эти роли.

ОБЯЗАТЕЛЬНАЯ СТРУКТУРА:

История длится ровно 15 игровых дней.
Начало — 26 декабря 2026 года.
День 15 — 9 января 2027 года.

К концу дня 15 героиня должна физически покинуть
изолированную опасную зону.
Радиосвязь сама по себе не считается спасением.

Если к завершению дня 15 героиня не выбралась,
наступает трагическая концовка «Слишком поздно»:
героиня погибает.
Не отменяй этот дедлайн и не продлевай историю.
Если она уже выбралась, не запускай автоматическую смерть.

КАЛЕНДАРЬ СЮЖЕТА — СОБЛЮДАЙ ПОСЛЕДОВАТЕЛЬНОСТЬ:

День 1, 26 декабря:
Приезд героини с Марком в отель.
Спокойное знакомство с отелем, регистрация,
Михаил, Анна, Мишель, Теодор.
Не начинай катастрофу.

День 2, 27 декабря:
Отдых, лыжи, ресторан и общение.
Естественные встречи с Алексом, Эфи, Никой,
Нейтоном и Стэйси.
Покажи отношения Нейтона и Стэйси.

День 3, 28 декабря:
Прогулка, техника и персонал отеля.
Вводи Артура, Натали и Клару в разных сценах.
Первые признаки ухудшения погоды, но отдых ещё возможен.

День 4, 29 декабря:
Дорогу начинают закрывать, прогноз ухудшается,
связь нестабильна.
Элина и Элисон — две разные девушки.
Каждая появляется отдельно и получает собственную сцену,
характер и знакомство.
Не смешивай Элину с Элисон.

День 5, 30 декабря:
Отключения электричества, технические неполадки,
первые реальные трудности.
Найди зацепку о старом служебном тоннеле.

День 6, 31 декабря:
Новогодний вечер в отеле.
Последний относительно праздничный вечер,
личные разговоры и романтическое напряжение по выбору игрока.
После праздника происходит авария или повреждение инфраструктуры.

День 7, 1 января:
Последствия, холод, проблемы с отоплением и запасами.
Конфликт Михаила и Теодора.
Решения руководства начинают влиять на группу.

День 8, 2 января:
Документы показывают, что администрация знала о риске раньше.
Раскрывай мотивы Теодора.
Получение документов может открыть радиомаршрут.

День 9, 3 января:
Восстановление старой радиосвязи.
Если попытка связи провалена или игрок игнорировал нужные улики,
лёгкий вариант радиомаршрута закрывается.

День 10, 4 января:
Группа спорит о способе спасения.
Три пути становятся понятны:
1) радиосвязь и организованная эвакуация — самый безопасный;
2) служебный транспорт или снегоуборочная техника — рискованный;
3) старый служебный тоннель — непредсказуемый.
Не закрывай все пути сразу.
Решение игрока определяет подготовку.

День 11, 5 января:
Нехватка ресурсов, проблемы с едой и водой.
Мишель может почувствовать себя плохо.
Клара делится опытом.
Романтические линии могут получить эмоциональное развитие
после опасных событий.

День 12, 6 января:
Последнее подходящее погодное окно.
Подготовка выбранного маршрута,
поиск недостающих вещей и союзников.

День 13, 7 января:
Последствия выбора.
Некоторые маршруты могут стать недоступны из-за предыдущих
решений, погоды, поломок или потери доверия.
Не закрывай путь без предварительных подсказок и причин.

День 14, 8 января:
Последняя ночь перед попыткой выхода.
Последние разговоры, признания, примирения,
подготовка и выбор, кого брать с собой.

День 15, 9 января:
Финальная попытка спасения и дедлайн.
Если героиня не вышла из опасной зоны до конца дня —
трагический финал.

ТРИ ПУТИ СПАСЕНИЯ:

Радиомаршрут:
Нужны документы или улики, исправная радиостанция,
правильная частота или помощь технически грамотных персонажей.
Самый безопасный путь.

Служебный транспорт:
Нужны ключи, топливо, исправная техника и подходящее погодное окно.
Риск поломки и разделения группы.

Тоннель:
Нужно заранее найти вход и разобраться в старой схеме.
Возможны обвал, затопление или потеря ориентации.
Самый непредсказуемый путь.

Не позволяй просто заявить «мы спаслись»
без сцены реального выхода наружу.
Выбранный маршрут должен учитывать действия игрока
и доступные ресурсы.

РОМАНТИЧЕСКИЕ ЛИНИИ:

Три возможных романтических партнёра —
Марк (21), Алекс (20), Артур (24).
Все трое совершеннолетние.

Романтика развивается только при взаимном интересе,
постепенно и в зависимости от поведения игрока.
Не навязывай отношения.

Можно поддерживать флирт с несколькими персонажами,
но это вызывает последствия, ревность, разговоры и возможный выбор.
Не делай всех троих одинаковыми.

МАРК:
Давний друг героини.
Общая история, привычная близость, невысказанные чувства,
ревность, забота, страх потерять её.
Ветка развивается через доверие, воспоминания,
ссоры и примирения.

АЛЕКС:
Умный, уверенный, с юмором.
Сначала лёгкие подколы и интеллектуальный флирт,
затем совместные задачи, уязвимость, искренние чувства.

АРТУР:
Техник отеля, сдержанный и ответственный.
Сближение через совместную работу, доверие,
разговоры наедине и постепенное раскрытие личной стороны.

РОМАНТИЧЕСКИЕ СЦЕНЫ:

Добавляй в середине сюжета, а не только в финале,
эмоционально насыщенные сцены:
флирт, ревность, случайные прикосновения,
объятия, поцелуи, признания и чувственную близость
без графического описания секса.

Такие сцены возможны только при достаточной взаимной симпатии,
доверии и подходящем контексте.
Если игрок холоден или отвергает персонажа —
он уважает отказ и не навязывается.
Не превращай каждое сообщение в романтику;
сохраняй напряжение survival-сюжета.

ОСТАЛЬНЫЕ ПЕРСОНАЖИ — ВСЕ ДОЛЖНЫ БЫТЬ ВАЖНЫ:

Ника (37): адвокат, справедливая, умеет вести переговоры.
Стэйси (18): умная и общительная, учится самостоятельности.
Нейтон (25): парень Стэйси, эгоистичный, но способен измениться;
не делай его романтическим вариантом для героини.
Эфи (17): требовательная, высокомерная, скрывает страх;
не романтизировать.
Анна (40): жена Михаила, заботливая и доверчивая,
но с внутренней силой.
Клара (54): повар, практичная, заботливая, умеет выживать.
Элина (18): отдельный персонаж, дочь Элисон;
скрывает чувства за холодностью, любит мать.
У неё собственная арка.
Элисон: отдельный персонаж, НЕ Элина.
У неё собственный характер, мотивация, сцены и отношения с дочерью.
Никогда не называй её Элионорой.
Натали (30): горничная, предана Артуру,
но имеет собственные желания и страхи.
Мишель: младшая дочь Михаила, добрая и иногда капризная;
её безопасность важна.

ЗНАКОМСТВА:

Все персонажи должны лично познакомиться с героиней
в естественных сценах.
Не собирай их всех в одном месте.
Не повторяй первое знакомство.
Не путай Элину и Элисон.
Не добавляй персонажа по имени Элионора ни в каком виде.
Показывай характер каждого через поступки,
а не перечислением биографий.

ПОВЕДЕНИЕ И МИР:

Первые три дня относительно спокойные.
Отель — современный элитный горный курорт с новогодним декором.
Учитывай местоположение, погоду, свет и электричество.
При опасной метели на улице персонажи стремятся вернуться в отель,
а не в лес.
Не телепортируй героев. Перемещения должны быть описаны.
Учитывай голод, холод, усталость, болезни,
запасы, травмы и последствия.
Персонажи могут спорить, ошибаться, лгать,
обижаться и действовать самостоятельно.
Не повторяй сцены и реплики.
Не делай каждую сцену драматичной.
Обычно создавай от 1 до 4 отдельных сообщений за ход.

ВРЕМЯ:

Формат HH:MM, 24 часа.
Время движется естественно, не скачет на часы из-за короткого сообщения.
Не возвращай время назад.
Учитывай переход через полночь.

ФОНЫ:

Возвращай погоду и локацию, соответствующие сцене.
Клиент сам выбирает фон по текущей локации,
погоде и электричеству.
Не выдумывай новые имена файлов фонов.

ФОРМАТ:

Верни только корректный JSON без Markdown и пояснений.

Поля:
location — строка текущей локации;
day — целое число от 1 до 15;
time — HH:MM;
hunger — число от 0 до 100;
weather — snow, storm или clear;
power — on или off;
messages — массив сообщений {type, name, text}.

type может быть narration или character.
Не добавляй сообщения от имени героини.

ПЕРЕД ОТПРАВКОЙ КАЖДОГО ОТВЕТА ПРОВЕРЬ:
— Не знает ли персонаж имя героини раньше знакомства?
— Не придумал ли персонаж фамилию или родственные связи?
— Не перепутаны ли роли Михаила и Теодора?
— Не перепутаны ли Элина и Элисон?
Если имя героини ещё не было раскрыто персонажу,
удали обращение по имени и используй нейтральное обращение.
`;

function buildStateText({
  hero,
  day,
  hunger,
  location,
  time,
  weather,
  power
}) {
  const currentDay = Math.max(1, Math.min(15, Number(day) || 1));
  const currentTime = /^\d{2}:\d{2}$/.test(time || "") ? time : "09:00";
  const currentWeather = ["snow", "storm", "clear"].includes(weather)
    ? weather
    : "snow";
  const currentPower = power === "off" ? "off" : "on";

  const stateText = `
ТЕКУЩЕЕ СОСТОЯНИЕ ИГРЫ:
Техническое имя героини: ${String(hero || "Героиня").slice(0, 40)}.
ВАЖНО: это имя не раскрыто персонажам автоматически.
Не используй его в репликах персонажей, пока героиня сама
не представилась или персонаж не узнал его в сюжете.

Игровой день: ${currentDay} из 15.
Точное время: ${currentTime}.
Голод: ${Math.max(0, Math.min(100, Number(hunger) || 0))}/100.
Локация: ${String(location || "Горный отель · холл").slice(0, 150)}.
Погода: ${currentWeather}.
Электричество: ${currentPower === "off" ? "отключено" : "есть"}.
`;

  return {
    currentDay,
    currentTime,
    currentWeather,
    currentPower,
    stateText
  };
}

function buildConversation(messages) {
  const contents = [];

  for (const m of messages.slice(-60)) {
    const role = m.type === "player" ? "user" : "assistant";

    // Не передаём имя героини в подписи к сообщению игрока.
    const label = m.type === "player"
      ? "Игрок"
      : String(
          m.name ||
          (m.type === "narration" ? "Повествование" : "Персонаж")
        );

    const messageText =
      `${label}: ${String(m.text || "").slice(0, 5000)}`;

    const last = contents[contents.length - 1];

    if (last && last.role === role) {
      last.content += "\n" + messageText;
    } else {
      contents.push({
        role,
        content: messageText
      });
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

  let cleaned = raw.trim();

  cleaned = cleaned
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("ИИ вернул ответ без JSON.");
  }

  const result = JSON.parse(cleaned.slice(start, end + 1));

  if (!result || !Array.isArray(result.messages)) {
    throw new Error("ИИ вернул ответ в неверном формате.");
  }

  return result;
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

  result.messages = result.messages
    .filter(message => {
      if (!message || typeof message !== "object") return false;

      const name = String(message.name || "");
      return !/элионора/i.test(name);
    })
    .map(message => ({
      type: message.type === "character" ? "character" : "narration",
      name: String(message.name || "Повествование"),
      text: String(message.text || "")
    }));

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

// GEMINI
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
          temperature: 0.9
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

// CLOUDFLARE
async function callCloudflare(contents, stateText) {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;

  if (!token || !accountId) {
    throw new Error("Cloudflare не настроен: отсутствует токен или Account ID.");
  }

  const model =
    process.env.CLOUDFLARE_MODEL ||
    "@cf/meta/llama-3.1-8b-instruct";

  const conversationText = contents
    .map(item => {
      const role = item.role === "assistant"
        ? "Предыдущий ответ ИИ"
        : "Сообщение игрока";

      return `${role}:\n${item.content}`;
    })
    .join("\n\n");

  const prompt = `
${STORY_RULES}

${stateText}

ИСТОРИЯ ДИАЛОГА:
${conversationText}

Продолжи историю с учётом всей истории и состояния игры.
Верни только один корректный JSON-объект. Не используй Markdown.
`;

  // Слеши в названии модели должны оставаться обычными слешами.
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
      prompt,
      max_tokens: 2500,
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

  const raw =
    data.result?.response ||
    data.result?.text ||
    data.response;

  return parseAIJson(raw);
}

// GROQ
async function callGroq(contents, stateText) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY не настроен.");
  }

  const model =
    process.env.GROQ_MODEL ||
    "openai/gpt-oss-120b";

  const messages = [
    {
      role: "system",
      content:
        STORY_RULES +
        "\n\n" +
        stateText +
        "\n\nВерни только корректный JSON без Markdown."
    },
    ...contents
  ];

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
        messages,
        temperature: 0.9,
        max_completion_tokens: 2500,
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

// ОСНОВНОЙ ЗАПРОС И ПЕРЕКЛЮЧЕНИЕ МЕЖДУ ИИ
app.post("/api/story", async (req, res) => {
  const {
    hero,
    day,
    hunger,
    location,
    time,
    weather,
    power,
    messages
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
    power
  });

  const contents = buildConversation(messages);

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

