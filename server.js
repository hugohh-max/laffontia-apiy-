import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

async function callWebSearchAPI(question) {
  return `Résultats de recherche web simulés pour : "${question}"`;
}

async function callLLMAPI(question, searchResults) {
  return `Réponse de Laffontia basée sur la question "${question}" et les infos : ${searchResults}`;
}

app.post('/api/ask', async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: 'Question manquante' });
  }

  try {
    const searchResults = await callWebSearchAPI(question);
    const answer = await callLLMAPI(question, searchResults);

    res.json({ answer });
  } catch (e) {
    res.status(500).json({ error: 'Erreur interne de Laffontia' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Laffontia API tourne sur le port ${PORT}`);
});
