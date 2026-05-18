# 10 — Cloudflare Worker API

**Owner:** Sahid Attaf
**Status:** Draft
**Last updated:** 2026-05-18
**Framework:** B-U-I-L-D

---

## Purpose

Visualize the Cloudflare Worker API layer — its endpoints, routing, and role in the platform — so developers know what to build and stakeholders understand why edge computing is the right choice for a globally distributed tourism platform.

---

## Key Message

The Cloudflare Worker is the API backbone of Curaçao Connect Pro. It runs at the edge — milliseconds from any tourist anywhere in the world — handles all routing via Hono, and connects the web frontend to the Neon Postgres database. No servers. No cold starts. Just fast.

---

## Diagram Idea

An API endpoint map with request/response flow:

```
                    INCOMING REQUESTS
                           │
            ┌──────────────┼──────────────┐
            │              │              │
         Web App       WhatsApp       Mobile
      (Next.js)        Webhook         App
            │              │              │
            └──────────────┼──────────────┘
                           │
                  ┌────────▼─────────┐
                  │ CLOUDFLARE WORKER │
                  │                  │
                  │  Hono Router     │
                  │                  │
                  ├──────────────────┤
                  │ GET  /           │ → Platform info
                  │ GET  /health     │ → Health check
                  │ GET  /listings   │ → All listings
                  │ GET  /listings/:id│ → Single listing
                  │ POST /bookings   │ → Create booking
                  │ GET  /bookings/:id│ → Get booking
                  │ POST /agents     │ → Register agent
                  │ POST /webhooks/wa│ → WhatsApp events
                  └────────┬─────────┘
                           │
                  ┌────────▼─────────┐
                  │   Neon Postgres   │
                  │                  │
                  │ businesses       │
                  │ listings         │
                  │ bookings         │
                  │ agents           │
                  │ users            │
                  └──────────────────┘
```

**Current implementation status:**
- `GET /` — ✅ Live
- `GET /health` — ✅ Live
- All others — 📋 Planned

---

## Image Prompt

> "A technical API architecture diagram for a Cloudflare Worker. Top: three icons representing a web browser, WhatsApp logo, and mobile phone sending arrows downward. Center: a large orange hexagon labeled 'Cloudflare Worker — Hono Router' with a list of API endpoints inside (GET /, GET /health, GET /listings, POST /bookings). Bottom: a green database cylinder labeled 'Neon Postgres'. Arrows flow top-to-center and center-to-bottom. Dark background, neon green and orange accents, developer aesthetic."

---

## Canva Prompt

> Design an API architecture diagram titled "Cloudflare Worker API — Curaçao Connect Pro". Three sections stacked: Top section — three icons side by side: "Web App (Next.js)", "WhatsApp Webhook", "Mobile" — all sending arrows downward. Middle section — a large orange rounded rectangle labeled "Cloudflare Worker" with Hono logo, listing 6 endpoint rows (method + path + description). Bottom section — a dark green rounded rectangle labeled "Neon Postgres" with table names. Use orange (#F97316) for Cloudflare, green (#22C55E) for database. Dark navy background (#0F172A), white text.

---

## Suggested Layout

- Format: A4 portrait or 1080×1350 (Instagram portrait)
- Style: Dark theme, technical diagram, monospace font for endpoints
- Colors: Orange (Cloudflare), Green (database), Navy (background), White (text)
- Font: JetBrains Mono for endpoint paths, Inter for labels

---

## Where This Visual Will Be Used

- [ ] Pitch deck — Technical architecture slide
- [ ] GitHub README (apps/worker)
- [ ] Developer documentation
- [ ] Notion engineering page
- [ ] Team onboarding for backend developer

---

## Next Action

- [ ] Complete the health endpoint (in progress)
- [ ] Design the API map in Canva/Excalidraw
- [ ] Export SVG for GitHub README
- [ ] Plan and spec the /listings endpoint (Week 4 sprint)
- [ ] Add authentication layer design (Week 3 sprint)
