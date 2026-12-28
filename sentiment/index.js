require('dotenv').config();
const express = require('express');
const natural = require('natural');
const logger = require('./logger');

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json({ limit: '100kb' }));

const analyzer = new natural.SentimentAnalyzer('English', natural.PorterStemmer, 'afinn');
const tokenizer = new natural.WordTokenizer();
app.post('/sentiment', (req, res) => {
    const { sentence } = req.body;
    if (typeof sentence !== 'string' || !sentence.trim()) {
        return res.status(400).json({ error: 'No sentence provided' });
    }
    try {
        const words = tokenizer.tokenize(sentence);
        const sentimentScore = words.length ? analyzer.getSentiment(words) : 0;
        const sentiment = sentimentScore > 0 ? 'positive' : sentimentScore < 0 ? 'negative' : 'neutral';
        logger.info({ sentimentScore, sentiment }, 'Sentiment analysis result');
        return res.status(200).json({ sentimentScore, sentiment });
    } catch (error) {
        logger.error({ error }, 'Error performing sentiment analysis');
        return res.status(500).json({ message: 'Error performing sentiment analysis' });
    }
});
if (require.main === module) app.listen(port, () => logger.info('Server running on port ' + port));
module.exports = app;
