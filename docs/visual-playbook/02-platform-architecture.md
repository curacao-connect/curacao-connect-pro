# 02 — Platform Architecture

**Owner:** Sahid Attaf
**Status:** Draft
**Last updated:** 2026-05-18
**Framework:** B-U-I-L-D

---

## Purpose

Show how every technical layer of Curaçao Connect Pro connects — from the tourist's browser to the database — so developers, partners, and technical investors understand the stack at a glance.

---

## Key Message

Curaçao Connect Pro is built on a modern, serverless, globally distributed stack: Next.js on Vercel for the web frontend, a Cloudflare Worker for the API edge layer, Neon Postgres as the database, and Notion as the operational CRM — all orchestrated inside a pnpm + Turborepo monorepo.

---

## Diagram Idea

A vertical layered architecture diagram:

```
┌─────────────────────────────────────────┐
│           TOURIST / TRAVEL AGENT         │
│     Browser (Web) │ WhatsApp (Mobile)    │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         apps/web — Next.js 16            │
│     Landing Page · Booking UI · Concierge│
│           Deployed on Vercel             │
└──────────────┬──────────────────────────┘
               │  API calls (fetch / REST)
┌──────────────▼──────────────────────────┐
│     apps/worker — Cloudflare Worker      │
│        Hono router · Edge Runtime        │
│    /health · /bookings · /listings       │
└──────────────┬──────────────────────────┘
               │  SQL queries
┌──────────────▼──────────────────────────┐
│         Neon Postgres (serverless)       │
│  businesses · bookings · agents · users  │
└──────────────┬──────────────────────────┘
               │  CRM sync
┌──────────────▼──────────────────────────┐
│            Notion CRM                    │
│  Lead tracking · Partner pipeline · Ops  │
└─────────────────────────────────────────┘
```

---

## Image Prompt

> "A clean vertical tech stack diagram for a travel platform called 'Curaçao Connect Pro'. Five stacked layers from top to bottom: User Layer (browser + WhatsApp icon), Frontend Layer (Next.js + Vercel logo), API Layer (Cloudflare Worker logo, orange), Database Layer (Neon Postgres, green), CRM Layer (Notion logo). Each layer is a rounded rectangle with a label and icon. Arrows connect each layer downward. Dark background, neon accent colors, modern developer aesthetic."

---

## Canva Prompt

> Create a vertical architecture diagram with 5 stacked layers. Title: "Curaçao Connect Pro — Platform Stack". Layer 1 (top): "Tourist & Travel Agent" — icons for browser and WhatsApp. Layer 2: "Next.js Web App" — Vercel deployment, teal color. Layer 3: "Cloudflare Worker API" — orange, edge runtime, Hono. Layer 4: "Neon Postgres" — green, serverless database. Layer 5 (bottom): "Notion CRM" — white/grey, operations. Use arrows between layers. Dark navy (#0F172A) background with white text and accent colors per layer.

---

## Suggested Layout

- Format: A4 portrait or 1080×1920 (mobile-friendly infographic)
- Style: Dark theme, vertical stack, icon per layer
- Colors: Navy (#0F172A), Teal (#0EA5E9), Orange (#F97316), Green (#22C55E), White (#FFFFFF)
- Font: JetBrains Mono or Fira Code for layer labels

---

## Where This Visual Will Be Used

- [ ] Pitch deck — Technical slide
- [ ] GitHub README
- [ ] Notion engineering page
- [ ] Developer onboarding doc
- [ ] LinkedIn "How we built it" post

---

## Next Action

- [ ] Draw in Canva or Excalidraw
- [ ] Export as SVG for README embedding
- [ ] Add to Notion engineering workspace
- [ ] Review with any future dev hires
