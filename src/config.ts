import * as dotenv from 'dotenv';

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. Set it in your environment or in a local .env file (see .env.example).`
    );
  }
  return value;
}

export const config = {
  apifyApiToken: requireEnv('APIFY_API_TOKEN'),
  // Defaults to a commonly used LinkedIn profile scraper Actor; override with
  // the Actor ID/slug of whichever LinkedIn scraper you have access to.
  apifyActorId: process.env.APIFY_ACTOR_ID || 'dev_fusion/linkedin-profile-scraper',
};
