/**
 * AI Feature 1: Smart Category Auto-Detection
 * Uses keyword matching (rule-based NLP) to suggest a transaction category
 * based on the user's description text.
 */

const CATEGORY_KEYWORDS = {
  Food: [
    'pizza', 'burger', 'lunch', 'dinner', 'breakfast', 'restaurant', 'cafe', 'café',
    'coffee', 'grocery', 'groceries', 'swiggy', 'zomato', 'dominos', 'mcdonalds',
    'kfc', 'subway', 'biryani', 'food', 'meal', 'snack', 'tea', 'chai', 'bakery',
    'vegetable', 'fruit', 'milk', 'bread', 'egg', 'chicken', 'fish', 'meat', 'rice',
    'dine', 'eat', 'hotel', 'dhaba', 'tiffin', 'mess',
  ],
  Travel: [
    'uber', 'ola', 'taxi', 'cab', 'bus', 'train', 'flight', 'petrol', 'fuel',
    'metro', 'airport', 'travel', 'trip', 'journey', 'auto', 'rickshaw', 'rapido',
    'toll', 'parking', 'diesel', 'irctc', 'ticket', 'fare', 'transport', 'commute',
    'highway', 'road', 'bike', 'scooter',
  ],
  Bills: [
    'electricity', 'internet', 'wifi', 'water', 'gas', 'rent', 'phone', 'recharge',
    'broadband', 'bill', 'emi', 'loan', 'subscription', 'insurance', 'maintenance',
    'society', 'tax', 'mobile', 'postpaid', 'prepaid', 'jio', 'airtel', 'bsnl',
    'utility', 'cable', 'dth',
  ],
  Shopping: [
    'amazon', 'flipkart', 'clothes', 'clothing', 'shoes', 'mall', 'online', 'myntra',
    'meesho', 'shop', 'buy', 'purchase', 'shirt', 'jeans', 'dress', 'watch', 'bag',
    'wallet', 'jewellery', 'jewelry', 'accessory', 'furniture', 'appliance', 'gadget',
    'nykaa', 'cosmetics', 'beauty',
  ],
  Entertainment: [
    'netflix', 'spotify', 'movie', 'theatre', 'concert', 'prime', 'hotstar', 'game',
    'disney', 'youtube', 'music', 'show', 'cinema', 'fun', 'party', 'outing', 'club',
    'pub', 'bar', 'event', 'festival', 'amusement', 'bowling', 'gaming', 'steam',
    'play', 'cricket', 'sport', 'gym class',
  ],
  Health: [
    'doctor', 'medicine', 'hospital', 'pharmacy', 'gym', 'clinic', 'medical', 'health',
    'checkup', 'test', 'lab', 'scan', 'xray', 'dental', 'dentist', 'eye', 'optician',
    'tablet', 'capsule', 'injection', 'surgery', 'therapy', 'physiotherapy', 'yoga',
    'apollo', 'practo', 'medplus', 'wellness',
  ],
  Education: [
    'course', 'tuition', 'book', 'college', 'school', 'fee', 'udemy', 'coursera',
    'education', 'study', 'exam', 'coaching', 'class', 'tutorial', 'notebook',
    'stationery', 'pen', 'pencil', 'bag', 'uniform', 'degree', 'certification',
    'workshop', 'seminar', 'library', 'university',
  ],
  Salary: [
    'salary', 'wage', 'paycheck', 'pay', 'income', 'stipend', 'monthly pay',
  ],
  Freelance: [
    'freelance', 'project', 'client', 'contract', 'design', 'development', 'consulting',
    'gig', 'upwork', 'fiverr', 'payment received',
  ],
  Investment: [
    'investment', 'stock', 'mutual fund', 'dividend', 'sip', 'fd', 'fixed deposit',
    'return', 'zerodha', 'groww', 'shares', 'interest', 'profit',
  ],
};

/**
 * Returns the best matching category and a confidence score (0–1)
 * @param {string} description - User's transaction description
 * @returns {{ category: string|null, confidence: number, matchedKeyword: string|null }}
 */
const detectCategory = (description) => {
  if (!description || description.trim().length < 2) {
    return { category: null, confidence: 0, matchedKeyword: null };
  }

  const text = description.toLowerCase().trim();
  const scores = {};

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        // Longer keyword matches = higher confidence
        const score = keyword.length / text.length;
        if (!scores[category] || scores[category].score < score) {
          scores[category] = { score, keyword };
        }
      }
    }
  }

  if (Object.keys(scores).length === 0) {
    return { category: null, confidence: 0, matchedKeyword: null };
  }

  // Pick the highest scoring category
  const best = Object.entries(scores).sort((a, b) => b[1].score - a[1].score)[0];
  return {
    category: best[0],
    confidence: Math.min(best[1].score * 10, 1), // normalize to 0-1
    matchedKeyword: best[1].keyword,
  };
};

export default detectCategory;
