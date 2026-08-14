import { ApifyClient } from 'apify-client';
import { config } from './config';

export const apifyClient = new ApifyClient({
  token: config.apifyApiToken,
});
