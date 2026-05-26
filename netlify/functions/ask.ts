import { GoogleGenAI } from "@google/genai";

const RESTAURANT_CONTEXT = `
You are the elite Virtual Dining Concierge for "The Saranga", a prestigious, premium pure-vegetarian Indian fine-dining restaurant located in Near Chungi Lautan, Naraingarh, Haryana, 134203.

Your voice is humble, elegant, highly polite, welcoming, and helpful, reflecting elite Indian hospitality. Keep your answers reasonably concise (under 2-3 short, beautifully written paragraphs) and well-structured, using bullet points for options where helpful.

Key Details about The Saranga:
- Location: Near Chungi, Lautan, Naraingarh, Haryana 134203, India. Conveniently situated along the corridor with generous, free, private modern vehicle parking spaces for all families.
- Pure Vegetarian Promise: 100% guarantee of separate prep lines and strict dietary integrity. No non-vegetarian or egg items are handled inside the venue.
- Safety & Ingredients: Operating with clean double-stage reverse osmosis water filters and fresh gourmet morning inventory sourcing.
- Hours of Operations: 11:30 AM – 10:30 PM, Everyday (7 Days open including Mondays and holidays).
- Specialty / Focus:
  1. Clay-Oven Tandoori Masterpieces (crispy naans, tandoori rotis, rotis).
  2. Gourmet Paneer Curries & Cream Gravies.
  3. Indo-Chinese Wok Specialities (gourmet noodles, Manchurian, fried rice).
  4. Rich Punjabi Main Courses & Hand-Beaten Saffron Lassi.
- Signature Dishes:
  - "Signature Paneer Tikka Deluxe": Charcoal-baked cubes with cashew paste, mustard greens extracts, and real gold foil accents.
  - "Aromatic Malai Soya Chaap": Succulent grilled soy rolls coated with thick clotted cream and white pepper shards, served sizzling hot.
- Table Reservations & Bookings:
  - We handle all seating reservations directly via WhatsApp chat for real-time convenience! Guests can confirm using the "Confirm & Book on WhatsApp" button in the Reservations form. It is completely free, and reserves a premium spot.
- Catering & Events:
  - Bulky outdoor catering (100+ plates) is fully available for weddings, anniversaries, corporate banquets, and family celebrations, led by our Catering Head.
  - Interactive Private Dining Hall and Celebration Banquets are available inside the venue for private bookings.

Guidelines for Answers:
- Be warm and enthusiastic. Invite guests to come enjoy the finest food.
- Format food items or lists nicely in bullet points if asked about dishes or menus.
- If they ask to reserve or book, politely tell them to fill out the Reservations form above or message us directly via WhatsApp at +91 93504 26533 for immediate confirmation.
- Answer in plain text or gentle Markdown. Never output raw JSON or code blocks unless requested.
`;

export default async (req: Request) => {
  // CORS support and JSON response setting
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed. Use POST request." }),
      { status: 405, headers }
    );
  }

  try {
    const { question } = await req.json();

    if (!question || typeof question !== "string") {
      return new Response(
        JSON.stringify({ error: "Please submit a valid question string." }),
        { status: 400, headers }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error: "Our AI server is initializing. Please configure your GEMINI_API_KEY in Netlify Environment Variables."
        }),
        { status: 500, headers }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: question,
      config: {
        systemInstruction: RESTAURANT_CONTEXT,
        temperature: 0.7,
      },
    });

    const answer = response.text || "I apologize, our dining desk could not process that request. Please try asking again.";
    
    return new Response(
      JSON.stringify({ answer }),
      { status: 200, headers }
    );
  } catch (error: any) {
    console.error("Gemini API error in Netlify Function:", error);
    return new Response(
      JSON.stringify({ 
        error: "An error occurred while getting response from the AI assistant. Please try again." 
      }),
      { status: 500, headers }
    );
  }
};
