# Apify LinkedIn Profile Scraper

Scrapes LinkedIn profiles via the [Apify API](https://docs.apify.com/api/v2), using the
official `apify-client` SDK.

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

- `APIFY_API_TOKEN` — your Apify API token (Apify Console → Settings → Integrations).
  **Never commit this file or the token.**
- `APIFY_ACTOR_ID` — the ID/slug of the LinkedIn profile scraper Actor you have access to
  in your Apify account (e.g. `dev_fusion/linkedin-profile-scraper`). Defaults to that
  Actor if left unset.

## Usage

```bash
# Scrape one or more profiles directly
npm run dev -- https://www.linkedin.com/in/someone https://www.linkedin.com/in/someone-else

# Read profile URLs (one per line) from a file
npm run dev -- --file urls.txt

# Write results to a JSON file instead of stdout
npm run dev -- --file urls.txt --out results.json
```

Or use it programmatically:

```ts
import { scrapeLinkedInProfiles } from './src/linkedinScraper';

const results = await scrapeLinkedInProfiles([
  'https://www.linkedin.com/in/someone',
]);
```

## Build

```bash
npm run build
npm start -- https://www.linkedin.com/in/someone
```

## Notes

- Running the Actor consumes Apify platform credits/compute units on your account.
- Only scrape profiles you have a lawful basis to collect (e.g. recruiting/sales
  prospecting in line with LinkedIn's and Apify's terms and applicable law).
