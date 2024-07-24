import { NextResponse } from 'next/server';
import Redis from 'ioredis';

const subscriptionKey = process.env.MS_SUBSCRIPTION_KEY;
const endpoint = process.env.MS_SUBSCRIPTION_ENDPOINT;

const chunkText = (text: string, maxLength = 5000) => {
  const regex = new RegExp(`.{1,${maxLength}}`, 'g');
  return text.match(regex);
};

const translateText = async (text: string, targetLanguage: string = 'en') => {
  if (targetLanguage === 'en') {
    return text;
  }

  const cacheKey = `${text}:${targetLanguage}`;

  try {
    const redis = new Redis(process.env.REDIS_URL, {
      connectTimeout: 2000,
      db: 0, // Specify the database number here
    });

    const cachedTranslation = await redis.get(cacheKey);

    if (cachedTranslation) {
      return cachedTranslation;
    }
  } catch (redisError) {
    console.error('Error accessing Redis:', redisError);
  }

  try {
    const chunks = chunkText(text);
    const translatedChunks = await Promise.all(chunks.map(async (chunk) => {
      const response = await fetch(`${endpoint}&to=${targetLanguage}`, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': subscriptionKey,
          'Content-Type': 'application/json',
          'Ocp-Apim-Subscription-Region': 'global',
          'Cache-Control': 'force-cache',
        },
        body: JSON.stringify([{ Text: chunk }]),
      });

      const data = await response.json();
      return data[0].translations[0].text;
    }));

    const translatedText = translatedChunks.join(' ');

    try {
      await redis.set(cacheKey, translatedText); // Cache indefinitely
    } catch (redisError) {
      console.error('Error setting Redis cache:', redisError);
    }

    return translatedText;
  } catch (error) {
    console.error('Error translating text:', error);
    return text;
  }
};

export async function POST(req) {
  const { text, lng } = await req.json();
  const translatedText = await translateText(text, lng);

  return NextResponse.json({ text: translatedText, lng });
}
