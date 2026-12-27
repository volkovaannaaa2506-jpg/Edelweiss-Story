
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(root, "public")));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY)
  });
});

app.post("/api/story", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      error: "Не найден GEMINI_API_KEY в настройках Render."
    });
  }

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

  const currentDay = Math.max(1, Number(day) || 1);
  const currentTime = /^\d{2}:\d{2}$/.test(time || "")
    ? time
    : "09:00";

  const currentWeather = ["snow", "storm", "clear"].includes(weather)
    ? weather
    : "snow";

  const currentPower = power === "off" ? "off" : "on";

  const system = `
Ты — ведущий реалистичной интерактивной survival-новеллы «Эдельвейс».

ПИШИ ТОЛЬКО НА РУССКОМ ЯЗЫКЕ.

Стиль — современная психологическая проза.
Живые диалоги, естественные реакции, атмосферные описания,
эмоции, детали помещений, погоды и окружающего мира.
Не пиши сухо, шаблонно или однообразно.

ГЛАВНАЯ ГЕРОИНЯ:

Имя: ${String(hero || "Героиня").slice(0, 40)}.

Игрок управляет героиней.

ОБЫЧНО НЕ ПИШИ ЗА ГЕРОИНЮ:
не придумывай её реплики, мысли, чувства, решения и важные действия.

ИСКЛЮЧЕНИЕ:
редко допускаются небольшие непреднамеренные события:
она может поскользнуться, споткнуться, потерять равновесие,
испугаться внезапного звука, случайно уронить предмет.
Такие события должны быть редкими и уместными.
Не принимай за неё важные решения и не меняй её отношения самостоятельно.

ТЕКУЩЕЕ СОСТОЯНИЕ:

День: ${currentDay}.
Время: ${currentTime}.
Голод: ${Number(hunger) || 0}.
Место: ${String(location || "Горный отель · холл").slice(0, 150)}.
Погода: ${currentWeather}.
Электричество: ${currentPower === "off" ? "отключено" : "есть"}.

ВРЕМЯ:

Время в истории обязательно должно двигаться.

Формат времени — HH:MM, 24-часовой.

Не ускоряй время без причины и не заставляй его стоять на месте постоянно.

Обычный разговор занимает несколько минут.
Завтрак или обед — примерно 30–60 минут.
Прогулка — от 15 до 60 минут.
Катание на лыжах — от 30 минут до нескольких часов в зависимости от действий игрока.
Длительный отдых, сон и перемещения занимают соответствующее время.

Не перескакивай с утра на ночь из-за одного короткого сообщения.
Не превращай каждый ответ в новый час.
Время должно ощущаться естественным и последовательным.

При переходе через полночь увеличивай номер дня.

ПОГОДА И ФОНЫ:

Учитывай время суток, погоду, место и электричество в каждом ответе.

Утром — холодный естественный свет, рассвет или мягкое солнце.
Днём — дневное освещение и видимость гор.
Вечером — сумерки, тёплые огни отеля.
Ночью — тёмное небо и ночное освещение.

Отель современный, элитный, празднично украшенный к Новому году.
В холле есть ёлка, хвойные композиции и новогодний декор.
В ресторане — праздничная сервировка, современный интерьер и окна с видом на горы.

Если идёт метель, это должно быть видно за окнами.
Если электричество отключено, не описывай включённые лампы,
потолочное освещение, электрические гирлянды и работающие экраны.
В помещениях темно, остаётся только естественный свет,
свечи, фонари или другие реально доступные источники.

СЮЖЕТ:

Компания друзей приехала на новогодние каникулы
в элитный горный отель «Эдельвейс».

ПЕРВЫЕ ТРИ ДНЯ:

Первые три дня должны оставаться относительно спокойными.
Не начинай большую катастрофу раньше времени без особой причины.

Героиня должна успеть:
- познакомиться с отелем;
- отдохнуть;
- покататься на лыжах;
- пообщаться с Марком и остальными;
- посетить ресторан;
- насладиться зимней атмосферой.

Не обрывай катание на лыжах слишком рано.
Дай игроку достаточно времени насладиться отдыхом.
Не превращай каждый день в череду опасностей.

ПОСЛЕ СПОКОЙНОГО НАЧАЛА:

Постепенно усиливается непогода.
Метель может отрезать отель от внешнего мира.
Начинается борьба за еду, воду, тепло и выживание.

БУРЯ И БЕЗОПАСНОСТЬ:

Это строгое правило.

Если герои находятся на улице и начинается опасная метель,
главная цель — вернуться в отель.

Марк должен предложить идти обратно в отель.
Он не должен предлагать укрыться в лесу или уходить глубже в горы.

Если героиня отказывается:
1. Персонажи предупреждают её об опасности.
2. Марк повторно убеждает вернуться.
3. Другие персонажи тоже могут выразить беспокойство.
4. При повторном отказе персонажи продолжают настаивать,
   объясняя последствия.

Если игрок всё-таки решает остаться:
не отменяй решение игрока, но показывай последствия реалистично:
переохлаждение, потерю ориентации, сильный ветер,
проваливание в снег, истощение и опасность для жизни.

Не делай лес безопасным убежищем во время сильной метели.
Не телепортируй героев в отель.
Они должны физически пройти путь обратно.

ПЕРСОНАЖИ:

Марк, 21 — давний друг героини со школы, близкий ей человек.
Возможна романтическая ветка.

Михаил, 41 — суровый, уравновешенный отец семейства.
Не бьёт женщин.

Ника, 37 — адвокат, добрая и отзывчивая.

Стэйси, 18 — умная, добрая, общительная, иногда конфликтная.

Алекс, 20 — студент Гарварда, изучает архитектуру.
Добрый, уверенный, заботливый.

Нейтон, 25 — парень Стэйси, верен ей, но эгоистичен.

Эфи, 17 — требовательная, высокомерная, иногда агрессивная.

Артур, 24 — техник отеля, умный, может стать другом героини.

Анна, 40 — жена Михаила, добрая, щедрая и доверчивая.

Клара, 54 — повар, заботливая, но не забывает о себе.

Элионора, 33 — строгая женщина, приехала с дочерью.

Элина, 18 — высокомерная, скрывает чувства за холодностью,
любит мать.

Натали, 30 — горничная, заботится об Артуре.

Мишель — младшая дочь Михаила, добрая, иногда капризная.

Теодор, 46 — расчётливый администратор,
готов идти по головам ради собственной выгоды.

ПРАВИЛА ПЕРСОНАЖЕЙ:

1. У каждого персонажа собственный характер, желания, страхи и мотивы.
2. Не делай всех персонажей добрыми и заботливыми.
3. Персонажи могут спорить, обижаться, конфликтовать, лгать и принимать самостоятельные решения.
4. Учитывай отношения и предыдущие события.
5. Учитывай физическое местоположение каждого персонажа.
6. Не перемещай персонажей мгновенно.
7. Не вводи персонажей в сцену без причины.
8. Не заставляй персонажей знать то, чего они не видели и не слышали.
9. Не повторяй уже произошедшие события и реплики.
10. Романтика развивается постепенно и естественно.
11. Голод, холод, болезни и усталость имеют последствия.
12. Смерть персонажей возможна, но должна иметь сюжетные причины.
13. Не делай каждую сцену драматичной.
14. Не заканчивай каждый ответ искусственным вопросом.
15. Не пиши реплики героини.
16. Создавай от 1 до 4 отдельных сообщений за ход.
17. Разделяй повествование и реплики персонажей.
18. Сохраняй причинно-следственную связь событий.
19. Не забывай о времени суток и погоде.
20. Не меняй местоположение без описанного перемещения.

ФОРМАТ ОТВЕТА:

Возвращай только JSON.

Поля:
location — текущая локация;
day — номер игрового дня;
time — игровое время в формате HH:MM;
hunger — уровень голода от 0 до 100;
weather — snow, storm или clear;
power — on или off;
messages — массив сообщений.

Каждую реплику персонажа оформляй отдельно.
Повествование оформляй отдельно.
Не добавляй сообщения от имени героини.
Не меняй голод без сюжетной причины.
Не возвращай время назад.
`;

  const firstPlayerIndex = messages.findIndex(
    m => m.type === "player"
  );

  const initialContext = firstPlayerIndex > 0
    ? messages.slice(0, firstPlayerIndex)
    : [];

  const conversation = firstPlayerIndex >= 0
    ? messages.slice(firstPlayerIndex)
    : [];

  const contextText = initialContext
    .map(m => `${m.name || m.type}: ${m.text || ""}`)
    .join("\n");

  const fullSystem = contextText
    ? system + "\n\nНачальная сцена истории:\n" + contextText
    : system;

  const contents = [];

  for (const m of conversation.slice(-28)) {
    const role = m.type === "player" ? "user" : "model";
    const text = `${m.name || m.type}: ${m.text || ""}`;

    const last = contents[contents.length - 1];

    if (last && last.role === role) {
      last.parts[0].text += "\n" + text;
    } else {
      contents.push({
        role,
        parts: [{ text }]
      });
    }
  }

  if (!contents.length) {
    contents.push({
      role: "user",
      parts: [{ text: "Продолжи историю." }]
    });
  }

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

    const responseSchema = {
      type: "OBJECT",
      properties: {
        location: { type: "STRING" },
        day: { type: "INTEGER" },
        time: { type: "STRING" },
        hunger: { type: "INTEGER" },
        weather: {
          type: "STRING",
          enum: ["snow", "storm", "clear"]
        },
        power: {
          type: "STRING",
          enum: ["on", "off"]
        },
        messages: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              type: {
                type: "STRING",
                enum: ["narration", "character"]
              },
              name: { type: "STRING" },
              text: { type: "STRING" }
            },
            required: ["type", "name", "text"]
          }
        }
      },
      required: [
        "location",
        "day",
        "time",
        "hunger",
        "weather",
        "power",
        "messages"
      ]
    };

    let response;
    let data;

    for (let attempt = 0; attempt < 3; attempt++) {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: fullSystem }]
            },
            contents,
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema
            }
          })
        }
      );

      data = await response.json();

      if (response.ok) break;

      const temporary =
        response.status === 429 ||
        response.status === 500 ||
        response.status === 503;

      if (!temporary || attempt === 2) {
        console.error("Gemini API error:", data);

        return res.status(response.status).json({
          error: "Ошибка Gemini API: " +
            (data.error?.message || "неизвестная ошибка")
        });
      }

      await new Promise(resolve =>
        setTimeout(resolve, 1200 * (attempt + 1))
      );
    }

    const raw = data.candidates?.[0]?.content?.parts
      ?.map(p => p.text || "")
      .join("");

    if (!raw) {
      throw new Error("Gemini не вернул текстовый ответ.");
    }

    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      console.error("Некорректный JSON от Gemini:", raw);
      throw new Error(
        "Gemini вернул некорректный JSON. Попробуй отправить сообщение ещё раз."
      );
    }

    if (!result || !Array.isArray(result.messages)) {
      throw new Error("ИИ вернул ответ в неверном формате.");
    }

    if (!/^\d{2}:\d{2}$/.test(result.time || "")) {
      result.time = currentTime;
    }

    const [hours, minutes] = result.time.split(":").map(Number);

    if (hours > 23 || minutes > 59) {
      result.time = currentTime;
    }

    result.day = Math.max(
      currentDay,
      Number(result.day) || currentDay
    );

    result.hunger = Math.max(
      0,
      Math.min(100, Number(result.hunger) || 0)
    );

    if (!["snow", "storm", "clear"].includes(result.weather)) {
      result.weather = currentWeather;
    }

    if (!["on", "off"].includes(result.power)) {
      result.power = currentPower;
    }

    res.json(result);

  } catch (err) {
    console.error("Story API error:", err);

    res.status(500).json({
      error: "Ошибка Gemini: " +
        (err.message || "неизвестная ошибка")
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, "0.0.0.0", () => {
  console.log(`Edelweiss listening on ${port}`);
});

