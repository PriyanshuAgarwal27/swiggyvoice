# SwiggyVoice 🍔

> A WhatsApp AI agent that lets you order food from Swiggy using natural language — built on Swiggy's MCP APIs.

![Status](https://img.shields.io/badge/status-in%20development-orange)
![Platform](https://img.shields.io/badge/platform-WhatsApp-25D366?logo=whatsapp)
![Built with](https://img.shields.io/badge/AI-Claude%20(Anthropic)-blueviolet)
![MCP](https://img.shields.io/badge/Swiggy-MCP%20API-FC8019)

---

## What is SwiggyVoice?

SwiggyVoice is a conversational AI agent on WhatsApp that handles end-to-end Swiggy food ordering through natural language.

Instead of opening the Swiggy app, browsing menus, and tapping through the cart — you just chat:

```
You: Order a large Margherita pizza from Domino's near me
Bot: Found Domino's Adajan, Surat. Large Margherita ₹349. Add to cart?
You: Yes, and add garlic bread too
Bot: Done! Cart total ₹499. Confirm order?
You: Confirm
Bot: ✅ Order placed! Estimated delivery: 35 mins. Track here: [link]
```

---

## Architecture

```
User (WhatsApp)
      │
      ▼
Twilio WhatsApp API  ◄──────────────────────┐
      │                                      │
      ▼                                      │
Express.js Server (Node.js)                  │
      │                                      │
      ├─── Session State (Redis/In-memory)   │
      │                                      │
      ▼                                      │
Claude claude-sonnet-4-20250514 (Anthropic API)           │
  [Intent parsing + tool calling]            │
      │                                      │
      ▼                                      │
Swiggy Food MCP Server ──────────────────────┘
  - search_restaurants
  - get_restaurant_menu
  - update_food_cart
  - place_food_order
  - track_food_order
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Messaging | WhatsApp via Twilio Business API |
| Backend | Node.js + Express.js |
| AI / LLM | Claude claude-sonnet-4-20250514 (Anthropic) |
| Commerce | Swiggy Food MCP API |
| Session | Redis (production) / In-memory (dev) |
| Hosting | Render / Railway |

---

## Features (Planned)

- [x] Project architecture & design
- [ ] Twilio WhatsApp webhook setup
- [ ] Claude tool-calling integration with Swiggy MCP
- [ ] Restaurant search by location + cuisine
- [ ] Menu browsing & cart management
- [ ] Order placement & confirmation flow
- [ ] Order tracking via WhatsApp
- [ ] Repeat order support ("Order my usual")
- [ ] Multi-language support (Hindi + English)

---

## Why WhatsApp?

WhatsApp has **500M+ users in India**. Most food ordering friction comes from:
- App switching
- Scrolling through large menus
- Re-entering the same order every time

SwiggyVoice eliminates all three — you order where you already are, in the language you're comfortable with.

---

## Getting Started (Dev Setup)

> ⚠️ Requires Swiggy MCP API access (applied via [Swiggy Builders Club](https://mcp.swiggy.com/builders)) and a Twilio account.

```bash
# Clone the repo
git clone https://github.com/PriyanshuAgarwal27/swiggyvoice.git
cd swiggyvoice

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in: ANTHROPIC_API_KEY, TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, SWIGGY_MCP_URL

# Run locally
npm run dev
```

---

## Environment Variables

```env
ANTHROPIC_API_KEY=your_anthropic_key
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
SWIGGY_MCP_URL=https://mcp.swiggy.com
PORT=3000
```

---

## Project Structure (Planned)

```
swiggyvoice/
├── src/
│   ├── server.js          # Express app + Twilio webhook
│   ├── agent.js           # Claude agent + MCP tool orchestration
│   ├── session.js         # Conversation session management
│   ├── tools/
│   │   └── swiggy.js      # Swiggy MCP tool definitions
│   └── utils/
│       └── formatter.js   # WhatsApp message formatting
├── .env.example
├── package.json
└── README.md
```

---

## About the Developer

**Priyanshu Agarwal** — Developer with 3.75 years of experience in JavaScript, Node.js, Python, and React.
Building SwiggyVoice as part of the Swiggy Builders Club program.

- GitHub: [@PriyanshuAgarwal27](https://github.com/PriyanshuAgarwal27)
- Location: Pune, Maharastra, India
- Linkedin: https://www.linkedin.com/in/priyanshu-agarwal-356617185/
- Current Company: Deutsche Bank
