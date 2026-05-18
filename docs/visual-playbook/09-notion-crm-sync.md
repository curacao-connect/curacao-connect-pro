# 09 — Notion CRM Sync

**Owner:** Sahid Attaf
**Status:** Draft
**Last updated:** 2026-05-18
**Framework:** S-Y-N-C

---

## Purpose

Design the Notion CRM workspace that keeps track of every business partner, travel agent, lead, and booking — so operations run from a single source of truth without needing a dedicated CRM tool at the MVP stage.

---

## Key Message

Notion is the operations brain of Curaçao Connect Pro. Every partner is a row, every deal is a status, every booking has a record. When the platform scales, these Notion databases become the training data for smarter AI recommendations.

---

## Diagram Idea

A Notion workspace map showing databases and their relationships:

```
┌─────────────────────────────────────────────────────┐
│              NOTION CRM WORKSPACE                    │
│                                                     │
│  ┌──────────────┐    ┌──────────────────────────┐  │
│  │  BUSINESSES  │    │     TRAVEL AGENTS        │  │
│  │              │    │                          │  │
│  │ Name         │    │ Name                     │  │
│  │ Category     │    │ Agency                   │  │
│  │ Status       │    │ Commission %             │  │
│  │ Contact      │    │ Total bookings           │  │
│  │ Sub. fee     │    │ Total earned             │  │
│  │ Notes        │    │ Status (Active/Pending)  │  │
│  └──────┬───────┘    └────────────┬─────────────┘  │
│         │                         │                  │
│         └────────┬────────────────┘                  │
│                  ▼                                    │
│         ┌────────────────┐                           │
│         │    BOOKINGS    │                           │
│         │                │                           │
│         │ Tourist name   │                           │
│         │ Business ref   │                           │
│         │ Agent ref      │                           │
│         │ Date           │                           │
│         │ Value (ANG)    │                           │
│         │ Status         │                           │
│         └────────────────┘                           │
│                                                     │
│  ┌──────────────┐    ┌──────────────────────────┐  │
│  │    LEADS     │    │      WEEKLY SPRINT       │  │
│  │              │    │                          │  │
│  │ Source       │    │ Week number              │  │
│  │ Category     │    │ Tasks                    │  │
│  │ Stage        │    │ Status                   │  │
│  │ Follow-up    │    │ Owner                    │  │
│  └──────────────┘    └──────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## Image Prompt

> "A clean diagram of a Notion CRM workspace for a travel platform startup. Five database cards arranged in a grid: 'Businesses' (blue), 'Travel Agents' (green), 'Bookings' (teal, center), 'Leads' (orange), 'Weekly Sprint' (purple). Arrows from Businesses and Travel Agents point to Bookings (showing relationships). Each card lists 4–5 property names. Title: 'Curaçao Connect Pro — Notion CRM Architecture'. Notion-style clean aesthetic, white cards, light grey background."

---

## Canva Prompt

> Design a Notion CRM workspace diagram titled "Curaçao Connect Pro — Notion Operations Map". Five rounded-rectangle database cards in a layout. Center: "Bookings" (teal). Top-left: "Businesses" (blue) with properties: Name, Category, Status, Monthly Fee. Top-right: "Travel Agents" (green) with properties: Name, Agency, Commission %, Total Earned. Bottom-left: "Leads" (orange) with properties: Source, Category, Stage. Bottom-right: "Weekly Sprint" (purple) with properties: Week, Task, Status. Arrows from Businesses and Agents pointing to Bookings. Clean, minimal, Notion-style aesthetic.

---

## Suggested Layout

- Format: 1080×1080 (Instagram square) or A4 portrait
- Style: Entity-relationship style with Notion card aesthetic
- Colors: Blue, Green, Teal, Orange, Purple — one per database
- Font: Inter (Notion's default)

---

## Where This Visual Will Be Used

- [ ] Notion workspace header/cover
- [ ] Team onboarding guide
- [ ] Investor ops slide
- [ ] LinkedIn "How we run operations" post
- [ ] Developer handoff doc for CRM API integration

---

## Next Action

- [ ] Create the 5 databases in Notion
- [ ] Set up properties and views (Table, Calendar, Kanban)
- [ ] Link Bookings ↔ Businesses ↔ Agents (relational properties)
- [ ] Design the workspace map in Canva
- [ ] Plan API sync: Cloudflare Worker → Notion API for booking records
