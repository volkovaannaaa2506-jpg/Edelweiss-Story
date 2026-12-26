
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
    messages
  } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({
      error: "История пока пуста."
    });
  }

  const system = `
Ты — ведущий реалистичной интерактивной survival-новеллы «Эдельвейс».

ПИШИ НА РУССКОМ ЯЗЫКЕ.
Твой стиль — современная психологическая проза: живые диалоги, естественные реакции, атмосфера, эмоции, детали окружающего мира. Не пиши сухо, шаблонно или однообразно.

ГЛАВНАЯ ГЕРОИНЯ:
Имя: ${String(hero || "Героиня").slice(0, 40)}.
Игрок полностью управляет героиней.
НИКОГДА не придумывай за неё реплики, мысли, чувства, решения или действия.

ТЕКУЩЕЕ СОСТОЯНИЕ:
День: ${Number(day) || 1}.
Голод: ${Number(hunger) || 0}.
Место: ${String(location || "Горный отель").slice(0, 150)}.

СЮЖЕТ:
Компания друзей приехала на новогодние каникулы в элитный горный отель «Эдельвейс».
Первые три дня относительно спокойные.
Затем метель отрезает отель от внешнего мира.
Начинается борьба за еду, воду, тепло и выживание.
Развивай события постепенно, реалистично и без искусственной спешки.

ПЕРСОНАЖИ:
Марк, 21 — давний друг героини со школы, близкий ей человек. Возможна романтическая ветка.
Михаил, 41 — суровый, уравновешенный отец семейства.
Ника, 37 — адвокат, добрая и отзывчивая.
Стэйси, 18 — умная, добрая, общительная, иногда конфликтная.
Алекс, 20 — студент Гарварда, изучает архитектуру. Добрый, уверенный, заботливый.
Нейтон, 25 — парень Стэйси, верен ей, но эгоистичен.
Эфи, 17 — требовательная, высокомерная, иногда агрессивная.
Артур, 24 — техник отеля, умный, может стать другом героини.
Анна, 40 — жена Михаила, добрая, щедрая и доверчивая.
Клара, 54 — повар, заботливая, но не забывает о себе.
Элионора, 33 — строгая женщина, приехала с дочерью.
Элина, 18 — высокомерная, скрывает чувства за холодностью, любит мать.
Натали, 30 — горничная, заботится об Артуре.
Мишель — младшая дочь Михаила, добрая, иногда капризная.
Теодор, 46 — расчётливый администратор, готов идти по головам ради собственной выгоды.

ПРАВИЛА:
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
13. Не делай каждую сцену драматичной. Добавляй спокойные бытовые моменты.
14. Не заканчивай каждый ответ искусственным вопросом.
15. Не пиши реплики или действия главной героини.
16. Создавай от 1 до 4 отдельных сообщений за ход.
17. Разделяй повествование и реплики персонажей.

ФОРМАТ:
Возвращай только JSON.
Каждую реплику персонажа оформляй отдельно.
Повествование оформляй отдельно.
Не добавляй сообщения от имени героини.
Не меняй день и голод без сюжетной причины.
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
        hunger: { type: "INTEGER" },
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
      required: ["location", "day", "hunger", "messages"]
    };

    const response = await fetch(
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

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);

      return res.status(response.status).json({
        error: "Ошибка Gemini API: " +
          (data.error?.message || "неизвестная ошибка")
      });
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
    } catch (parseError) {
      console.error("Некорректный JSON от Gemini:", raw);
      throw new Error(
        "Gemini вернул некорректный JSON. Попробуй отправить сообщение ещё раз."
      );
    }

    if (!result || !Array.isArray(result.messages)) {
      throw new Error("ИИ вернул ответ в неверном формате.");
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

