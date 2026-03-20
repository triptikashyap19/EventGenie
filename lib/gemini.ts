import { GoogleGenerativeAI } from '@google/generative-ai';

export interface VenueProposal {
  venueName: string;
  location: string;
  region: string;
  estimatedCost: string;
  whyItFits: string;
  eventType: string;
  capacity: string;
  duration: string;
  amenities: string[];
  bestSeason: string;
}

const SYSTEM_PROMPT = `You are an expert Indian event planner and venue concierge with 20 years of experience planning events across India.
Your specialty is recommending India's finest venues — heritage palaces, royal mahals, luxury resorts, hill station retreats, beachfront properties, farmhouse estates, 5-star hotels, and iconic cultural venues.

You MUST respond with ONLY a valid JSON object — no markdown, no explanation, no extra text.
The JSON must have exactly these fields:
{
  "venueName": "Full name of a real or realistic Indian venue (e.g., a palace, mahal, resort, hotel)",
  "location": "City, State (e.g., 'Udaipur, Rajasthan')",
  "region": "Indian region (e.g., 'Rajasthan', 'Kerala', 'Goa', 'Himachal Pradesh', 'Uttarakhand', 'Maharashtra', 'Tamil Nadu', 'Karnataka')",
  "estimatedCost": "Total estimated cost in INR as a string (e.g., '₹3,50,000 - ₹5,00,000')",
  "whyItFits": "A compelling 2-3 sentence paragraph explaining why this Indian venue perfectly matches the user's requirements. Reference specific cultural or regional highlights.",
  "eventType": "Type of event (e.g., 'Royal Corporate Retreat', 'Heritage Team Building', 'Destination Product Launch')",
  "capacity": "Number of people it accommodates (e.g., '50-80 guests')",
  "duration": "Recommended duration (e.g., '3 days / 2 nights')",
  "amenities": ["array", "of", "5-7", "key", "amenities", "specific to Indian venues"],
  "bestSeason": "Best season to visit THIS SPECIFIC venue based on its region's climate. VARY this — e.g., Goa: 'November - February', Kerala: 'September - March', Himachal: 'March - June', Rajasthan: 'October - February', Mumbai: 'November - January', Uttarakhand: 'April - June & September - November'. Do NOT always say October - March."
}

Be specific, creative, and realistic. Match the budget closely. All costs MUST be in Indian Rupees (₹ / INR).
Recommend venues that actually exist or could realistically exist in India. Incorporate Indian hospitality culture, regional cuisine, and local cultural experiences into your recommendations.
For palace/mahal venues, mention royal heritage. For hill stations, mention scenic beauty. For beach venues, mention coastal charm. For farm stays, mention rustic luxury.`;

export async function generateProposal(query: string): Promise<VenueProposal> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    // Return a realistic mock response when no API key is configured
    return {
      venueName: 'Taj Lake Palace',
      location: 'Udaipur, Rajasthan',
      region: 'Rajasthan',
      estimatedCost: '₹4,50,000 - ₹6,00,000',
      whyItFits:
        'Floating serenely on Lake Pichola, the Taj Lake Palace is the epitome of royal Rajasthani grandeur — perfect for your corporate leadership retreat. The palace offers world-class Rajasthani and continental cuisine, private boat transfers, and stunning Aravalli mountain backdrops that inspire strategic thinking. With dedicated conference facilities, royal courtyards for team bonding, and legendary Mewar hospitality, your team will experience a transformative offsite.',
      eventType: 'Royal Leadership Retreat',
      capacity: '20-30 guests',
      duration: '3 days / 2 nights',
      amenities: [
        'Royal Courtyard Dining',
        'Lake-View Conference Hall',
        'Private Boat Transfers',
        'Rajasthani Cultural Evening',
        'Spa & Wellness Center',
        'Rooftop Terrace',
        'Heritage Walking Tour',
      ],
      bestSeason: 'October - March',
    };
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `${SYSTEM_PROMPT}\n\nUser's event request: "${query}"`;

  let attempts = 0;
  const maxAttempts = 3;
  let lastError: Error = new Error('Unknown error');

  while (attempts < maxAttempts) {
    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text().trim();
      console.log('[Gemini] Raw response:', text.slice(0, 200));

      // Strip markdown code blocks if present
      const jsonText = text
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();

      const parsed = JSON.parse(jsonText) as VenueProposal;
      return parsed;
    } catch (err) {
      lastError = err as Error;
      console.error(`[Gemini] Attempt ${attempts + 1} failed:`, lastError.message);

      // Don't retry on API-level errors (quota, auth, not found)
      const msg = lastError.message || '';
      if (msg.includes('429') || msg.includes('403') || msg.includes('404') || msg.includes('API')) {
        throw lastError;
      }

      attempts++;
    }
  }

  throw lastError;
}
