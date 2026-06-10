import { privateEnv } from './env';

export async function scrapeUrl(targetUrl: string) {
  if (!privateEnv.scraperApiKey) throw new Error('SCRAPERAPI_KEY is missing');
  const api = new URL('https://api.scraperapi.com/');
  api.searchParams.set('api_key', privateEnv.scraperApiKey);
  api.searchParams.set('url', targetUrl);
  api.searchParams.set('render', 'true');
  const res = await fetch(api);
  if (!res.ok) throw new Error(`Scrape failed: ${res.status}`);
  const html = await res.text();
  return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 6000);
}
