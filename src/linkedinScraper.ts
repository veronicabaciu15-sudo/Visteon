import { apifyClient } from './apifyClient';
import { config } from './config';

export interface LinkedInScraperOptions {
  /** Override the Actor ID/slug configured via APIFY_ACTOR_ID. */
  actorId?: string;
  /** Max time to wait for the Actor run to finish, in seconds. */
  timeoutSecs?: number;
}

/**
 * Runs a LinkedIn profile scraper Actor on Apify for the given profile URLs
 * and returns the resulting dataset items.
 */
export async function scrapeLinkedInProfiles(
  profileUrls: string[],
  options: LinkedInScraperOptions = {}
): Promise<Record<string, unknown>[]> {
  if (profileUrls.length === 0) {
    throw new Error('profileUrls must contain at least one LinkedIn profile URL');
  }

  const actorId = options.actorId || config.apifyActorId;

  const run = await apifyClient.actor(actorId).call(
    { profileUrls },
    { timeout: options.timeoutSecs }
  );

  const { items } = await apifyClient.dataset(run.defaultDatasetId).listItems();
  return items;
}
