# CivicPulse Pune

**Team Zynex · Hackathon prototype**

A mobile-first civic grievance platform for reporting, tracking and resolving Pune neighbourhood issues. The demo works without API keys: it seeds 30 realistic tickets into browser local storage and includes a deterministic AI classification fallback. Map tiles use OpenStreetMap.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. No credentials required. Data persists in this browser's local storage; clear site data to reset the demo. `supabase/schema.sql` defines the production Postgres tables. `.env.example` lists the planned Supabase and Gemini settings; the local prototype runs without them.

## Demo flow

1. Open **/report**. Leave the sample pothole text or enter another civic issue. Choose a sample photo and submit. AI category/severity appears, then a new ticket is created and routed to tracking.
2. Open **/officer**, press **Login as Officer Rajesh - Baner Ward**, and select the new ticket. Use **Start Work**, then **Upload After Photo** or **Request Closure** to put it into citizen verification.
3. Open the ticket’s citizen view or **/track/CP-XXXX**. Press **Yes, Fixed** to close it and turn the ticket’s map pin green. Press **No, Still Bad** to reopen it and raise priority by 20.

## Exact 3-minute demo cheat sheet

- **0:00–0:35 — Report:** Go to `/report`. Point out the Baner Road map pin and sample issue photos. Keep “There is a deep pothole on Baner Road.” Click **Submit report**. Explain that the local AI fallback returns pothole / HIGH and checks the 50 metre duplicate radius.
- **0:35–1:10 — Duplicate boost:** For the preloaded hero ticket, use `/report` with the default Baner Road location and pothole text, then choose **Add my support** in the duplicate dialog. Show CP-1042’s Me Too count and priority increase. (To demonstrate a new ticket instead, move the map pin away from existing reports before submitting.)
- **1:10–2:10 — Officer:** Go to `/officer`, log in as Rajesh, open CP-1042, and click **Start Work**. Click **Upload After Photo** (or **Request Closure**) to move it to **PENDING_VERIFICATION**. Show the ward leaderboard and priority sorted queue.
- **2:10–3:00 — Citizen verification:** Go to `/track/CP-1042`, review the timeline and photo evidence, then press **Yes, Fixed**. Visit `/` to show the green verified map pin and updated closure rate; `/dashboard` shows the audit event and CSV export.

## Screens

- `/` public OpenStreetMap transparency view and Pune ticket KPIs
- `/report` citizen issue report, AI classification and nearby duplicate merge
- `/track/[id]` citizen timeline and closure verification / reopen actions
- `/officer` mock ward officer queue and status actions
- `/dashboard` ward summary, breach list, audit log and CSV export

## Production notes

The included schema is ready to apply in Supabase. This prototype uses browser local storage to keep the demo fully self-contained. Supabase Auth/Storage and Gemini credentials are optional configuration placeholders; production persistence and model calls would need connecting before a real deployment.
