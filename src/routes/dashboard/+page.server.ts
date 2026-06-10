import { fail, redirect } from '@sveltejs/kit';
import { generatePageCopy } from '$lib/server/generator';
import { scrapeUrl } from '$lib/server/scraper';

export const load = async ({ locals }) => {
  const { user } = await locals.safeGetSession();
  if (!user) throw redirect(303, '/login');
  const { data: projects } = await locals.supabase.from('projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
  return { projects: projects || [] };
};

export const actions = {
  generate: async ({ request, locals }) => {
    const { user } = await locals.safeGetSession();
    if (!user) throw redirect(303, '/login');
    const fd = await request.formData();
    const websiteUrl = String(fd.get('websiteUrl') || '').trim();
    let sourceText = '';
    if (websiteUrl) sourceText = await scrapeUrl(websiteUrl);
    const input = {
      brand: String(fd.get('brand') || ''), pageType: String(fd.get('pageType') || 'landing'), tone: String(fd.get('tone') || 'professional'), audience: String(fd.get('audience') || ''), keywords: String(fd.get('keywords') || ''), sourceText
    };
    if (!input.brand) return fail(400, { message: 'Brand name is required.' });
    const content = generatePageCopy(input);
    const { error } = await locals.supabase.from('projects').insert({ user_id: user.id, brand: input.brand, page_type: input.pageType, tone: input.tone, audience: input.audience, source_url: websiteUrl || null, source_text: sourceText || null, generated_content: content });
    if (error) return fail(400, { message: error.message });
    return { message: 'Page copy generated and saved.' };
  }
};
