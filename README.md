# CivicPulse

**AI powered civic grievance platform for Pune**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-CivicPulse-1E3A8A)](https://vaibscyphor.github.io/civicpulse/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)

**Live Demo:** [https://vaibscyphor.github.io/civicpulse/](https://vaibscyphor.github.io/civicpulse/)  
**GitHub:** [https://github.com/Vaibscyphor/civicpulse](https://github.com/Vaibscyphor/civicpulse)

## Problem

Civic issues can be difficult to report, follow up on, and verify. Duplicate reports scatter community feedback, while residents have limited visibility into ward response and resolution progress.

## Solution

CivicPulse gives Pune residents a shared way to report neighbourhood issues, follow tickets through ward action, and confirm whether a fix worked. Officers get a priority sorted queue, while the public map and dashboard make service activity visible.

## Key Features

- Public Pune issue map with open, in progress, and verified ticket pins
- Citizen reporting flow with local AI style category and severity classification
- Nearby duplicate detection with a Me Too count and priority boost
- Citizen ticket timeline with fixed or still bad verification
- Mock Baner ward officer login and priority sorted work queue
- Officer actions to start work and request citizen verification
- Dashboard with ward totals, SLA watch list, audit log, and CSV export
- Offline single file demo with localStorage and no external assets
- 30 seeded civic reports across Baner, Wakad, Hinjewadi Phase 2, Kothrud, Hadapsar, and Viman Nagar

## Tech Stack

| Area | Technology |
| --- | --- |
| Web app | Next.js 14 App Router, React 18, TypeScript |
| Styling | Tailwind CSS 3 |
| Maps | Leaflet and OpenStreetMap in the Next.js prototype; self contained SVG Pune map in the offline demo |
| Data | Browser localStorage for demos; Supabase Postgres schema in `supabase/schema.sql` |
| AI classification | Local deterministic fallback in the prototype; Gemini API key reserved in `.env.example` |
| Deployment | Vercel for Next.js; GitHub Pages for the static fallback |

## Run the Offline Demo

The standalone version is the easiest way to present CivicPulse, including on stage WiFi that cannot reach npm. Open `index.html` at the project root or double click [`demo-fallback/index.html`](demo-fallback/index.html). The fallback has inline CSS and JavaScript, an illustrated SVG map, and browser localStorage state.

Use **Reset Demo Data** on the Dashboard to restore the 30 seeded reports. For the CP-1042 flow:

1. Go to **Report issue** and submit the default pothole report at Baner Road.
2. Choose **Add my support** in the duplicate dialog to boost CP-1042.
3. Open **Officer queue**, select CP-1042, then choose **Start Work** and **Request Closure**.
4. Open its citizen view and choose **Yes, Fixed** or **No, Still Bad**.

## Run the Next.js Version

Requires Node.js and npm. From the project directory:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The Next.js prototype runs against local browser seed data without API keys. `.env.example` lists optional integration settings, and `supabase/schema.sql` contains the database schema.

## Project Structure

```text
app/                 Next.js App Router screens
components/          Shared UI and map components
lib/                 Seed data, duplicate matching, AI fallback
public/images/       Local demo artwork
supabase/schema.sql  Supabase Postgres schema
demo-fallback/       Single file offline presentation demo
index.html           Redirect to the offline demo
```

## Future Scope

- Connect Supabase Auth, Postgres, and Storage for persistent multi user workflows
- Connect Gemini for richer multilingual issue classification and summaries
- Add Marathi and Hindi interface translations
- Add ward level identity and role based officer access
- Add notifications, photo evidence review, and real SLA reporting
- Replace illustrative fallback map pins with live geospatial reporting in the deployed app

## Team

Built by **Team Zynex** for the CivicPulse hackathon prototype.
