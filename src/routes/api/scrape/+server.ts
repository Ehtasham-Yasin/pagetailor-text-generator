import { json } from '@sveltejs/kit';
import { scrapeUrl } from '$lib/server/scraper';
export const POST = async ({ request }) => {
  const { url } = await request.json();
  return json({ text: await scrapeUrl(url) });
};
