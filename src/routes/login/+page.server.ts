import { fail, redirect } from '@sveltejs/kit';
export const actions = {
  signIn: async ({ request, locals }) => {
    const email = String((await request.formData()).get('email') || '');
    const { error } = await locals.supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: '/dashboard' } });
    if (error) return fail(400, { message: error.message });
    return { message: 'Magic link sent. Check your email.' };
  },
  signOut: async ({ locals }) => { await locals.supabase.auth.signOut(); throw redirect(303, '/'); }
};
