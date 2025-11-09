import InputPrompt from  "../models/input-prompt.js";
import OpenAIClient from "../config/openai.js";

export default class promptController {
    async sendText(req, res) {
        // Instancia a classe passando a API Key
        const openai = new OpenAIClient(process.env.OPEN_AI_KEY);

        try {
            const { message } = req.body;
            if (!message) return res.status(400).json({ error: "message é obrigatório" });
            const inputModel = new InputPrompt({ prompt: message }).prompt;

            const response = await openai.sendMessage(inputModel)

            return res.status(200).json({response});
        } catch (error) {
            console.error("Error in sendText:", error);
            return res.status(400).json({
                success: false,
                error: error.message 
                ? error.response
                : "there was an issue on the server"
            });
        }
    }
}