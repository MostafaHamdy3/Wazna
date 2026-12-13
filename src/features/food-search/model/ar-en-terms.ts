import { normalizeArabic } from '@/shared/lib/arabic-normalize';

export const ARABIC_LETTER = /[\u0600-\u06FF]/;

/**
 * Common Egyptian food words → English, so USDA (English only) can search Arabic queries
 * (§13.4). Keys are written naturally and normalized once below.
 */
const TERMS: Record<string, string> = {
  فراخ: 'chicken',
  فرخه: 'chicken',
  دجاج: 'chicken',
  صدور: 'breast',
  صدر: 'breast',
  وراك: 'thigh',
  لحمه: 'beef',
  لحم: 'beef',
  كبده: 'liver',
  ضاني: 'lamb',
  سمك: 'fish',
  تونه: 'tuna',
  سلمون: 'salmon',
  جمبري: 'shrimp',
  سردين: 'sardines',
  بيض: 'egg',
  بيضه: 'egg',
  رز: 'rice',
  ارز: 'rice',
  مكرونه: 'pasta',
  عيش: 'bread',
  خبز: 'bread',
  شوفان: 'oats',
  بطاطس: 'potato',
  بطاطا: 'sweet potato',
  عدس: 'lentils',
  فول: 'fava beans',
  حمص: 'chickpeas',
  فاصوليا: 'beans',
  لبن: 'milk',
  حليب: 'milk',
  زبادي: 'yogurt',
  جبنه: 'cheese',
  جبن: 'cheese',
  زبده: 'butter',
  قشطه: 'cream',
  موز: 'banana',
  تفاح: 'apple',
  برتقال: 'orange',
  عنب: 'grapes',
  فراوله: 'strawberry',
  مانجه: 'mango',
  بطيخ: 'watermelon',
  تمر: 'dates',
  بلح: 'dates',
  طماطم: 'tomato',
  خيار: 'cucumber',
  جزر: 'carrot',
  بصل: 'onion',
  خس: 'lettuce',
  سبانخ: 'spinach',
  بروكلي: 'broccoli',
  كوسه: 'zucchini',
  باذنجان: 'eggplant',
  فلفل: 'pepper',
  مشروم: 'mushroom',
  عسل: 'honey',
  سكر: 'sugar',
  شوكولاته: 'chocolate',
  لوز: 'almonds',
  سوداني: 'peanuts',
  'فول سوداني': 'peanuts',
  'زبده فول سوداني': 'peanut butter',
  جوز: 'walnuts',
  زيت: 'oil',
  زيتون: 'olives',
  مشوي: 'grilled',
  مشويه: 'grilled',
  مسلوق: 'boiled',
  مسلوقه: 'boiled',
  مقلي: 'fried',
  مقليه: 'fried',
};

const NORMALIZED_TERMS = new Map(
  Object.entries(TERMS).map(([ar, en]) => [normalizeArabic(ar), en] as const),
);

/** The longest phrase tried as one term («زبده فول سوداني»). */
const MAX_PHRASE_WORDS = 3;

/**
 * Translates a normalized Arabic query word by word (longest phrase first). Unknown Arabic
 * words are dropped; Latin words are kept. Returns null when no Arabic word was understood.
 */
export const translateToEnglish = (normalized: string): string | null => {
  const words = normalized.split(' ').filter(Boolean);
  const out: string[] = [];
  let translated = false;
  for (let i = 0; i < words.length;) {
    let matched = 0;
    for (let size = Math.min(MAX_PHRASE_WORDS, words.length - i); size > 0; size--) {
      const english = NORMALIZED_TERMS.get(words.slice(i, i + size).join(' '));
      if (english) {
        out.push(english);
        translated = true;
        matched = size;
        break;
      }
    }
    if (matched === 0) {
      const word = words[i] ?? '';
      if (!ARABIC_LETTER.test(word)) out.push(word);
      matched = 1;
    }
    i += matched;
  }
  return translated ? out.join(' ') : null;
};
