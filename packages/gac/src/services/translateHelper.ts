import axios from 'axios';
import LZString from 'lz-string';
import md5 from 'crypto-js/md5';

function timeout(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const translateText = async (text, targetLanguage = 'en') => {
  if (targetLanguage === 'en') {
    return text;
  }

  try {
    const response = await axios.post(
      '/api/translate/free',
      { text, lng: targetLanguage },
      {
        headers: {
          'Cache-Control': 'force-cache',
        },
      },
    );

    return response.data.text;
  } catch (error) {
    console.error('Error translating text:', error);
    return text;
  }
};

export default translateText;
