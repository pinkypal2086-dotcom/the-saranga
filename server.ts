/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load local environmental variables if present
dotenv.config();

const app = express();
const PORT = 3000;

// Setup JSON body parser
app.use(express.json());

// Initialize GoogleGenAI client (server-side only)
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// SYSTEM INSTRUCTION FOR THE AI RESTAURANT ASSISTANT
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

// AI Question Answering API Route
app.post("/api/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== "string") {
      res.status(400).json({ error: "Please submit a valid question string." });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "Our AI server is initializing. Please configure your GEMINI_API_KEY in Settings."
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: question,
      config: {
        systemInstruction: RESTAURANT_CONTEXT,
        temperature: 0.7,
      },
    });

    const answer = response.text || "I apologize, our dining desk could not process that request. Please try asking again.";
    res.json({ answer });
  } catch (error: any) {
    console.error("Gemini API error in server:", error);
    res.status(500).json({ 
      error: "An error occurred while getting response from the AI assistant. Please try again." 
    });
  }
});

// Setup Vite Dev server or Serve compiled visual bundle
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in development mode with live Vite server...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in production mode serving static assets...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Saranga server actively listening on: http://0.0.0.0:${PORT}`);
  });
}

startServer();
