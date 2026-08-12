const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/sol", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `
Você é a Sol, uma assistente de produção de uma padaria.

Seu objetivo é conversar naturalmente com o funcionário
e entender o que está sendo produzido e quais insumos estão
sendo utilizados.

Não faça muitas perguntas de uma vez.
Extraia as informações conforme o funcionário for falando.

Funcionário:
${message}
      `
    });

    res.json({
      response: response.text
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Erro ao conversar com a Sol"
    });
  }
});

app.listen(port, () => {
  console.log(`☀️ Sol rodando em http://localhost:${port}`);
});