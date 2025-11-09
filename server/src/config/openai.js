import OpenAI from "openai";

export default class OpenAIClient {
  constructor(apiKey) {
    if (!apiKey) {
      throw new Error("API key da OpenAI não fornecida");
    }

    this.client = new OpenAI({ apiKey });
  }

  async sendMessage(message) {
    if (!message) return "";

    const completion = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }]
    });

    return completion.choices[0].message.content;
  }
}