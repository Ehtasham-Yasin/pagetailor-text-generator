import { json } from '@sveltejs/kit';
import { generatePageCopy } from '$lib/server/generator';
export const POST = async ({ request }) => json({ sections: generatePageCopy(await request.json()) });
