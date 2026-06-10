import { redirect } from '@sveltejs/kit';
import Stripe from 'stripe';
import { privateEnv, publicEnv } from '$lib/server/env';

export const POST = async ({ request, locals }) => {
  const { user } = await locals.safeGetSession();
  if (!user) throw redirect(303, '/login');
  const fd = await request.formData();
  const plan = String(fd.get('plan') || 'starter');
  const price = plan === 'pro' ? privateEnv.stripeProPrice : privateEnv.stripeStarterPrice;
  const stripe = new Stripe(privateEnv.stripeSecretKey);
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer_email: user.email,
    client_reference_id: user.id,
    line_items: [{ price, quantity: 1 }],
    success_url: `${publicEnv.appUrl}/success`,
    cancel_url: `${publicEnv.appUrl}/cancel`,
    metadata: { user_id: user.id, plan }
  });
  throw redirect(303, session.url || '/pricing');
};
