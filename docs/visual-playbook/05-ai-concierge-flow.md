# 05 — AI Concierge Flow

**Owner:** Sahid Attaf
**Status:** Draft
**Last updated:** 2026-05-18
**Framework:** F-L-O-W

---

## Purpose

Show the complete end-to-end journey a tourist takes from sending a WhatsApp message (or visiting the web app) to completing a booking — so developers know what to build and investors understand the product.

---

## Key Message

A tourist sends one message — "I need a hotel in Willemstad for 3 nights" — and the AI concierge handles everything: understanding the intent, searching listings, presenting options, and confirming the booking. It feels like texting a local friend who knows the whole island.

---

## Diagram Idea

A linear flow with 6 steps, left to right:

```
[Tourist]
    │
    ▼
Step 1: FIRST CONTACT
  Tourist sends message via WhatsApp or visits web concierge
    │
    ▼
Step 2: INTENT RECOGNITION
  AI parses the request
  "Hotel in Willemstad, 3 nights, 2 guests, budget mid-range"
    │
    ▼
Step 3: SEARCH & MATCH
  Cloudflare Worker queries Neon Postgres
  Filters: location, availability, category, budget
    │
    ▼
Step 4: OPTIONS PRESENTED
  AI responds with 2–3 curated options
  Each option: name, price, photo link, CTA button
    │
    ▼
Step 5: BOOKING SELECTED
  Tourist taps/clicks a listing
  Booking form opens (or WhatsApp confirmation flow)
    │
    ▼
Step 6: CONFIRMED
  Booking saved to database
  Business notified
  Travel agent commission logged (if referred)
  Tourist receives confirmation
```

---

## Image Prompt

> "A horizontal 6-step user journey flow diagram for a travel booking AI assistant. Step 1: tourist with speech bubble (WhatsApp icon). Step 2: brain with AI sparkle icon (intent parsing). Step 3: magnifying glass over a list (search). Step 4: three hotel cards displayed (options). Step 5: hand tapping a card (selection). Step 6: checkmark in a circle (confirmed). Each step connected by a right-pointing arrow. Tropical color palette — teal, coral, gold. Clean flat icons. White background."

---

## Canva Prompt

> Design a 6-step horizontal user journey flow titled "How the AI Concierge Works". Each step is a rounded card with an icon on top and a label below. Step 1 — "Tourist Sends Message" (WhatsApp green, chat bubble icon). Step 2 — "AI Understands Intent" (purple, brain/sparkle icon). Step 3 — "Search & Filter" (blue, magnifying glass icon). Step 4 — "Options Presented" (teal, list of 3 cards). Step 5 — "Booking Selected" (orange, finger-tap icon). Step 6 — "Confirmed!" (green, checkmark icon). Connect with right arrows. Bottom caption: "From first message to confirmed booking in under 60 seconds."

---

## Suggested Layout

- Format: 1920×1080 (widescreen) or A4 landscape
- Style: Horizontal step-by-step flow, card per step
- Colors: Each step has its own accent color; white cards, dark text
- Font: Poppins, step labels bold, descriptions regular

---

## Where This Visual Will Be Used

- [ ] Pitch deck — Product demo slide
- [ ] Landing page (apps/web) — "How it works" section
- [ ] Travel agent onboarding deck
- [ ] WhatsApp broadcast to first beta users
- [ ] LinkedIn product walkthrough post

---

## Next Action

- [ ] Design 6-step flow in Canva
- [ ] Export for web (1920×1080 PNG)
- [ ] Embed in landing page "How it works" section
- [ ] Create animated GIF version for social media
- [ ] Build the actual WhatsApp integration (future sprint)
